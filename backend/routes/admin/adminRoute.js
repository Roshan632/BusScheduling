const router = require("express").Router();
const isAuthenticated = require("../../middleware/isAuthenticated");
const Bus = require("../../model/busModel");
const multer = require("multer");
const storage = require("../../middleware/multerConfig").storage;
const upload = multer({ storage });

// ---------------- ADMIN MIDDLEWARE ----------------
const isAdmin = (req, res, next) => {
  if (req.user.role !== "admin") {
    return res.status(403).json({ message: "Not authorized" });
  }
  next();
};

// ---------------- ADMIN ROUTES ----------------

// Get all bus posts
router.get("/posts", isAuthenticated, isAdmin, async (req, res) => {
  try {
    const posts = await Bus.find()
      .populate("driver", "userName email")
      .populate("from to"); // populate places
    res.status(200).json({ data: posts });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// Delete any bus post
router.delete("/posts/:id", isAuthenticated, isAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    const post = await Bus.findById(id);
    if (!post) return res.status(404).json({ message: "Post not found" });

    await post.deleteOne();
    res.status(200).json({ message: "Bus post deleted successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// Optional: Edit any bus post
router.patch(
  "/posts/:id",
  isAuthenticated,
  isAdmin,
  upload.single("image"),
  async (req, res) => {
    try {
      const { id } = req.params;
      const updates = req.body;

      if (req.file) updates.image = req.file.filename;

      const updatedPost = await Bus.findByIdAndUpdate(id, updates, { new: true });
      if (!updatedPost) return res.status(404).json({ message: "Post not found" });

      res.status(200).json({ message: "Bus post updated", data: updatedPost });
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: "Server error" });
    }
  }
);

module.exports = router;
