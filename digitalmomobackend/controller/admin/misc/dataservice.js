const order = require("../../../model/orderSchema");
const user = require("../../../model/usermodel");
const product = require("../../../model/productmodel")

//this is done by oop method
class dataservice{
    async getdata(req,res){
        const orders = (await order.find()).length
        const users = (await user.find()).length
        const products = (await product()).length
        const allorders = await order.find().populate({
            path:"items.product",
            model:'product'
        }).populate('user')
        res.status(200).json({
            message:"Data fetched successfully",
            data:{
                orders,
                users,
                products,
                allorders
            }
        })
    }
}
const dataservices = new dataservice()
module.exports = dataservices