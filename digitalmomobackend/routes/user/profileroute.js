const { getmyprofile, deletemyprofile, updatemyprofile, updatemypass } = require("../../controller/user/profile/profilecontroller");
const isauthenticated =require("../../middleware/isauthenticated")
const  catchAsync=require("../../services/catchAsync")

const router = require("express").Router()

router.route("/profile").get(isauthenticated,catchAsync(getmyprofile)).delete(isauthenticated,catchAsync(deletemyprofile))
.patch(isauthenticated,catchAsync(updatemyprofile))

router.route("/changepassword").patch(isauthenticated,catchAsync(updatemypass))

module.exports=router;