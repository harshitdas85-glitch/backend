import { Connect } from "@/config/mongodb";
import UserModel from "@/models/user.model";
import dns from "dns"
import bson from "bson"
dns.setServers(['8.8.8.8', '8.8.4.4']);
import jwt from "jsonwebtoken"
import { NextRequest,NextResponse } from "next/server";
Connect()


async function authMiddleware(request : NextRequest,decoded){
    console.log("I am the system middleware")

try{
    console.log(decoded._id)
    const user = await UserModel.findById(decoded._id).select("+systemUser")
if(!user.systemUser){
    return NextResponse.json({message:"Forbidden Access"})
    
}
console.log(user)
const response = NextResponse.next()
    response.headers.set("user",JSON.stringify(user))
    return response

}catch(error){
return NextResponse.json({message:"Unauthorised Access Middleware",success:false},{status:404})
}
}

export default authMiddleware