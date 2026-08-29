import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: { type: String, required: true, maxlength: 20 },
  lastName: { type: String, required: true, maxlength: 20 },
  username: { type: String, required: true, maxlength: 5, unique: true },
});

export default mongoose.model("User", userSchema);
