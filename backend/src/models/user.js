const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    trim: true,
  },
  mobile: {
    type: String,
    trim: true,
  },
  email: {
    type: String,
    trim: true,
    unique: true,
  },
  password: {
    type: String,
  },
  full_address: {
    type: String,
  },
  city: {
    type: String,
  },
  pincode: {
    type: String,
  },
}, {
  timestamps: true
});

module.exports = mongoose.model("User", userSchema);
