const order = require("../../../model/orderSchema");

const product = require("../../../model/productmodel");

exports.getallorders =async(req,res)=>{
    const orders=await order.find().populate({
    path:"items.product",
    model:"product"
}).populate('user')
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

exports.getsingleorder = async(req,res)=>{
    const {id} = req.params 
     const {orderStatus} = req.body 
    //check if order exist or not
    const orders = await order.findById(id)
    if(!orders){
      return res.status(404).json({
        message:"No order found with that id"
      })
    }
    res.status(200).json({
        message:"order fetched successfully",
        data:orders
    })
}

exports.updateorderstatus=async(req,res)=>{
    const {id}= req.params
    const {orderStatus}= req.body 
    if(!orderStatus || !['pending','delivered','cancelled','ontheway','preparation'].includes(orderStatus.toLowerCase())){
        return res.status(400).json({
            message:"orderstatus is invalid or should be provided"
        })
    }
    const orders= await order.findById(id)
    if(!orders){
        return res.status(404).json({
            message:"No order found with that id"
        })
    }
    const updateorder = await order.findByIdAndUpdate(id,{
       orderstatus: orderStatus
    },{new:true}).populate({
        path:"items.product",
        model : "product"
    }).populate('user')
     let necessaryData
   if(orderStatus === "delivered"){
         necessaryData = updateorder.items.map((item)=>{
            return {
                quantity : item.quantity,
                productId : item.product._id,
                productStockQty : item.product.productstockqty
            }
        })

        for(var i = 0 ; i < necessaryData.length; i ++){
            await product.findByIdAndUpdate(necessaryData[i].productId,{
                productstockqty : necessaryData[i].productStockQty - necessaryData[i].quantity
            })
        }


    res.status(200).json({
        message:"order status updated successfully",
        data:updateorder
    })
}
}
exports.updatePaymentStatus = async(req,res)=>{
    const {id} = req.params 
    const {paymentStatus} = req.body 

    if(!paymentStatus || !['pending','unpaid','paid'].includes(paymentStatus.toLowerCase())){
        return res.status(400).json({
            message : "paymentStatus is invalid or should be provided"
        })
    }
    const orders= await order.findById(id)
    if(!orders){
        return res.status(404).json({
            message : "No order found with that id"
        })
    }
    const updatedOrder = await order.findByIdAndUpdate(id,{
        'paymentdetails.status' : paymentStatus
    },{new:true}).populate({
        path:"items.product",
        model : "Product"
    }).populate('user')

    res.status(200).json({
        message : "Order status updated Successfully",
        data : updatedOrder
    })
}

exports.deleteorder = async(req,res)=>{
    const {id}= req.params
    const orders = await order.findById(id)
    if(!orders){
      return res.status(400).json({
        message:"No order found with that id"
      })
    }
    await order.findByIdAndDelete(id)
    res.status(200).json({
        message:"order deleted successfully",
        data :null
    })
}