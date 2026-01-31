const { registeruser, loginuser, forgotpassword,verifyotp,resetpassword} = require("../../controller/auth/authcontroller")

const router = require("express").Router()
const catchAsync=require("../../services/catchAsync")

//route here
router.route("/register").post(catchAsync(registeruser))
router.route("/login").post(catchAsync(loginuser))
router.route("/forgotpassword").post(catchAsync(forgotpassword))
router.route("/verifyotp").post(catchAsync(verifyotp))
router.route("/resetpassword").post(catchAsync(resetpassword))


module.exports = router
