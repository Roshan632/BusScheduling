const { registerUser, loginUser,getMe} = require("../../controller/auth/authController")

const router = require("express").Router()
const isAuthenticated = require("../../middleware/isAuthenticated");

// routes here 
router.route("/register").post(registerUser)
router.route("/login").post(loginUser)
// router.route("/forgotPassword").post(catchAsync( forgotPassword))
// router.route("/verifyOtp").post(catchAsync(verifyOtp))
// router.route("/resetPassword").post(catchAsync(resetPassword))
router.route("/auth/me").get(isAuthenticated, getMe); // fetch logged-in user info

module.exports = router; 

