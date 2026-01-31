const { initialkhaltipayment, verifypidx } = require("../../controller/user/payment/paymentcontroller")
const isauthenticated = require("../../middleware/isauthenticated")
const catchAsync = require("../../services/catchAsync")

const router = require("express").Router()

router.route("/payment").post(isauthenticated,catchAsync(initialkhaltipayment))
router.route("/verify").post(isauthenticated,catchAsync(verifypidx))
module.exports= router