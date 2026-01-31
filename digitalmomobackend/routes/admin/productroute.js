const { createproduct, editproduct, deletepost, getOrdersOfAProduct, updateProductStatus, updateProductStockAndPrice } = require("../../controller/admin/product/productcontroller")

const isauthenticated = require("../../middleware/isauthenticated")
const restrictto = require("../../middleware/restrictto")
const catchAsync =require("../../services/catchAsync")
const router =require("express").Router()
const {multer,storage} = require("../../middleware/multerconfig")
const { getproducts, getproduct } = require("../../controller/global/globalcontroller")
const upload = multer({storage:storage})


router.route("/products")
.post( isauthenticated,restrictto("admin"),upload.single("productimage"),catchAsync(createproduct))//for multiplr image upload.array("productimage,noofimage") frontend should send array of images
.get(catchAsync(getproducts))

router.route("/productOrders/:id").get(isauthenticated,restrictto("admin"),catchAsync(getOrdersOfAProduct))
router.route("/status/:id")
.patch(isauthenticated,restrictto("admin"),updateProductStatus) 

router.route("/stockprice/:id")
.patch(isauthenticated,restrictto("admin"),updateProductStockAndPrice)

router.route("/products/:id")
.get(catchAsync(getproduct))
.delete(isauthenticated,restrictto("admin"),catchAsync(deletepost))//we are restricting admin cuz if we donot then any login in person can control te getproduct
.patch(isauthenticated,restrictto("admin"),editproduct)


module.exports = router