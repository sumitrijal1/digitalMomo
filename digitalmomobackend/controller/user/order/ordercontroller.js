const order = require("../../../model/orderSchema")
const user = require("../../../model/usermodel")


exports.createorder= async(req,res)=>{
    const userId = req.user.id
    const{shippingaddress,items,totalamount,paymentdetail,phonenumber}=req.body 
    if(!shippingaddress ||items.length=== 0 ||!totalamount ||!paymentdetail||!phonenumber){
        return res.status(400).json({
            message:"please provide shippingaddress ,items,totalamount , paymentdetails,phonenumber"
        })
    }
    //insert into orders
    const createorder =await order.create({
        user:userId,
        shippingaddress,
        items,
        totalamount,
        paymentdetail,
        phonenumber
    })
    const users= await user.findById(userId)
    users.cart =[]
     await users.save()
    res.status(200).json({
        message:"order created successfully",
        data:createorder
    })
}



exports.getmyorders =async(req,res)=>{
 const userId =req.user.id
 const orders =await order.find({user:userId}).populate({
    path:"items.product",
    model:"product",
    //we are writing model so that mongoose understand it better 
    select:"-productstockqty -createdAt -updateAt -review -__v"
    
 })
 if(orders.length==0){
    return res.status(404).json({
        message:"No orders",
        data:[]
    })
 }
 res.status(200).json({
    message:"orders fetched successfully",
    data:orders
 })
}

exports.updatemyorder = async(req,res)=>{
   const userId= req.user.id 
   const {id} = req.params 
   const {shippingaddress,items} =req.body 
   if(!shippingaddress ||items.length ==0){
    return res.status(400).json({
        message:"please provide shippingaddress ,items"
    })
   }
   //check if the trying to update user is true ordered user
   //we can do this by this way also
//    const existingorder = await order.findOne({
//     _id: orderId,
//     user: userId
//   })

//   if (!existingorder) {
//     return res.status(404).json({
//       message: "Order not found or unauthorized"
//     })
//   }
   if(existingorder.user !==userId){
    res.status(403).json({
        message:"you dont have permission to update this order"
    })
   }
    
   //get order of above id 
   const existingorder = await order.findById(id)
   if(!existingorder){
    return res.status(404).json({
        message:"No order with that id"
    })
   }

   if(existingorder.orderstatus =="ontheway"){
    return res.status(400).josn({
        message:"you cannot update order when it is on the way"
    })
   }
 const updateorder = await order.findByIdAndUpdate(id,{shippingaddress,items},{new:true})
 res.status(200).json({
    message:"order update successfully",
    data:updateorder
 })

}

exports.deletemyorder =async(req,res)=>{
    const userId =req.user.id 
    const {id}= req.params 
    //check if order sexists or not
    const orders = await order.findById(id)
    if(!orders){
        return res.status(400).json({
            message:"No order with that id"
        })
    }
    if(orders.user != userId){
        return res.status(400).json({
            message:"you dont have permission to delete this order"
        })
    }
    if(orders.orderstatus !=='pending'){
        return res.status(400).json({
            message:'you cannot delete this order as it is not pending'
        })
    }
    await order.findByIdAndDelete(id)
    res.status(200).json({
        message:"order deleted successfully",
        data:null
    })
}

exports.cancelorder =async(req,res)=>{
    const {id} =req.body
    const userId = req.user.id 

    //check if order exists or not
    const orders = await order.findById(id)
    if(!orders){
        return res.status(400).json({
            message:"No otder with that id"
        })
    }
    if(orders.user !=userId){
        return res.status(400).json({
            message:"you dont have permission to deltet this order"
        })
    }
    if(orders.orderstatus !=="pending"){
        return res.status(400).json({
            message:"You cannot cancel this order as it is not pending"
        })
    }
   const updateorder= await order.findByIdAndUpdate(id,{
        orderstatus:"cancelled"
    },{new:true})
    res.status(200).json({
        message:"order cancelled successfully",
        data:updateorder

    })
}