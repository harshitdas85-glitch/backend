import { NextResponse,NextRequest } from "next/server";
import dns from "dns"
dns.setServers(['8.8.8.8', '8.8.4.4']);
import { Connect } from "@/config/mongodb";
import UserModel from "@/models/user.model";
import { createToken } from "@/helpers/token";
import { cookies } from "next/headers";
import accountModel from "@/models/account.model";

export async function GET(request:NextRequest,{ params }: { params: { id: string } }
){
await Connect()
    const {id} = await params
 
      const userId = request.headers.get("x-user-id");
         if (!userId) {
           return NextResponse.json(
             { success: false, error: "Missing x-user-id header" },
             { status: 400 }
           );
         }
        
          
      const account = await accountModel.findOne({_id:id,user:userId}) 
     if(!account){
        return NextResponse.json({message:"account not found"},{status:400})
     }
     const balance = await account.getBalance();
     return NextResponse.json({account,balance})
}