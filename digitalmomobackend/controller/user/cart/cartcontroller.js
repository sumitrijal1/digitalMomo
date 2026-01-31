const product = require("../../../model/productmodel")
const user = require("../../../model/usermodel")




exports.addtocart=async(req,res)=>{
    const userId =req.user.id
    const {productId} =req.params
    console.log("params:", req.params)
    console.log("user:", req.user)
    if(!productId){
        return res.status(400).json({
            message:"please provide productId"
        })
    }
    const productexist = await product.findById(productId)
    if(!productexist){
        return res.status(404).json({
            message:"No product with that productId"
        })
    }
   
    const users=await user.findById(userId)

    //check if that productid already exists or not,yeti xa vaney quantity matra badaune natra produtc lai nai add garne
    const existingcaritem = users.cart.find((item)=>item.product.equals(productId))//since it user.cart.find is purely javascript nothing to do with mongodb so it return object
    //like if there is array.find then it returns array
    if(existingcaritem){
        existingcaritem.quantity+=1
    }else{
      users.cart.push({
        product:productId,
        quantity:1
      })
    }
    await users.save()
     const updateduser = await user.findById(userId).populate('cart.product')
    res.status(200).json({
        message:"product added to cart",
        data:updateduser.cart
    })
}

exports.getmycartitems=async(req,res)=>{ 
    const userId=req.user.id
    const userData= await user.findById(userId).populate({
        path:"cart.product",
        select:"-productstatus"
    })
    res.status(200).json({
        message:"cart item fetched successfully",
        data:userData.cart
    })
}

exports.deleteitemfromcart=async(req,res)=>{
    const {productId}=req.params
    const userId =req.user.id 
    //check if that product exists or not
    const products = await product.findById(productId)
    if(!products){
        return res.status(404).json({
            message:"No product with that productId"
        })
    }
    //get user cart
    const users=await user.findById(userId)
    users.cart =users.cart.filter(item=>item.product!=productId)
    await users.save()
    res.status(200).json({
        message:"Item removed from the cart"
    })
}
//this is done to delete multiple from the cart 1 process
// exports.deleteItemsFromCart = async (req, res) => {
//   const { productIds } = req.body
//   const userId = req.user.id

//   await user.findByIdAndUpdate(
//     userId,
//     {
//       $pull: {
//         cart: { $in: productIds }
//       }
//     }
//   )

//   res.status(200).json({
//     message: "Items removed from cart successfully"
//   })
// }

// here $pull is used to remove the items from the array and $in is used to if it inlcude the value or not
// $pull removes from arrays
// $in matches multiple values
// $pull + $in removes multiple values at once

//this is done to delete multiple from the cart 2 process


// exports.deleteitemfromcarts=async(req,res)=>{
//     const {productId}=req.params
//     const {productIds}=req.body
//     const userId =req.user.id 
//     //check if that product exists or not
//     const products = await product.findById(productId)
//     if(!products){
//         return res.status(404).json({
//             message:"No product with that productId"
//         })
//     }
//     //get user cart
//     const users=await user.findById(userId)
//     productIds.forEach(productIds=>{
//     users.cart =users.cart.filter(pid=>pid!=productIds)
//     })
    
//     await users.save()
//     res.status(200).json({
//         message:"Item removed from the cart"
//     })
// }



exports.updatecartitems = async(req,res)=>{
    const userId = req.user.id
    const {productId} = req.params 
    const {quantity} = req.body 

    const users = await user.findById(userId)
    const cartitem = users.cart.find((item)=>item.product.equals(productId))
    if(!cartitem){
        return res.status(404).json({
            message:"No item with that id"
        })
    }
    cartitem.quantity = quantity;
    await users.save()

    res.status(200).json({
        message:"item updated successfully",
         data: users.cart
    })
}