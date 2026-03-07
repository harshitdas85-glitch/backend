import dns from "dns"
dns.setServers(['8.8.8.8', '8.8.4.4']);
import { NextResponse } from "next/server";
import { NextRequest } from "next/server";
import { Connect } from "@/config/mongodb";
import jwt from "jsonwebtoken"
import UserModel from "@/models/user.model";
import { cookies } from "next/headers";

await Connect()



export async function POST(request :NextRequest){
try{
   const req = await request.json()
   const {name,email,password} = req
   if(!name || !email || !password){
    NextResponse.json({error:"Fill all the details"},{status:404})

   }
   const checkemail = await UserModel.findOne({email:email})
   if(checkemail){
    NextResponse.json({error:"Email Exists"},{status:404})
   }
   const user = await UserModel.create({
    name:name,email:email,password:password,systemUser:false
   })
const token = jwt.sign({_id:user._id},process.env.JWT_TOKEN!,{expiresIn:"3d"})
const cookie = cookies()
; (await cookie).set("token",JSON.stringify(token),{httpOnly:true,secure:true})
   return NextResponse.json({success:true,user,token})




}
catch(error){
    console.log("Facing Error")
    console.log(error)
}
}