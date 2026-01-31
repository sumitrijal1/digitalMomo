const router = require("../auth/authroute");
const isauthenticsted =require("../../middleware/isauthenticated");
const restrictto =require("../../middleware/restrictto")
const { getusers,deleteuser } = require("../../controller/admin/users/usercontroller");


router.route("/users")
.get(isauthenticsted,restrictto("admin"),getusers)

router.route("/users/:id")
.delete(isauthenticsted,restrictto("admin"),deleteuser)

module.exports =router