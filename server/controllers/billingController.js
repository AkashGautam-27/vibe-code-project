import mongoose from 'mongoose';
import puppeteer from 'puppeteer';
import Payment from '../models/Payment.js';
import ApiError from '../utils/ApiError.js';
import ApiResponse from '../utils/ApiResponse.js';
import asyncHandler from '../utils/asyncHandler.js';

export const getBillingHistory = asyncHandler(async (req, res) => {
  const page = Math.max(1, Number(req.query.page) || 1);
  const limit = Math.min(50, Math.max(1, Number(req.query.limit) || 12));
  const filter = { userId: req.user._id };

  if (req.query.status && ['pending', 'success', 'failed', 'refunded'].includes(req.query.status)) {
    filter.status = req.query.status;
  }

  const [records, total] = await Promise.all([
    Payment.find(filter)
      .populate('subscriptionId', 'plan billingCycle status startDate endDate')
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit),
    Payment.countDocuments(filter),
  ]);

  return res.status(200).json(
    new ApiResponse(200, 'Billing history fetched', {
      records,
      currentPage: page,
      totalPages: Math.ceil(total / limit) || 1,
      totalRecords: total,
    })
  );
});

export const getBillingById = asyncHandler(async (req, res, next) => {
  const { id } = req.params;
  if (!mongoose.isValidObjectId(id)) {
    return next(new ApiError(400, 'Invalid billing record ID.'));
  }

  const record = await Payment.findOne({ _id: id, userId: req.user._id }).populate(
    'subscriptionId',
    'plan billingCycle status startDate endDate'
  );
  if (!record) {
    return next(new ApiError(404, 'Billing record not found.'));
  }

  return res.status(200).json(new ApiResponse(200, 'Billing record fetched', { record }));
});

export const downloadInvoicePdf = asyncHandler(async (req, res, next) => {
  const { id } = req.params;
  const query = mongoose.isValidObjectId(id)
    ? { _id: id, userId: req.user._id }
    : { $or: [{ razorpayPaymentId: id }, { razorpayOrderId: id }], userId: req.user._id };

  const record = await Payment.findOne(query).populate(
    'subscriptionId',
    'plan billingCycle status startDate endDate'
  );
  if (!record) {
    return next(new ApiError(404, 'Invoice record not found.'));
  }

  const invoiceId = record.razorpayPaymentId || record.razorpayOrderId || record._id;
  const planName = record.subscriptionId?.plan
    ? `${record.subscriptionId.plan.charAt(0).toUpperCase() + record.subscriptionId.plan.slice(1)} Plan`
    : 'Subscription Plan';
  const dateStr = new Date(record.createdAt).toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });

  const html = `
    <!doctype html>
    <html>
      <head>
        <meta charset="utf-8" />
        <style>
          body { font-family: Arial, sans-serif; padding: 40px; color: #171B2A; }
          .header { display: flex; justify-content: space-between; align-items: center; border-bottom: 2px solid #5B4BFF; padding-bottom: 16px; margin-bottom: 28px; }
          .brand { font-size: 24px; font-weight: 800; color: #5B4BFF; }
          .meta { font-size: 13px; color: #464556; line-height: 1.6; }
          table { width: 100%; border-collapse: collapse; margin-top: 24px; }
          th, td { padding: 12px; border-bottom: 1px solid #DFE1F7; text-align: left; font-size: 14px; }
          th { background: #F3F2FF; color: #171B2A; }
          .total { text-align: right; font-size: 18px; font-weight: 700; margin-top: 20px; color: #5B4BFF; }
          .footer { margin-top: 48px; font-size: 12px; color: #777588; text-align: center; }
        </style>
      </head>
      <body>
        <div class="header">
          <div class="brand">PixelCraft AI</div>
          <div class="meta"><strong>INVOICE</strong><br/>ID: ${invoiceId}<br/>Date: ${dateStr}</div>
        </div>
        <div class="meta">
          <strong>Billed To:</strong><br/>
          ${req.user.name}<br/>
          ${req.user.email}
        </div>
        <table>
          <thead>
            <tr>
              <th>Description</th>
              <th>Billing Cycle</th>
              <th>Status</th>
              <th>Amount</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>${planName}</td>
              <td>${record.subscriptionId?.billingCycle || 'monthly'}</td>
              <td>${record.status.toUpperCase()}</td>
              <td>${record.currency} ${record.amount}</td>
            </tr>
          </tbody>
        </table>
        <div class="total">Total Paid: ${record.currency} ${record.amount}</div>
        <div class="footer">Thank you for choosing PixelCraft AI — AI-Powered Image Editor SaaS</div>
      </body>
    </html>
  `;

  const browser = await puppeteer.launch({
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  });

  try {
    const page = await browser.newPage();
    await page.setContent(html, { waitUntil: 'load' });
    const pdfBytes = await page.pdf({ format: 'A4', printBackground: true });
    const pdfBuffer = Buffer.from(pdfBytes);

    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename="PixelCraft-Invoice-${invoiceId}.pdf"`);
    res.setHeader('Content-Length', pdfBuffer.length);
    return res.end(pdfBuffer);
  } finally {
    await browser.close();
  }
});
