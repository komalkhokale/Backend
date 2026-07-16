
const mongoose = require("mongoose")

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: [true, "Email is required"],
    unique: true,
  },
  email: {
    type: String,
    required: [true, "Email is required"],
    unique: true,
  },
  password: {
    type: String,
    required: [true, "Password is required"],
    select:false
  },
});

// userSchema.pre("save", function(next){})

const userModel = mongoose.model("user", userSchema)

module.exports = userModel