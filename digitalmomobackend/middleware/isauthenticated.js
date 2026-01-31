const jwt=require("jsonwebtoken")
const {promisify}=require("util")
const user = require("../model/usermodel")
require("dotenv").config()

const isauthenticated =async(req,res,next)=>{
    const token = req.headers.authorization 
    if(!token){
      return   res.status(403).json({
            message:"please login"
        })
    }
    //pathayo vane k garney tw
    // verify if the token is legit or not
    // jwt.verify(token,process.env.secretkey,(err,success)=>{
    //     if(err){
    //         res.status(400).json({
    //             message:"invalid token"
    //         })
    //     }else{
    //         res.status(200).json({
    //             message:"valid token"
    //         })
    //     }
    // })

    //ALTERNATIVE

    try {
        
     //check if the decoded.id (userid) exists in the user table  
        const decoded = await promisify(jwt.verify)(token,process.env.secretkey)
    const doesuserexist=await user.findOne({_id:decoded.id})
     if(!doesuserexist){
        return res.status(404).json({
            message:"user doesnot exist with that id/token"
        })
     }
     req.user=doesuserexist //The JWT token identifies the user, and req.user holds their database info so you can control what they are allowed to do.
   // Always verify the token first before controlling a user; it’s required to safely enforce permissions.
    //Only a user with a valid token can be identified and controlled, because the token is what links the request to a specific user.
     
     //it make sure that the req.user is send to the next argument i.e isrestrictto("admin ")
    // only what you attach to req (or res) in the middleware is available in the next function
  //for eg req.decoded = decoded
 // Only properties you attach to req (or res) are accessible downstream.
//we generally use req.object to send data to other middleware or fuction like from isauthenticated we are sending req.user to restrictto() and getuser and other function'
//and we use res.user to show in the frontend and req.object within the backend`
     next()
    } catch (error) {
        res.status(400).json({
            message:error.message
        })
    }
     
}
module.exports = isauthenticated