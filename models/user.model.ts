import mongoose from "mongoose";
import { Schema } from "mongoose";
import bcrypt from "bcrypt"
const UserSchema = new Schema({
      name:{
        type:String,
        required:true
    },
      email:{
        type:String,
        required:true,
        unique:true,
        trim:true
    },
       password:{
        type:String,
        required:true,
        minlength:[6,"password should be more than 6"],
        select:false
    },
    systemUser:{
        type:Boolean,
        default:false,
        immutable:true,
        select:false
    }
},{timestamps:true})

UserSchema.pre('save',async function(next){
    try{
if(!this.isModified("password")){
     return
}
 const hash = await bcrypt.hash(this.password,10)
 this.password = hash
  
}catch(error){
    console.log(error)
}
})
UserSchema.methods.comparePassword = async function(password){
    return  await bcrypt.compare(password,this.password)
}

const UserModel = mongoose.models.UserModel ||  mongoose.model("UserModel",UserSchema)
export default UserModel