const mongoose  = require("mongoose")
const { reviewSchema } = require("./nextreviewmodel")
const Schema =mongoose.Schema

const productSchema= new Schema({
    productname:{
        type:String,
        required:[true,"productname must be provided"]
    },
    productdescription:{
        type:String,
        required:[true,"productdescription must be provided"]
    },
    productstockqty:{
        type:Number,
        required:[true,"productivity must be provided"]
    },
    productprice:{
        type:Number,
        required:[true,"productprice must be provided"]
    },
    prodcutStatus:{
        type:String,
        enum:["available","unavailable"]
    },
    productimage:{
        type:String
    },
    // reviews:[reviewSchema]
},{
    timestamps:true
})

 const product =mongoose.model("product",productSchema)
 module.exports = product