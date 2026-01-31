const mongoose =require("mongoose")
const user = require("../model/usermodel")
const adminseeder = require("../adminseeder")

exports.connectDatabase=async()=>{
    await mongoose.connect(process.env.Monog_Uri)
    console.log("Database connected successfully")

    //dataseeding is process of putting value directly and we have done here so it gets triggered eveytime the connectdatabase gets triggered 
    //admin seeder function is used and is always defined here because it is always triggered on the time the data base is conncted
   adminseeder()

}





