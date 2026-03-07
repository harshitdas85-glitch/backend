import { NextResponse,NextRequest } from "next/server";
import { Connect } from "@/config/mongodb";
import dns from "dns"
dns.setServers(['8.8.8.8', '8.8.4.4']);
import UserModel from "@/models/user.model";
import { createToken } from "@/helpers/token";
import { cookies } from "next/headers";
await Connect()

 export async function POST(request : NextRequest){
 try{
    const req = await request.json()
    const {email,password} = req
    if(!email || !password){
    return NextResponse.json({success:false,message:"Please provide all the details"})
    }
    const user = await UserModel.findOne({email:email}).select("+password")
    if(!user){
       return   NextResponse.json({success:false,message:"Wrong credentials"})
    }
    console.log(user)
   const isvalid = await user.comparePassword(password)
   console.log(isvalid)
   if(!isvalid){
     return   NextResponse.json({success:false,message:"password errro"})
   }

   const token = createToken({_id:user._id})
   const cookie = await cookies()
     cookie.set("token", token, {
      httpOnly: true,
      secure: true,
      sameSite: "strict",
      path: "/",
    });
    console.log("success")
   return  NextResponse.json({success:true,user,token})
}catch(error){
    console.log(error)
     return   NextResponse.json({success:false,message:"Wrong credentials"})
}
}
