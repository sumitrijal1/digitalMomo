const user = require("../../../model/usermodel")

exports.getusers = async(req,res)=>{
    const userid=req.user.id
    const users = await user.find({_id:{$ne : userid}})//.select("+userpassword") if we have made selct false in the model then it will not be shown in the frontend and if we like to add we need to do +modelname and if we donot write select:false in model but also want the specific model to be not shown then we write "-modelname " and 
    //if we want to write two or more then we can keep the,m in array .select(["+model1","+model2"])
    //ne means not equal 
    //so by doing this the one using this its data will not be shown like admin it will show other user data instead of it

    //one thing if we are sending data from frontend then we donot need to do the req.user.id cuz we send somthing form there but if we are not sending then after authenictaion we send the data within the middleware so to confirm we do req.object.db
    if(users.length >1){
        res.status(200).json({
            message:"users fetched successfully",
            data:users
        })
    }else{
        res.status(404).json({
            message:"user collection is empty",
            data:[]
        })
    }
}


//delete user api
exports.deleteuser = async(req,res)=>{
    const {id} =req.params
    if(!id){
        return res.status(400).json({
            message:"please provide id"
        })
    }
    //check if that id user exsits or not
    const User=await user.findById(id)
    if(!User){
        res.status(404).json({
            message:"user not found with that id"
        })
    }else{
      await user.findByIdAndDelete(id)
      req.status(200).json({
        message:"User deleted successfully"
      })
    }
}
