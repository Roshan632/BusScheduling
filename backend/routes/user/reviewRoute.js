// const { createReview } = require("../../controller/user/reviewController")
// const isAuthenticated = require("../../middleware/isAuthenticated")

// const router = require("express").Router()

// // routes here 
// router.route("/bus/:id/review").post(isAuthenticated,createReview)
// // router.route('/bus/:id/review/:id').delete()

// module.exports = router 

const router = require("express").Router();
const isAuthenticated = require("../../middleware/isAuthenticated");
const { addReview,getBusReviews } = require("../../controller/user/reviewController");

router.post("/bus/:busId/review", isAuthenticated, addReview);
// GET all reviews of a bus
router.get("/bus/:busId/reviews", getBusReviews);

module.exports = router;

