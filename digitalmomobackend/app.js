const express =require("express")
const {connectDatabase}= require("./database/database")
const jwt=require("jsonwebtoken")
const {promisify}=require("util")
const app =express()

const {Server} = require("socket.io")
const cors = require("cors")

const { registeruser, loginuser } = require("./controller/auth/authcontroller")

const authroute=require("./routes/auth/authroute")
const productroute=require("./routes/admin/productroute")
const adminroute = require("./routes/admin/adminuserroute")
const userreview=require("./routes/user/userreviewroutes")
const profileroute=require("./routes/user/profileroute")
const cartroute=require("./routes/user/cartroute")
const orderroute =require("./routes/user/orderroute")
const adminorderroute =require("./routes/admin/adminorderroute")
const paymentroute =require("./routes/user/paymentroute")
const dataServiceRoute = require("./routes/admin/dataserviceroutes")

app.use(cors({
    origin:'*'
}))

require("dotenv").config()

//telling nodejs to give access to uploads folder
app.use(express.static("./uploads"))
//app.use(express.static("")) f we leave it like this then it will give access to every file and folder including env to the frontend which is dangerous
//it tell that the file inside the uploads can be accessed dirctly at root url


app.use(express.json())
app.use(express.urlencoded({extended:true}))



connectDatabase()
//test api to check if server is live or not
app.get("/",(req,res)=>{

    res.status(200).json({
        message:"i am alive"
    })
})

app.use("/api",authroute)// we can add other route inside of "" suppose we add /hello then the link will be /hello/loginuser and son on for other link
app.use("/api",productroute)
app.use("/api",adminroute)
app.use("/api",userreview)
app.use("/api",profileroute)
app.use("/api",adminorderroute)
app.use("/api",cartroute)
app.use("/api",orderroute)
app.use("/api",paymentroute)
app.use("/api",dataServiceRoute)





//listen server
const port =process.env.Port
 const server = app.listen(3000,()=>{
    console.log(`server has started at port ${port}`)
})
const io = new Server(server,{
      cors: { origin: "*" }
})
 let  onlineusers =[]
 const addtoonlineusers =(socketid,userid,role)=>{
  onlineusers=  onlineusers.filter((user)=>user.userid !==userid)
    onlineusers.push({socketid,userid,role})
 }

io.on("connection", async(socket)=>{
    //we can make the event also for token but the socket itself has provided
    //some features so we do it by that way 
  //take te token and validate it
   const {token} = socket.handshake.auth
   if(token){
    //validate the token
    const decoded = await promisify(jwt.verify)(token,process.env.secretkey)
    const doesuserexist=await user.findOne({_id:decoded.id})
    if(doesuserexist){
        addtoonlineusers(socket.id,doesuserexist.id,doesuserexist.role)
    }
   }
   

   socket.on("updateOrderStatus",(status,orderId,userId)=>{
    const finduser =onlineusers.find((user)=>user.userId ==userId)
    io.to(finduser.socketid).emit("statusupdated",{status,orderId})
   })

})




























// io.on("connection",(socket)=>{
//     socket.on("register",async(data)=>{//here on is used if we want to get event from the frontend
//      const {username,phonenumber,email,password} = data
//      await user.create({
//         username:username,
//         userphonenumber:phonenumber,
//         userEmail:email,
//         userpassword:password
//      })
//     io.emit ('response',{message:"user registered"})//this is send to every person connected 
//     io.to(socket.id).emit('response',{message:"userregistered"})//this sent to the specific person like because here i
//     //have used socket.id so the person is me myself but we can send to other specific person too by writing those person id
//     //always better to use userid inplace of socket id as socket id keeps on changing 
//     })
    
// })
function getSocketIo(){
    return io
}
 module.exports.getSocketIo = getSocketIo

