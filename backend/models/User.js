// models/User.js
// Example User schema - customize fields as needed
const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, index: true },
    mobile: { type: String, trim: true },
    phone: { type: String, trim: true },
    role: { type: String, enum: ['admin', 'employer', 'candidate', 'public'], default: 'public' },
    passwordHash: { type: String, required: true, select: false },
    isActive: { type: Boolean, default: true },

    // Profile gating fields
    hasBasicInfo: { type: Boolean, default: false }, // set to true after user saves basic info
    isApproved: { type: Boolean, default: false }, // set to true by admin
    approvedAt: { type: Date },

    // Resume fields
    resumeHeadline: { type: String, trim: true },
    profileSummary: { type: String, trim: true },
    resumeUrl: { type: String, trim: true },
    resumeFileName: { type: String, trim: true },

    // Personal details
    dateOfBirth: { type: Date },
    gender: { type: String, enum: ['male', 'female', ''] },
    fatherHusbandName: { type: String, trim: true },
    motherName: { type: String, trim: true },
    residentialAddress: { type: String, trim: true },
    permanentAddress: { type: String, trim: true },
    correspondenceAddress: { type: String, trim: true },

    // Example of flexible metadata field for future use
    meta: { type: mongoose.Schema.Types.Mixed },
  },
  {
    timestamps: true,
    toJSON: {
      virtuals: true,
      transform: (doc, ret) => {
        delete ret.passwordHash;
        delete ret.__v;
        return ret;
      },
    },
    toObject: { virtuals: true },
  }
);

module.exports = mongoose.model('User', UserSchema);