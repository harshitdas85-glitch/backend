import { NextRequest,NextResponse } from "next/server";
import UserModel from "@/models/user.model";
import dns from "dns"
import bson from "bson"
dns.setServers(['8.8.8.8', '8.8.4.4']);
import jwt from "jsonwebtoken"
import { Connect } from "@/config/mongodb";
Connect()
export async function authuser(request:NextRequest,decoded){
  // Example: block unauthenticated users
 
  console.log("I am the user middleware")
    const user = await UserModel.findById(decoded._id)
     if (!user) {
      return NextResponse.redirect(new URL('/login', request.url));
    }

    const response = NextResponse.next();
    response.headers.set("x-user-id", user._id.toString());
    return response
}
