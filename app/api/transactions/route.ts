import { NextResponse,NextRequest } from "next/server";
import { Connect } from "@/config/mongodb";
import accountModel from "@/models/account.model";
import TransactionModel from "@/models/Transaction.model";
import mongoose from "mongoose";
import { LegderModel } from "@/models/Ledger.model";
Connect()

export async function POST(request : NextRequest){
    const req =  await request.json()
    const {from,to,amount,idempotencyKey} = req
    if(!from || !to || !amount || !idempotencyKey){
      return  NextResponse.json({
            message:"Some fields are absent"
        },{status:400})
    }
    
    const fromUseraccount = await accountModel.findOne({
        _id:from,
    })
    const toUserAccount = await accountModel.findOne({
        _id:to,

    })
    console.log(from)
    console.log(to)
    if(!fromUseraccount || !toUserAccount){
        return NextResponse.json({
            message: "Invalid fromaccount or toccount"
        })
    }
    const isTransactionAlreadyExists = await TransactionModel.findOne({idempotencyKey:idempotencyKey})
   if(isTransactionAlreadyExists){
    if(isTransactionAlreadyExists.status === 'Completed'){
      return  NextResponse.json({message:"transaction is completed"},{status:200})
    }
    if(isTransactionAlreadyExists.status === 'Pending'){
       return  NextResponse.json({message:"transaction is still Processing"},{status:200})
    }
     if(isTransactionAlreadyExists.status === 'Failed'){
       return  NextResponse.json({message:"transaction Failed"},{status:500})
    }
      if(isTransactionAlreadyExists.status === 'Reversed'){
       return  NextResponse.json({message:"transaction was Reversed"},{status:500})
    }
   }
//    if(from.status !== "Active" || to.status !== 'Active'){
//     return NextResponse.json({message:"Both from and to accounts should be active"},{status:400})
//    }

   const balance = await fromUseraccount.getBalance()

    if(balance<amount){
        return NextResponse.json({success:false,message:"Insufficient Balance"})
    }


    const session = await mongoose.startSession()
    session.startTransaction()
    const transaction = new TransactionModel({
        from,
        to,
        amount,
        idempotencyKey,
        status: "Pending"
    })
  const debitLedgerEntry = await LegderModel.create([{
    account:from,
    amount:amount,
    transaction:transaction._id,
    type: "Debit"

  }],{session})
    const creditLedgerEntry = await LegderModel.create([{
    account:to,
    amount:amount,
    transaction:transaction._id,
    type: "Credit"

  }],{session})
  transaction.status = "Completed"
  await transaction.save({session})
  await session.commitTransaction()
  session.endSession()
   
}
