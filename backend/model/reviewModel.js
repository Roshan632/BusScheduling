const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const reviewSchema = new Schema(
  {
    user_id: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
     bus_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Bus",
      required: true,
    },
    comment: {
      type: String,
      required: true
    },
    rating: {
      type: Number,
      required: true,
      min: 1,
      max: 5
    }
  },
  { timestamps: true }
);

// ❗ One review per user per bus
reviewSchema.index({ bus_id: 1, user_id: 1 }, { unique: true });

// ✅ THIS LINE WAS MISSING / WRONG BEFORE
const Review = mongoose.model("Review", reviewSchema);

module.exports = Review;
