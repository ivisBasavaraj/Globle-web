// models/Application.js
// Example Application schema - customize fields as needed
const mongoose = require('mongoose');

const ApplicationSchema = new mongoose.Schema(
  {
    job: { type: mongoose.Schema.Types.ObjectId, ref: 'Job', required: true, index: true },
    candidate: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    status: {
      type: String,
      enum: ['submitted', 'review', 'interview', 'offer', 'rejected', 'withdrawn'],
      default: 'submitted',
      index: true,
    },
    coverLetter: { type: String, default: '' },
    resumeUrl: { type: String, default: '' },
    notes: { type: String, default: '' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Application', ApplicationSchema);