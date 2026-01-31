const user = require("../../model/usermodel")
const bcrypt=require("bcryptjs")
const jwt = require("jsonwebtoken")
const sendEmail = require("../../services/sendmail")



//this is for register page login

exports.registeruser=async(req,res)=>{
     const {email,password,phonenumber,username}= req.body 
     if(!email || !password || !phonenumber ||!username){
        return res.status(400).json({
            message:"please provide email,password,phonenumber"
        })
     }

     //check if that email already exist or not
     const foundemail=await user.find({useremail:email})
     //since the find return an  array  of those dtabase which is matching the email 
     if(foundemail.length>0){//so if matching email is found then in array is not empty
        return res.status(404).json({
            message:"user with that email aleady registered"
        })
     }
    const users= await user.create({
        username:username,
        userphonenumber:phonenumber,
        useremail: email,
        userpassword:bcrypt.hashSync(password,10)
     })
     res.status(201).json({
        message:"user registered successfully",
        data:users
     })
}

//this for login page logic

exports.loginuser=async(req,res)=>{
    const{email,password}=req.body
    if(!email||!password){
     return res.status(400).json({
        message:"please enter email,password"
     })
    }
    //check if the emaul user exist or not
    const foundemail=await user.find({useremail:email}).select("+userpassword")//here we are telling  retrun the array of the matched email from database
    if(foundemail.length===0){// if matching email is not dounf then the array is empty so 0
        return res.status(404).json({
            message:"user with this email is not registered "
        })  
    }
    console.log(foundemail[0])

    const isMatched = bcrypt.compareSync(password,foundemail[0].userpassword)// we cannot write foundmail.password cux he find methos return an array and to access
    //array we should write like this only
    if(isMatched){
     const token=jwt.sign({id:foundemail[0]._id},process.env.Secretkey,{
            expiresIn:"30d"

        })
    

      res.status(200).json({
        message:"user logged in successfully",
        data:foundemail,
        token:token
      })
    }
    else{
        res.status(400).json({
           message:"invalid password"
        }) 
    }
}

//this id for forgot password page

exports.forgotpassword=async(req,res)=>{
    const{email}=req.body;
    if(!email){
        return res.status(400).json({
            message:"please provide email"
        })
    }
    //check if that email is registered or not
    const foundmail= await user.find({useremail:email})
    if(foundmail.length==0){
        return res.status(404).json({
            message:"user with email is not registered"
        })
    }

    //send otp to that email
   const otp = Math.floor(1000 + Math.random() * 9000);
   foundmail[0].otp=otp
   await foundmail[0].save()
 

    await sendEmail({
        email:email,
        subject:"Your OTP for digitalmomo forgotpassword ",
        message:` yout opt is${otp}.Dont share with anyone`
    })
    res.status(200).json({
        message:"Otp sent successfully",
        data:email
    })
    
}

//verify otp

exports.verifyotp=async(req,res)=>{
    const {email,otp}=req.body;
    if(!email||!otp){
        return res.status(400).json({
            message:"please provide email,otp"
        })
    }
    //check if that otp is correct or not of that email
    const userexist= await user.find({useremail:email}).select("+otp +isotpverified")
    if(userexist.length ===0){
        return res.status(404).json({
            message:"Email is not registered"
        })
    }
    if(userexist[0].otp !==otp*1){//this otp from frontend is in string form so by multiplying with 1 gives a number 
        res.status(400).json({
            message:"invalid otp"
        })
    }else{
        //dispost the otp so cannot be used next time the same otp
        userexist[0].otp=undefined
        userexist[0].isotpverified=true
        await userexist[0].save() 
        res.status(200).json({
            message:"otp is correct"
        })
    }
}


exports.resetpassword= async(req,res)=>{
    const {email,newpassword,confirmpassword}=req.body
    if(!email||!newpassword||!confirmpassword){
        return res.status(400).json({
            message:"please provide email,newpassword,confirmpassword"
        })
    }
    if(newpassword!==confirmpassword){
        return res.status(400).json({
            message:"newpassword and confirmpassword doesn't match"
        })
    }
    const userexist= await user.find({useremail:email}).select("+isotpverified")
    if(userexist.length==0){
        return res.status(404).json({
            message:"user email not registered"
        })
    }
    if(userexist[0].isotpverified !=true){
        return res.status(400).json({
            message:"you cannot perform this action"
        })
    }
    userexist[0].userpassword= bcrypt.hashSync(newpassword,10)
    userexist[0].isotpverified =false
    await userexist[0].save()
    

    res.status(200).json({
        message:"password changed successfully"
    })
}