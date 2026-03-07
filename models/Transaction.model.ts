import mongoose from "mongoose";
import { Schema } from "mongoose";
import accountModel from "./account.model";
const TransactionSchema = new Schema({
    to:{
     type: mongoose.Schema.Types.ObjectId,
    ref:"accountModel",
    required:true,
    index:true
    },
    from:{
     type: mongoose.Schema.Types.ObjectId,
    ref:"accountModel",
    required:true,
    index:true
    },
    status:{
        type:String,
        enum:{
            values:["Pending","Complete","Failed","Reversed"]

        },
        default:"Pending"
        
    },
    amount:{
        type:Number,
        required:true,
        min:0
    },
    idempotencyKey:{
        type:String,
        required:true,
        index:true,
        unique:true
    }
    
},{timestamps:true})

const TransactionModel = mongoose.models.TransactionModel || mongoose.model("TransactionModel",TransactionSchema)
export default TransactionModel
