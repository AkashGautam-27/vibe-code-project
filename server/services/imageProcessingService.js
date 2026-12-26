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

async function callRemoveBgAPI(file, bgColor) {
  if (!env.REMOVE_BG_API_KEY) {
    throw new ApiError(503, 'Remove.bg API key is not configured on the server.');
  }

  const formData = new FormData();
  formData.append('image_file', new Blob([file.buffer], { type: file.mimetype }), file.originalname);
  formData.append('size', 'auto');
  if (bgColor && /^#[0-9A-Fa-f]{6}$/.test(bgColor)) {
    formData.append('bg_color', bgColor.replace('#', ''));
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 30000);

  try {
    const response = await fetch('https://api.remove.bg/v1.0/removebg', {
      method: 'POST',
      headers: { 'X-Api-Key': env.REMOVE_BG_API_KEY },
      body: formData,
      signal: controller.signal,
    });

    if (!response.ok) {
      throw new ApiError(502, `Background removal provider error (${response.status}).`);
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
  callRemoveBgAPI,
  saveImageRecordAndUsage,
};
