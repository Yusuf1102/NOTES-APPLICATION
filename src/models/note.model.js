const mongoose = require("mongoose")

// How to define schema
const noteSchema = new mongoose.Schema({
    title : String,
    description : String
})

//how to create model and why 
// to perform CRUD operation in DB 
const noteModel = mongoose.model("note",noteSchema)

module.exports = noteModel