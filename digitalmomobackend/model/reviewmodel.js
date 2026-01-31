const mongoose =require("mongoose")
const Schema = mongoose.Schema

//userid,productid,rating(number),message

const reviewSchema = new Schema({
    userId:{
       
        type:Schema.Types.ObjectId, //jasto mongoose ma hamro id ta random huncha ni ta j ni value huncha tyo neither string not number huncha tei vayera jasto hamro objectid saved cha mangoose ma testai type matra vanya yesma aaile hamile id haleko haina matra type define gareko 
        //and ref vanna le chai type chai objectid of model schmea user ko jasto
       
        ref:"user",
         required:[true,"A review must be of user"]
    },
    productId:{
        type:Schema.Types.ObjectId,
        ref:"product",
        required:[true,"A review must be of product"]
    },
    rating:{
        type:Number,
        default:3
    },
    message:{
        type:String,
        required:true
    }
})

const review = mongoose.model("review",reviewSchema)
module.exports =review