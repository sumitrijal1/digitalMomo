const product = require("../../../model/productmodel")

const review =require("../../../model/reviewmodel")

exports.createreview =async(req ,res)=>{
    const userId = req.user.id
     const {rating,message} = req.body 
     const productId= req.params.id //tthis is always done from dynamic routing in frontend 
     //dynamic routing can be done for every crud operation and we receive data for dyanmic routing from params .so params is used for dynamic routing if we use params we need to know there is dymaic routing
     if(!rating || !message ||!productId){
        return res.status(400).json({
            message:"please provide rating,message,prodiucts"
        })
     }
     //check if the productid product exists or not
     const productexist = await product.findById(productId)
     if(!productexist){
        return res.status(404).json({
            message:"product with that productid doesnot exist"
        })
     }
     //insert these into review
     await review.create({
        userId,
        productId,
        rating,
        message


     })
     res.status(200).json({
        message:"review added successfully"
     })
  }
  //this is for showing the productreviews separately
//   exports.getproductreview =async(req,res)=>{
//    const productId=req.params.id
//    if(!productId){
//       return res.status(400).json({
//          message:"please provide productId"
//       })
//    }
//    const productExist = await product.findById(productId)
//    if(!productExist){
//       return res.status(404).json({
//          message:"product with that id doesnot exist"
//       })
//    }
//    // const reviews =await review.find({productId}).populate("userId").populate("productId")
//    //Populate = take an ObjectId stored in a field → fetch the corresponding document from the referenced collection → replace the ID with the document (optionally only selected fields).
//     //here userid is holding the id of the user model so it will help us to get the all the model of user schema 
//     //if we only write userId then it will provide all the field of user schema and if we write like this than populate("useid","name email") then we can get id ,name and email field only  
//    //how is this working
//    //  Mongoose sees that userId has ref: "User".
//         // It takes the ID stored in userId (e.g., "64abc123").
//         // It queries the User collection for _id = "64abc123".
//         // It replaces the userId field in the review document with the fetched User document.
//          //"name email" tells Mongoose: only return these fields, ignore others like password

//    //we can also do the nested populate . if one schema is defined inside another schema and if we want to do  populate then we do by the nested populate

   
//     res.status(200).json({
//          message:"review fetched successfully",
//          data:reviews

//       })
   
//   }

  exports.getmyreviews= async(req,res)=>{
   const userId = req.user.id 
   const reviews = await review.find({userId})
   if(reviews.length==0){
      res.status(404).json({
         message:"You haven't given review to any products yet",
         reviews:[]
      })
   }else{
      res.status(200).json({
         message:"Review fetched successfully",
        data: reviews
      })
   }
  }

exports.deletereview = async(req,res)=>{
   const reviewid = req.params.id 
   //check if that user created this review
   const userId =req.user.id 
   if(!reviewid){
      res.status(400).json({
         message:"please provide reviewid"
      })
   }
   const reviews = review.findById(reviewid)
   const ownerifofreview = reviews.userId
   if(ownerifofreview !== userId){
      return res.status(400).json({
         message:"you dont have permission to delte this review"

      })
   }
   
   await review.findByIdAndDelete(reviewid)
   res.status(200).json({
      message:"review delete successfully"
   })
}

//this is done for nested populate if we want to send the review in the product api then we do this and in placeor
//router.route("/reviews/:id")
// .get(getproductreview)
// .delete(isauthenticated,deletereview)
// .post(isauthenticated,catchAsync(addproductreview)) 
//after doing this now in prodcutroue get api after find we can write the populate
//like this
//exports.getproduct = async (req,res)=>{
// const products =await product.find().populate({
//path:reviews,
//populate:(
   //path:userId;
 //  select:"username email"
//)
//})

// exports.addproductreview=async(req,res)=>{
//    const productId=req.params.id 
//    const{rating,message}=req.body
//    const userId=req.user.id 
//    const review={
//       userId,
//       rating,
//       message
//    }
//    const product=await product.findById(productId)
//    product.reviews.push(review)
//    await product.save()
//    res.json({
//       message:"review done"
//    })
// }