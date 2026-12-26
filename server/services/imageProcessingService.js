const { cloudinary, uploadBufferToCloudinary } = require('../config/cloudinary');
const Image = require('../models/Image');
const User = require('../models/User');
const ApiError = require('../utils/ApiError');
const env = require('../config/env');

async function uploadOriginal(file, userId, tool) {
  return uploadBufferToCloudinary(file.buffer, `pixelcraft/${userId}/${tool}/originals`);
}

async function applyCloudinaryTransform(publicId, userId, tool, transformation) {
  const transformedUrl = cloudinary.url(publicId, {
    secure: true,
    transformation,
  });

  const result = await cloudinary.uploader.upload(transformedUrl, {
    folder: `pixelcraft/${userId}/${tool}/processed`,
    resource_type: 'image',
  });

  return result;
}

async function callClearBackdropAPI(file, bgColor) {
  if (!env.CLEARBACKDROP_API_KEY) {
    throw new ApiError(503, 'ClearBackdrop API key is not configured on the server.');
  }

  const formData = new FormData();
  formData.append('image_file', new Blob([file.buffer], { type: file.mimetype }), file.originalname);
  if (bgColor && /^#[0-9A-Fa-f]{6}$/.test(bgColor)) {
    formData.append('bg_color', bgColor);
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 30000);

  try {
    const response = await fetch('https://clearbackdrop.com/api/v1/remove-background', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${env.CLEARBACKDROP_API_KEY}`,
      },
      body: formData,
      signal: controller.signal,
    });

    if (!response.ok) {
      const errorText = await response.text().catch(() => '');
      throw new ApiError(
        502,
        `ClearBackdrop API error (${response.status})${errorText ? `: ${errorText.slice(0, 200)}` : '.'}`
      );
    }

    const contentType = response.headers.get('content-type') || '';
    if (contentType.includes('application/json')) {
      const data = await response.json();
      if (data.image_base64) {
        return Buffer.from(data.image_base64, 'base64');
      }
      if (data.image_url || data.url) {
        const imgRes = await fetch(data.image_url || data.url);
        if (!imgRes.ok) {
          throw new ApiError(502, 'Failed to download processed image from ClearBackdrop.');
        }
        return Buffer.from(await imgRes.arrayBuffer());
      }
      throw new ApiError(502, 'Unexpected JSON response format from ClearBackdrop API.');
    }

    const arrayBuffer = await response.arrayBuffer();
    return Buffer.from(arrayBuffer);
  } catch (err) {
    if (err.name === 'AbortError') {
      throw new ApiError(504, 'Background removal timed out. Please try again.');
    }
    throw err;
  } finally {
    clearTimeout(timeout);
  }
}

async function saveImageRecordAndUsage({ userId, file, original, processed, tool }) {
  const record = await Image.create({
    userId,
    originalName: file.originalname,
    imageUrl: original.secure_url,
    publicId: original.public_id,
    outputUrl: processed.secure_url,
    outputPublicId: processed.public_id,
    originalFormat: original.format || '',
    outputFormat: processed.format || '',
    width: processed.width || original.width || 0,
    height: processed.height || original.height || 0,
    originalSize: original.bytes || file.size || 0,
    outputSize: processed.bytes || 0,
    editingTool: tool,
    processingStatus: 'completed',
  });

  await User.findByIdAndUpdate(userId, {
    $inc: {
      'usage.totalProcessed': 1,
      'usage.storageUsed': (original.bytes || 0) + (processed.bytes || 0),
    },
  });

  return record;
}

module.exports = {
  uploadOriginal,
  applyCloudinaryTransform,
  callClearBackdropAPI,
  saveImageRecordAndUsage,
};
