const user = require("./model/usermodel")
const bcrypt = require("bcryptjs")

const adminseeder =async()=>{
     const isadminexit= await user.findOne({useremail:"admin@gmail.com"})
    if(!isadminexit){
await user.create({
    useremail:"admin@gmail.com",
    userpassword:bcrypt.hashSync("admin",10),
    userphonenumber:"9836738383",
    username:"admin",
    role:"admin"
    })
    console.log("admin seeded successfully")
}else{
  console.log("admin already seeded")
}
}
module.exports = adminseeder