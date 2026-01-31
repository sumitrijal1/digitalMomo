const product = require("../../model/productmodel")
const review = require("../../model/reviewmodel")

//this is for get product
exports.getproducts = async (req,res)=>{
    // const products =await product.find().populate({
    // path:'review',
    //           populate:  {
    //                          path:"userId",
    //                          select:"userName userEmail"
    //                         }})
    const products =await product.find()
    if(products.length==0){
        res.status(400).json({
            message:"No product found",
            products:[]
        })
    }
    else{
        res.status(200).json({
            message:"products fetched successfully",
           data: products
        })
    }
}



//this for getprduct by id
exports.getproduct=async(req,res)=>{
    const {id}=req.params
    if(!id){
        return res.status(400).json({
            message:"please provide the if(productid)"
        })
    }
    const products=await product.find({_id:id})
    const reviews =await review.find({productId:id}).populate("userId")
    if(products.length==0){
        res.status(400).json({
            message:"No product found with that id",
            products:[],
            reviews:[]
        })
    }else{
        res.status(200).json({
            message:"product fetched successfully",
           data:{
            products,
            reviews
           }
        })
    }
}