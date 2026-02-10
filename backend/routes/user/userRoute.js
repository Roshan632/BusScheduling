// const { createBusPost, deletePost, updateBusPost, getAllPosts, getOnePost,getMyBusPosts,addReview } = require("../../controller/user/busController");
// const isAuthenticated = require("../../middleware/isAuthenticated");
// const { multer, storage } = require('../../middleware/multerConfig');
// const { getMyBusPosts } = require("../../controller/user/busController");
// // create upload instance using your storage
// const upload = multer({ storage: storage });

// const router = require("express").Router()

// // routes here 
// router.route("/bus").get(getAllPosts).post(isAuthenticated, upload.single('image'),createBusPost)
// router.route('/bus/:id').get(getOnePost).delete(isAuthenticated, deletePost).patch(isAuthenticated,upload.single('image'), updateBusPost)
// router.get("/my-buses", isAuthenticated, getMyBusPosts);

// module.exports = router 

// This is real code down below

// const router = require("express").Router();
// const isAuthenticated = require("../../middleware/isAuthenticated");
// const { multer, storage } = require("../../middleware/multerConfig");
// const upload = multer({ storage: storage });

// // ✅ Import controllers properly
// const {
//   createBusPost,
//   deletePost,
//   updateBusPost,
//   getAllPosts,
//   getOnePost,
//   getMyBusPosts // <-- MUST exist in busController.js
// } = require("../../controller/user/busController");
// const { default: BusSearch } = require("../../../frontend/src/components/BusSearch");

// // ✅ Routes
// router.route("/bus")
//   .get(getAllPosts)
//   .post(isAuthenticated, upload.single("image"), createBusPost);

// router.route("/bus/:id")
//   .get(getOnePost)
//   .delete(isAuthenticated, deletePost)
//   .patch(isAuthenticated, upload.single("image"), updateBusPost);

// // ✅ Protected route for driver’s posts
// router.get("/my-buses", isAuthenticated, getMyBusPosts);

// router.get("/search", BusSearch);


// module.exports = router;


const router = require("express").Router();
const isAuthenticated = require("../../middleware/isAuthenticated");
const { multer, storage } = require("../../middleware/multerConfig");
const upload = multer({ storage });
const authorize = require("../../middleware/authorize");


// ✅ Import BACKEND controllers ONLY
const {
  createBusPost,
  deletePost,
  updateBusPost,
  getAllPosts,
  getOnePost,
  getMyBusPosts,
  searchBus,
  updateBusStatus // 👈 backend function
} = require("../../controller/user/busController");

// ================= ROUTES =================

// All buses + create bus
router.route("/bus")
  .get(getAllPosts)
  .post(isAuthenticated, upload.single("image"), createBusPost);

// Single bus
router.route("/bus/:id")
  .get(getOnePost)
  .delete(isAuthenticated, authorize(["driver","admin"]),deletePost)
  .patch(isAuthenticated, upload.single("image"), updateBusPost);

// Driver buses
router.get("/my-buses", isAuthenticated, getMyBusPosts);

// 🔍 Search buses (BACKEND API)
router.get("/search", searchBus);

router.patch("/bus/:id/status", isAuthenticated, updateBusStatus);


module.exports = router;
