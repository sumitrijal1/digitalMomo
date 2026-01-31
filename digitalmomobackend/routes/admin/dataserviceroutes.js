const dataservices = require("../../controller/admin/misc/dataservice")
const isauthenticated = require("../../middleware/isauthenticated")
const restrictto = require("../../middleware/restrictto")

const router =   require("express").Router()

router.route("/misc/datas").get(isauthenticated,restrictto("admin"),dataservices.getdata)

module.exports =router