import { timeStamp } from "console"
import mongoose from "mongoose"
import { Schema } from "mongoose"
import { LegderModel } from "./Ledger.model"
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
    message:"Status can be Active, Frozen or Closed",
    default:"Active"
 }
},
currency:{
    type:String,
    required:true,
    default:'INR'
},

},{timestamps:true})
AccountSchema.index({user:1,status:1})
AccountSchema.methods.getBalance = async function() {
  const balanceData = await LedgerModel.aggregate([
    { 
      $match: { account: this._id } 
    },
    {
      $group: {
        _id: null,
        debit: {
          $sum: {
            $cond: [
              { $eq: ["$type", "Debit"] },
              { $toDouble: "$amount" }, // <--- Convert to number here
              0
            ]
          }
        },
        credit: {
          $sum: {
            $cond: [
              { $eq: ["$type", "Credit"] },
              { $toDouble: "$amount" }, // <--- Convert to number here
              0
            ]
          }
        }
      }
    },
    {
      $project: {
        _id: 0,
        balance: { $subtract: ["$credit", "$debit"] }
      }
    }
  ]);

  return balanceData.length > 0 ? balanceData[0].balance : 0;
};
const accountModel = mongoose.models.accountModel ||  mongoose.model("accountModel",AccountSchema)
export default accountModel