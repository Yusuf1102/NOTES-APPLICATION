const mongoose = require("mongoose")

//Logic to connect with database
async function connectDB() {
    await mongoose.connect("mongodb+srv://yt:mfEqEsnvpRIIamJD@yt-backend.ciy1mdy.mongodb.net/Diary")
    console.log("database connected")
    
}
module.exports=connectDB