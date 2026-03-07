import mongoose from "mongoose";
import { Schema } from "mongoose";

const LedgerSchema =  new Schema({
    account:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"accountModel",
        required:true,
        index:true,
        immutable:true
    },
    amount:{
        type:Number,
        required:true,
        immutable:true
    },
    transaction:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"TransactionModel",
        required:true,
        index:true, 
        immutable:true

    },
    type:{
        type:String,
        enum:{
            values: ["Credit","Debit"]

        },
        required:true,
        immutable:true
    }
},{timestamps:true})

function PreventLedgerModification(){
    throw new Error("Ledger entries are immutable and can not be modified")

}

LedgerSchema.pre('findOneAndUpdate',PreventLedgerModification)
LedgerSchema.pre('updateOne',PreventLedgerModification)
LedgerSchema.pre('deleteOne',PreventLedgerModification)
LedgerSchema.pre('deleteMany',PreventLedgerModification)
LedgerSchema.pre('updateMany',PreventLedgerModification)
LedgerSchema.pre('findOneAndDelete',PreventLedgerModification)
LedgerSchema.pre('findOneAndReplace',PreventLedgerModification)
 export const LegderModel = mongoose.models.LedgerModel || mongoose.model("LedgerModel",LedgerSchema)