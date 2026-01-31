const order = require("../../../model/orderSchema")
const product = require("../../../model/productmodel")

const fs = require("fs")

require("dotenv").config()
//mongoose stores the data as a array of object for different no of items forlike
//[{productname,
        // productdescription,
        // productprice,
        // productstockqty,
        // productstatus,
        // productimage:process.env.localhost_url+filepath
//    },
//     {// productdescription,
        // productprice,
        // productstockqty,
        // productstatus,
        // productimage:process.env.localhost_url+filepath
//       }]
//
exports.createproduct =async(req,res)=>{
    let file =req.file
    if(!file){
        filepath ="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ1dQPM88-Vq0f-YM8xILMQdKktXgKBMN6XH9cCBleA&s"
    }else{
        filepath= req.file.filename //User uploads image ➝ multer saves file in /uploads ➝ backend saves only the filename/path in DB

    }
    const {productname,productdescription,productprice,productstatus,productstockqty}=req.body 
    if(!productname || !productdescription ||!productprice ||!productstatus ||!productstockqty){
        return res.status(400).json({
            message:"please provide productname,productdescription,productprice,productstatus,productstockqty"
        })
    }
    //insert into the prosuct collection/table
    await product.create({
        productname,
        productdescription,
        productprice,
        productstockqty,
        productstatus,
        productimage:process.env.localhost_url+filepath
        // express.static('./uploads') → files served at root URL (/filename)
        //Any file inside ./uploads can be requested by its filename directly at the root URL

        //express.static('./uploads') with prefix /uploads → files served at /uploads/filename
        //Only serve files in ./uploads if the URL starts with /uploads.”

      //Always match the URL you store in the DB with how you serve the static folder.
       
        // express.static('./uploads') 
     // filepath = req.file.filename;
     // productimage: "http://localhost:3000/" + filepath;


    // express.static('./uploads') 
     //filepath = "/uploads/" + req.file.filename;
      //productimage: "http://localhost:3000" + filepath;

    })
    res.status(200).json({
        message:"product created successfully"
    })
}






//to delete the product
 exports.deletepost = async(req,res)=>{
    const{id}= req.params
    if(!id){
        return React.status(400).json({
            message:"please provide id"
        })
    }
    await product.findByIdAndDelete(id)

    const olddata=await product.findById(id)
    if(!olddata){
        return res.status(404).json({
            message:"no data found woth that id"
        })
    }
    const oldproductimage =olddata.productimage
    const lengthtocut =process.env.localhost_url.length
    const finalpathaftercut = oldproductimage.slice(lengthtocut)
  
        //remove file from the upload folder
       fs.unlink("./uploads/" + finalpathaftercut,(err)=>{
            if(err){
                console.log("error deleteing file",err)
            }
            else{
                console.log("file deleted successfully")
            }
    })
    res.status(200).json({
        message:"product delete successfully"
    })
 }


 //to update the product[combination of get and create]
 exports.editproduct=async(req,res)=>{
    const {id}=req.params
    const{productname,productdescription,productprice,productstatus,productstockqty} =req.body
    if(!productname|| !productdescription ||!productprice ||!productstockqty ||!productstatus ||!id){//if these are not provided then this message is shown
        return res.status(400).json({
            message:"please provide productname,productdescription,productprice,productstatus,productstockqty,id"
        })
    }
    const olddata=await product.findById(id)
    if(!olddata){
        return res.status(404).json({
            message:"no data found woth that id"
        })
    }
    
   const dates= await product.findByIdAndUpdate(id,{
        productname,
        productdescription,
        productprice,
        productstockqty,
        productstatus,
        productimage:req.file && req.file.filename ?process.env.localhost_url + req.file.filename :oldproductimage
    },

    {
        new : true, //this done so that thw value is updated successfully
        runValidators:true//Run the schema validation rules when updating data yesma chai j schema ma condition haleko cha tyo hunai parcha
    //Create/Save → Validators run automatically
    // Update → Need runValidators: true
    }
)
const oldproductimage =olddata.productimage
    const lengthtocut =process.env.localhost_url.length
    const finalpathaftercut = oldproductimage.slice(lengthtocut)
    if(req.file && req.file.filename){//this means there should be file and something  content on the file 
        //remove file from the upload folder
       fs.unlink("./uploads/" + finalpathaftercut,(err)=>{
            if(err){
                console.log("error deleteing file",err)
            }
            else{
                console.log("file deleted successfully")
            }
        })
    }
    res.status(200).json({
        message:"product updatted successfully",
        data:dates
    })
 }
 exports.updateProductStatus = async(req,res)=>{
    const {id} = req.params 
    const {productStatus} = req.body 

    if(!productStatus || !['available','unavailable'].includes(productStatus.toLowerCase())){
        return res.status(400).json({
            message : "productStatus is invalid or should be provided"
        })
    }
    const products= await product.findById(id)
    if(!products){
        return res.status(404).json({
            message : "No product found with that id"
        })
    }
    const updatedProduct = await product.findByIdAndUpdate(id,{
         productstatus: productStatus
    },{new:true})

    res.status(200).json({
        message : "product status updated Successfully",
        data : updatedProduct
    })
}
exports.updateProductStockAndPrice =  async(req,res)=>{
    const {id} = req.params 
    const {productStockQty,productPrice} = req.body 

    if(!productStockQty && !productPrice){
        return res.status(400).json({
            message : "Please provide productStockQty or productPrice"
        })
    }
    const products= await product.findById(id)
    if(!products){
        return res.status(404).json({
            message : "No product found with that id"
        })
    }
    const updatedProduct = await product.findByIdAndUpdate(id,{
        productstockqty : productStockQty ? productStockQty : products.productstockqty,
        productprice : productPrice ? productPrice : products.productprice
    },{new:true})

    res.status(200).json({
        message : "product status updated Successfully",
        data : updatedProduct
    })
}

exports.getOrdersOfAProduct = async(req,res)=>{
    const {id:productId} = req.params

    // check if this productExist or not 
    const products = await product.findById(productId)
    if(!products ){
       return res.status(400).json({
            message : "No product Found"
        })
    }
    const orders = await order.find({'items.product' : productId})
    console.log(orders)

    res.status(200).json({
        message : "Product ORdres fetched",
        data : orders
    })
}