const mongoose=require("mongoose")

mongoose.connect("mongodb://127.0.0.1:27017/form")

const userSchema=mongoose.Schema({
    username: String,
    email: String,
    password:String,
    age:Number
})
const userModel= mongoose.model("users",userSchema)

module.exports=userModel;