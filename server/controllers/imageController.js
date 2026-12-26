const ApiError = require('../utils/ApiError');
const ApiResponse = require('../utils/ApiResponse');
const asyncHandler = require('../utils/asyncHandler');
const { uploadBufferToCloudinary } = require('../config/cloudinary');
const {
  uploadOriginal,
  applyCloudinaryTransform,
  callClearBackdropAPI,
  saveImageRecordAndUsage,
} = require('../services/imageProcessingService');

const removeBackground = asyncHandler(async (req, res, next) => {
  if (!req.file) return next(new ApiError(400, 'Image file is required.'));

  const original = await uploadOriginal(req.file, req.user._id, 'bg-removal');
  const outputBuffer = await callClearBackdropAPI(req.file, req.body.bgColor);
  const processed = await uploadBufferToCloudinary(
    outputBuffer,
    `pixelcraft/${req.user._id}/bg-removal/processed`
  );

  const image = await saveImageRecordAndUsage({
    userId: req.user._id,
    file: req.file,
    original,
    processed,
    tool: 'bg-removal',
  });

  return res.status(201).json(new ApiResponse(201, 'Background removed successfully', { image }));
});

const resizeImage = asyncHandler(async (req, res, next) => {
  if (!req.file) return next(new ApiError(400, 'Image file is required.'));

  const width = Number(req.body.width);
  const height = Number(req.body.height);
  const crop = req.body.resizeMode === 'crop' ? 'fill' : 'fit';

  if (!width || !height || width < 10 || height < 10 || width > 8000 || height > 8000) {
    return next(new ApiError(400, 'Width and height must be between 10 and 8000 pixels.'));
  }

  const original = await uploadOriginal(req.file, req.user._id, 'resize');
  const processed = await applyCloudinaryTransform(original.public_id, req.user._id, 'resize', [
    { width, height, crop },
  ]);

  const image = await saveImageRecordAndUsage({
    userId: req.user._id,
    file: req.file,
    original,
    processed,
    tool: 'resize',
  });

  return res.status(201).json(new ApiResponse(201, 'Image resized successfully', { image }));
});

const compressImage = asyncHandler(async (req, res, next) => {
  if (!req.file) return next(new ApiError(400, 'Image file is required.'));

  const quality = req.body.quality ? Number(req.body.quality) : 'auto';
  if (quality !== 'auto' && (Number.isNaN(quality) || quality < 1 || quality > 100)) {
    return next(new ApiError(400, 'Quality must be between 1 and 100.'));
  }

  const original = await uploadOriginal(req.file, req.user._id, 'compress');
  const processed = await applyCloudinaryTransform(original.public_id, req.user._id, 'compress', [
    { quality, fetch_format: 'auto' },
  ]);

  const image = await saveImageRecordAndUsage({
    userId: req.user._id,
    file: req.file,
    original,
    processed,
    tool: 'compress',
  });

  const savedPercent = original.bytes
    ? Math.round(((original.bytes - processed.bytes) / original.bytes) * 100)
    : 0;

  return res
    .status(201)
    .json(new ApiResponse(201, 'Image compressed successfully', { image, savedPercent }));
});

const applyFilters = asyncHandler(async (req, res, next) => {
  if (!req.file) return next(new ApiError(400, 'Image file is required.'));

  const { preset, brightness, contrast, saturation, blur, sharpen } = req.body;
  const transformation = [];

  if (preset === 'grayscale') transformation.push({ effect: 'grayscale' });
  if (preset === 'sepia') transformation.push({ effect: 'sepia' });
  if (preset === 'vintage') transformation.push({ effect: 'art:al_dente' });
  if (brightness !== undefined) transformation.push({ effect: `brightness:${Number(brightness)}` });
  if (contrast !== undefined) transformation.push({ effect: `contrast:${Number(contrast)}` });
  if (saturation !== undefined) transformation.push({ effect: `saturation:${Number(saturation)}` });
  if (blur !== undefined && Number(blur) > 0) transformation.push({ effect: `blur:${Number(blur)}` });
  if (sharpen !== undefined && Number(sharpen) > 0) transformation.push({ effect: `sharpen:${Number(sharpen)}` });

  const original = await uploadOriginal(req.file, req.user._id, 'filter');
  const processed = await applyCloudinaryTransform(original.public_id, req.user._id, 'filter', transformation);

  const image = await saveImageRecordAndUsage({
    userId: req.user._id,
    file: req.file,
    original,
    processed,
    tool: 'filter',
  });

  return res.status(201).json(new ApiResponse(201, 'Filters applied successfully', { image }));
});

const convertFormat = asyncHandler(async (req, res, next) => {
  if (!req.file) return next(new ApiError(400, 'Image file is required.'));

  const outputFormat = String(req.body.outputFormat || '').toLowerCase();
  const allowedFormats = ['jpg', 'jpeg', 'png', 'webp', 'avif'];
  if (!allowedFormats.includes(outputFormat)) {
    return next(new ApiError(400, `Unsupported output format. Allowed: ${allowedFormats.join(', ')}.`));
  }

  const original = await uploadOriginal(req.file, req.user._id, 'convert');
  const processed = await applyCloudinaryTransform(original.public_id, req.user._id, 'convert', [
    { fetch_format: outputFormat },
  ]);

  const image = await saveImageRecordAndUsage({
    userId: req.user._id,
    file: req.file,
    original,
    processed,
    tool: 'convert',
  });

  return res.status(201).json(new ApiResponse(201, 'Image format converted successfully', { image }));
});

module.exports = {
  removeBackground,
  resizeImage,
  compressImage,
  applyFilters,
  convertFormat,
};
