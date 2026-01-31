const user = require("../../../model/usermodel")
const bcrypt = require("bcryptjs")



//get my profile controller
exports.getmyprofile=async(req,res)=>{
    const userId = req.user.id 
    const myprofile = await user.findById(userId)
    //send response
    res.status(200).json({
        data:myprofile,
        message:"profile fetched successfully"
    })
}




//update my profile controller
exports.updatemyprofile =async(req,res)=>{
    const{username,useremail,userphonenumber}=req.body 
    const userId=req.user.id 
    //update profile
    const updatedata = await user.findByIdAndUpdate(userId,{username,useremail,userphonenumber},{
        runValidators:true,
        new:true
    })
      res.status(200).json({
        message:"profile updated successfully",
        data:updatedata
      })
}


//delete myprofile
exports.deletemyprofile= async(req,res)=>{
    const userId =req.user.id 
    await user.findByIdAndDelete(userId)
    res.status(200).json({
        message:"profile fetched successfully",
        data:null
    })
}
//user.pre("/find/^",()=>{})
//here this will run before any operation including find like findbyid,findbyiddeltete,findbyidcreate
//there is also post which work after the find 
//inplace of find we can write any thing like create also
//user.pre("create",()=>{})




//update my passsword
exports.updatemypass=async(req,res)=>{
    const userId =req.user.id
    const{oldpassword,newpassword,confirmpassword} =req.body 
    if(!oldpassword || !newpassword ||!confirmpassword){
        return res.status(400).json({
            message:"please provide oldpassword,newpassword,confirmpassword"
        })
    }
    if(newpassword !==confirmpassword){
        return res.staust(400).json({
            message:"newpassword and confirmpassowrd didnot matched"
        })
    }
    //taking out the hash of the old password 
    const userdata=await user.findById(userId)
    const hasholdpassword=userdata.userpassword

    //check if oldpassword is correct ot not
    const isoldpasswordcorrect=await bcrypt.compareSync(oldpassword,hasholdpassword)
    if(!isoldpasswordcorrect){
        return res.status(400).json({
            message:"oldpassword didnot matched"
        })
    }

    //matched vayo vane
    userdata.userpassword=bcrypt.hashSync(newpassword,12)
    await userdata.save()
    res.status(200).json({
        message:"password changed successfully"
    })

//this method also workd but for password always use uppermethod
//     await User.findByIdAndUpdate(
//   userId,
//   {
//     userpassword: bcrypt.hashSync(newpassword, 12)
//   },
//   {
//     runValidators: true,
//     new: true
//   }
// )

}
