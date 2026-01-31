const {getmyorders, createorder, cancelorder, updatemyorder, deletemyorder} = require("../../controller/user/order/ordercontroller")
const isauthenticated = require("../../middleware/isauthenticated")
const catchAsync = require("../../services/catchAsync")

const router = require("express").Router()

router.route("/orders")
.get(isauthenticated,catchAsync(getmyorders))
.post(isauthenticated,catchAsync(createorder))

router.route("/cancel")
.patch(isauthenticated,catchAsync(cancelorder))

router.route("/orders/:id")
.patch(isauthenticated,catchAsync(updatemyorder))
.delete(isauthenticated,catchAsync(deletemyorder))



module.exports =router