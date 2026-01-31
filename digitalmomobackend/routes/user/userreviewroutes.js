const{createreview,getproductreview,deletereview} = require("../../controller/user/review/reviewcontroller")
const isauthenticated=require("../../middleware/isauthenticated")
const catchAsync = require("../../services/catchAsync")
const restrictto =require("../../middleware/restrictto")
const { getmyreviews } = require("../../controller/user/review/reviewcontroller")


const router = require("express").Router()

router.route("/reviews").get(isauthenticated,catchAsync(getmyreviews))
router.route("/reviews/:id").delete(isauthenticated,catchAsync(deletereview)).post(isauthenticated,restrictto("user"),catchAsync(createreview))


module.exports=router