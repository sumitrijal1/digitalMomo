const {default:axios} =require("axios")
const order = require("../../../model/orderSchema")
const user = require("../../../model/usermodel")
exports.initialkhaltipayment = async(req,res)=>{
    const {orderId,amount} = req.body
    if(!orderId||!amount){
        return res.status(400).json({
            message:"please provide orderid ,amount"
        })
    }
    let orders =await order.findById(orderId)
    if(!orders){
        return res.status(404).json({
            message:"Order not found with that id"
        })
    }
    //check  the coming amount is the total amount of order
    if(orders.totalamount !==amount){
        return res.status(400).json({
            message:"Amount must be equal to totalAmount"
        })
    }
    const data ={
        return_url:"http://localhost:5173/success",
        purchase_order_id:orderId,
        amount:amount*100,
        website_url:"http://localhost:3000/",
        purchase_order_name:"orderName_"+ orderId
    }
    const response = await axios.post("https://a.khalti.com/api/v2/epayment/initiate/",data,{
        headers:{
            'Authorization':'key 503d66b404944ee787dd041aff687c5b'
        }
    })
    
    orders.paymentdetail.pidx =response.data.pidx 
    console.log(response.data)
    await orders.save()
    // res.redirect(response.data.payment_url)
    res.status(200).json({
        message:"payment successful",
        paymentUrl :response.data.payment_url
    })
}

exports.verifypidx =async(req,res)=>{
    const pidx =req.body.pidx
    const userId = req.user.id
    const response = await axios.post("https://a.khalti.com/api/v2/epayment/lookup/",{pidx},{
         headers:{
            'Authorization':'key 503d66b404944ee787dd041aff687c5b'
        }
    })
    if(response.data.status=='Completed'){
        //database ma modification
        let orders = await order.find({'paymentdetail.pidx':pidx})
        orders[0].paymentdetail.method = 'khalti'
        orders[0].paymentdetail.status ='paid'
        await orders[0].save()
        const users =await  user.findById(userId)
        users.cart=[]
        await users.save()
        //notify to frontend
        // res.redirect("http://localhost:3000")
        res.status(200).json({
            message:"payment verified successfully"
        })
     }
     //else{
    //     //notify error to frontend
    //     res.redirect("http://localhost:3000/errorPage")
    // }

}
// if (response.data.status === 'Completed') {

//     // 1. Update database
//     let orders = await order.find({ 'paymentdetail.pidx': pidx });

//     orders[0].paymentdetail.method = 'khalti';
//     orders[0].paymentdetail.status = 'paid';
//     await orders[0].save();

//     // 2. Get userId (VERY IMPORTANT)
//     const userId = orders[0].user.toString(); // or orders[0].userId

//     // 3. Emit socket event to that user
//     io.to(userId).emit("payment-success", {
//         message: "Payment successful 🎉",
//         orderId: orders[0]._id,
//         amount: orders[0].totalAmount,
//     });

//     // 4. Respond to Khalti (no redirect needed)
//     return res.status(200).json({
//         success: true,
//         message: "Payment verified and user notified"
//     });

// } else {

//     const userId = orders[0].user.toString();

//     io.to(userId).emit("payment-failed", {
//         message: "Payment failed ❌"
//     });

//     return res.status(400).json({
//         success: false,
//         message: "Payment failed"
//     });
// }
// if we are doing pidx =req.body then the khalti withe the help of webhook automatically put the value the user donot have to 
// provide the pidx it is done by khalti itself 
// req.query.pidx and redirect  is not recommended because after we make payment then only the pidx get the value but before it get value if we
// cross the browser then the payment will be made but the db will not be updated and here the khalti also donot request the backend that the payemnt have been made go update the order.db
// here request means  to inform in req.body the khalti inform thr bakcend to update the db and backend make response to khalti that the db is updated 
// Do NOT rely on redirect + req.query to update payment status.
// DO rely on webhook (req.body) to update the database.

// if we use webhook like req.body,req.status,req.amount,req.transaction_id,req.fee,req.refunded ,purchase_order_id,purchase_order_name,product_identity,product_name,payment_method,transaction_time
// then we donot need to call the the lookup api but if we dont use webhooks then we need to use lookup api cuz 
// there is noone to inform the backedn that payment has been made 
// in webhook the khalti itself inform the backend so we alsways need to give respose from the backend tokhalti

   