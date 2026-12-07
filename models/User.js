const mongoose = require('mongoose');
const { Schema } = mongoose;
const { ROLES } = require('../utils/constants');

const UserSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, unique: true, lowercase: true },
    password: { type: String, required: true, trim: true },
    role: { type: String, enum: ROLES, required: true, default: 'user' },
    active: { type: Boolean, required: true, default: true },
    activeRequests: { type: Number, required: true, default: 0 },
    lastLoginAt: { type: Date, default: null },
  },
  {
    collection: 'users',
    timestamps: true,
    versionKey: 'version',
    toJSON: {
      transform: function (doc, ret) {
        delete ret.password;
        delete ret.version;
        return ret;
      },
    },
    toObject: {
      transform: function (doc, ret) {
        delete ret.password;
        delete ret.version;
        return ret;
      },
    },
  }
);

UserSchema.index({ role: 1, active: 1 });

module.exports = mongoose.model('User', UserSchema);
