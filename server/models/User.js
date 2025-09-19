const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    lowercase: true
  },
  passwordHash: {
    type: String,
    required: true
  },
  role: {
    type: String,
    enum: ['client', 'caregiver', 'admin', 'other'], // Added 'other'
    required: true
  },
  profile: {
    type: mongoose.Schema.Types.Mixed, // Allows for flexible profile structure based on role
    required: false
  },
  status: {
    type: String,
    enum: ['active', 'inactive', 'pending'],
    default: 'pending'
  }
}, { timestamps: true });

// Password hashing is handled in the controller

module.exports = mongoose.model('User', userSchema); //THIS IS THE SERS MODEL