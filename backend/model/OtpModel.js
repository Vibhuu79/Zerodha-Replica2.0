const { model, Schema } = require("mongoose");

const OtpSchema = new Schema({
  mobile: { type: String, required: true },
  otp: { type: String, required: true },
  attempts: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now, expires: 300 }, // Expires automatically after 5 minutes (300 seconds)
});

const OtpModel = model("otp", OtpSchema);
module.exports = { OtpModel };
