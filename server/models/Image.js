const mongoose = require('mongoose');

const imageSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'User ID is required'],
    },
    originalName: {
      type: String,
      trim: true,
      default: '',
    },
    imageUrl: {
      type: String,
      default: '',
    },
    publicId: {
      type: String,
      default: '',
    },
    outputUrl: {
      type: String,
      default: '',
    },
    outputPublicId: {
      type: String,
      default: '',
    },
    originalFormat: {
      type: String,
      lowercase: true,
      trim: true,
      default: '',
    },
    outputFormat: {
      type: String,
      lowercase: true,
      trim: true,
      default: '',
    },
    width: {
      type: Number,
      min: 0,
      default: 0,
    },
    height: {
      type: Number,
      min: 0,
      default: 0,
    },
    originalSize: {
      type: Number,
      min: 0,
      default: 0,
    },
    outputSize: {
      type: Number,
      min: 0,
      default: 0,
    },
    editingTool: {
      type: String,
      enum: ['bg-removal', 'resize', 'compress', 'filter', 'convert'],
      required: [true, 'Editing tool is required'],
    },
    processingStatus: {
      type: String,
      enum: ['pending', 'processing', 'completed', 'failed'],
      default: 'pending',
    },
  },
  { timestamps: true }
);

imageSchema.index({ userId: 1, createdAt: -1 });
imageSchema.index({ editingTool: 1 });

module.exports = mongoose.model('Image', imageSchema);
