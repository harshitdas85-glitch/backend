import { NextResponse,NextRequest } from "next/server";
import dns from "dns"
dns.setServers(['8.8.8.8', '8.8.4.4']);
import { Connect } from "@/config/mongodb";
import UserModel from "@/models/user.model";
import { createToken } from "@/helpers/token";
import { cookies } from "next/headers";
import accountModel from "@/models/account.model";
await Connect()



export async function POST(request: NextRequest) {
    
  try {
    let body = {};
    try {
      body = await request.json();
    
      
    } catch {
      body = {}; 
    }

    const userId = request.headers.get("x-user-id");
    if (!userId) {
      return NextResponse.json(
        { success: false, error: "Missing x-user-id header" },
        { status: 400 }
      );
    }
    const check = await accountModel.findOne({user : userId})
if(check){
   
    return NextResponse.json({success:true,check})
}
    const account = await accountModel.create({
      user: userId,
      ...body,
    });

    return NextResponse.json({ success: true, account });
  } catch (err: any) {
    console.error("Error in POST /api/accounts:", err);
    return NextResponse.json(
      { success: false, error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
export async function GET(request:NextRequest){
    const userId = request.headers.get("x-user-id");
    if (!userId) {
      return NextResponse.json(
        { success: false, error: "Missing x-user-id header" },
        { status: 400 }
      );
    }
    const accounts = await accountModel.find({user:userId})
     return  NextResponse.json({accounts})
}