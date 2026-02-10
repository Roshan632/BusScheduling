



const Bus = require("../../model/busModel");
const Review = require("../../model/reviewModel");

// Add a review to a bus
exports.addReview = async (req, res) => {
  try {
    const { rating, comment } = req.body;
    const busId = req.params.busId;

    if (!rating || !comment) {
      return res.status(400).json({ message: "All fields required" });
    }

    const bus = await Bus.findById(busId);
    if (!bus) return res.status(404).json({ message: "Bus not found" });

    // ❌ Driver cannot review their own bus
    if (bus.driver.toString() === req.user._id.toString()) {
      return res.status(403).json({ message: "Driver cannot review own bus" });
    }

    // ❌ User can review only once
    const existingReview = await Review.findOne({
      bus_id: busId,
      user_id: req.user._id,
    });
    if (existingReview)
      return res.status(400).json({ message: "You already reviewed this bus" });

    // ⭐ Create review
    const review = await Review.create({
      user_id: req.user._id,
      bus_id: busId,
      rating,
      comment,
    });

    // ➕ Push review to bus
    bus.reviews.push(review._id);

    // ⭐ Recalculate average rating
    const allReviews = await Review.find({ bus_id: busId });
    bus.reviewCount = allReviews.length;
    bus.averageRating =
      allReviews.reduce((sum, r) => sum + r.rating, 0) / allReviews.length;

    await bus.save();

    // Populate user info for response
    const populatedReview = await Review.findById(review._id).populate(
      "user_id",
      "userName"
    );

    res.status(201).json({
      message: "Review added successfully",
      data: populatedReview,
      averageRating: bus.averageRating,
      reviewCount: bus.reviewCount,
    });
  } catch (err) {
    console.error("AddReview Error:", err);
    res.status(500).json({ message: "Failed to add review", error: err.message });
  }
};

// Fetch all reviews for a bus
exports.getBusReviews = async (req, res) => {
  try {
    const reviews = await Review.find({ bus_id: req.params.busId })
      .populate("user_id", "userName")
      .sort({ createdAt: -1 });

    res.status(200).json(reviews);
  } catch (err) {
    console.error("GetBusReviews Error:", err);
    res.status(500).json({ message: "Failed to fetch reviews", error: err.message });
  }
};
