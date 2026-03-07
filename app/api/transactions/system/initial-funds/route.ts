import { NextResponse,NextRequest } from "next/server";
import dns from "dns"
import bson from "bson"
dns.setServers(['8.8.8.8', '8.8.4.4']);
import { Connect } from "@/config/mongodb";
import UserModel from "@/models/user.model";
import { createToken } from "@/helpers/token";
import { cookies } from "next/headers";
import accountModel from "@/models/account.model";
import mongoose from "mongoose";
import TransactionModel from "@/models/Transaction.model";
import { LegderModel } from "@/models/Ledger.model";
await Connect()


export async function POST(request : NextRequest){
  try {
      const req = await request.json()
      const {to,amount,idempotencyKey} = req
      console.log(to)
      if(!to || !amount || !idempotencyKey){
          return NextResponse.json({
              message:"to, amount and idempotencykey are required"
          },{status:404})
  
      }
      const user = request.headers.get('user')
      const user1 = JSON.parse(user)
      const toUser = await accountModel.findOne({_id:to})
      

      if(!toUser){
       
          return NextResponse.json({message:"Invalid Account"},{status:400})
      }

    
      const fromUser = await accountModel.findOne({ user:user1._id
      })
     console.log(fromUser)
      if(!fromUser || user1.systemUser===false){
          return NextResponse.json({message:"System user account not found",success:false})
  
      }
      const session = await mongoose.startSession()
      session.startTransaction()
  
      const transaction = new TransactionModel({
          from:fromUser._id,
          to,
          amount,
          idempotencyKey,
          status: "Pending"
      })
   
        const debitLedger = await LegderModel.create([{
          account:fromUser._id,
          amount:amount,
          transaction:transaction._id,
      type:'Debit'
         
      }],{session})
        const creditLedger = await LegderModel.create([{
          account:to,
          amount:amount,
          transaction:transaction._id,
      type:'Credit'
         
      }],{session})
           transaction.status = "Complete"
           await transaction.save({session})
           await session.commitTransaction()
           session.endSession()
       return NextResponse.json({message:"Initial Funds transaction completed",transaction})
  } catch (error) {
    console.log(error)
    return NextResponse.json({message:"error"})
  }
}



