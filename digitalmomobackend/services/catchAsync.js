//catch asynchronius error
//this is higher order function
module.exports =(fn)=>{//it takes another function as a argument
    return (req,res,next)=>{
        fn(req,res,next).catch((err)=>{
            return res.status(500).json({
                message:err.message ,
                fullError:err
            })
        })
    }
}