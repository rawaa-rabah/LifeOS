const mongoose = require("mongoose");

const noteSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    content: {
      type: String,
      trim: true,
      default: "",
    },
    color: {
      type: String,
      default: "#fef9c3",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Note", noteSchema);