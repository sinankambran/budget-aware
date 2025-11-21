

const mongoose = require('mongoose');

const categorySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Please provide category name'],
      trim: true
    },
    color: {
      type: String,
      default: '#64748B',
      match: [/^#[0-9A-F]{6}$/i, 'Please provide a valid color']
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    }
  },
  { timestamps: true }
);

categorySchema.index({ user: 1, name: 1 });

module.exports = mongoose.model('Category', categorySchema);