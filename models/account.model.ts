import { timeStamp } from "console"
import mongoose from "mongoose"
import { Schema } from "mongoose"
const AccountSchema = new Schema({
user:{
    type: mongoose.Schema.Types.ObjectId,
    ref:"UserModel",
    required:true,
    index:true
},
status:{
    type:String,
 enum:{
    values:["Active","Frozen","Closed"],
    message:"Status can be Active, Frozen or Closed"
 }
},
currency:{
    type:String,
    required:true,
    default:'INR'
},

},{timestamps:true})
AccountSchema.index({user:1,status:1})

const accountModel = mongoose.models.accountModel ||  mongoose.model("accountModel",AccountSchema)
export default accountModel