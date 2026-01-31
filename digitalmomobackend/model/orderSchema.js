const mongoose =require("mongoose")
const Schema = mongoose.Schema
 const orderSchema=new Schema({
    user:{type:mongoose.Schema.Types.ObjectId, ref:"user"},
    items:[{
        quantity:{type:Number,required:true},
        product:{type:mongoose.Schema.Types.ObjectId,ref:"product",required:true}
    }],
    totalamount:{type:Number , required:true},
    shippingaddress :{type:String , required :true},
    phonenumber:{type:Number,required:true},
    orderstatus:{
        type:String,
        enum:['pending','delivered','cancelled','ontheway','preparation'],
        default:'pending'
    },
    paymentdetail:{
        pidx:{type:String},
        method:{type:String,enum:['COD','khalti'],default:'COD'},
        status:{type:String,enum:['paid','unpaid','pending'],default:'pending'}
    }
 },{
    timestamps:true
 })

 const order=mongoose.model("order",orderSchema)
 module.exports = order