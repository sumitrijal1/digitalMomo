
const { addtocart, deleteitemfromcart, getmycartitems, updatecartitems } = require("../../controller/user/cart/cartcontroller")
const isauthenticated = require("../../middleware/isauthenticated")
const catchAsync = require("../../services/catchAsync")

const router= require("express").Router()

router.route("/cart").get(isauthenticated,catchAsync(getmycartitems))
router.route("/cart/:productId").post(isauthenticated,catchAsync(addtocart))
.delete(isauthenticated,catchAsync(deleteitemfromcart)).patch(isauthenticated,catchAsync(updatecartitems))


module.exports=router   