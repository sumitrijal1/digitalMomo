const { getallorders, getsingleorder, updateorderstatus, deleteorder, updatePaymentStatus } = require("../../controller/admin/order/ordercontroller")
const isauthenticated = require("../../middleware/isauthenticated")
const restrictto = require("../../middleware/restrictto")
const catchAsync = require("../../services/catchAsync")

const router = require("express").Router()

router.route("/adminorder").get(isauthenticated,restrictto("admin"),catchAsync(getallorders))
router.route("/orders/paymentstatus/:id").patch(isauthenticated,restrictto("admin"),catchAsync(updatePaymentStatus))
router.route("/adminorder/:id").get(isauthenticated,restrictto("admin"),catchAsync(getsingleorder)).patch(isauthenticated,restrictto("admin"),catchAsync(updateorderstatus)).delete(isauthenticated,restrictto("admin"),catchAsync(deleteorder))

module.exports=router