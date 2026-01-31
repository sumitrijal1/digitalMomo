const  multer =require("multer")

const storage = multer.diskStorage({
    destination:function(req,file,cb){
      //check the mimetypes of file
      const allowfiletypes =['image/png','image/jpg','image/jpeg']
      if(!allowfiletypes.includes(file.mimetype)){
        cb(new Error("this filetype is not supporeted"))
        return
      }
        cb(null,'./uploads')//cb(error,success) //cb(euta matra argument lai ni error treat hunvha)
    },
    filename:function(req,file,cb){
        cb(null,Date.now()+"-"+file.originalname)
    }
})
 module.exports ={multer,storage}