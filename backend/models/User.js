const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const ROLES = require('../config/roles');

const userSchema = new mongoose.Schema(
  {
    username: { type: String, required: [true, 'username is required'], trim: true },
    email: {
      type: String,
      required: [true, 'email is required'],
      unique: true,
      lowercase: true,
      trim: true,
    },
    // select: false keeps the hash out of every query unless asked for
    password: { type: String, required: [true, 'password is required'], select: false },
    role: { type: String, enum: ROLES, default: 'STAFF' },
  },
  { timestamps: true }
);

// Hash the password before saving (only when it changed)
userSchema.pre('save', async function () {
  if (!this.isModified('password')) return;
  this.password = await bcrypt.hash(this.password, 10);
});

userSchema.methods.comparePassword = function (plainPassword) {
  return bcrypt.compare(plainPassword, this.password);
};

// Never send the password hash or __v to the client
userSchema.set('toJSON', {
  transform: (doc, ret) => {
    ret.id = ret._id;
    delete ret.password;
    delete ret.__v;
    return ret;
  },
});

module.exports = mongoose.model('User', userSchema);
