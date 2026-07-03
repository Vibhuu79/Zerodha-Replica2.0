const { model, Schema } = require("mongoose");

const UserSchema = new Schema({
  mobile: { type: String, required: true, unique: true },
  firstName: { type: String, required: true },
  lastName: { type: String, required: true },
  address: { type: String, required: true },
  aadhar: { type: String, required: true },
  pan: { type: String, required: true },
  funds: { type: Number, default: 100000 },
  createdAt: { type: Date, default: Date.now },
});

const UserModel = model("user", UserSchema);
module.exports = { UserModel };
