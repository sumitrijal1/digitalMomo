const restrictto=(...roles)=>{ //(...)also known as rest operator if uesed as parameter and if used in array like[...] spread operator.here it defines everything passed as a argument as array like in productroute we send admin as a argument here it will reurn the array of it ["admin"]
     return (req,res,next)=>{
        const userrole =req.user.role 
        if(!roles.includes(userrole)){
            res.status(403).json({
                message:"you dont have permission for this ...forbidden"
            })
        }else{
            next()
        }
     }
}
module.exports=restrictto