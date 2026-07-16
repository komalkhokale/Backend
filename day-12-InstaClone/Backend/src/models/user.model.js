const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    unique: [true, "Username already exists"],
    required: [true, "Username is required"],
  },
  email: {
    type: String,
    unique: [true, "Email is required"],
    required: [true, "email is required"],
  },
  password: {
    type: String,
    required: [true, "email is required"],
  },
  bio: String,
  profileImage: {
    type: String,
    default:
      "https://ik.imagekit.io/dtybmdain/picture-profile-icon-male-icon-human-or-people-sign-and-symbol-free-vector.webp?updatedAt=1779036490550",
  },

});

const userModel = mongoose.model("users", userSchema);

module.exports = userModel;
