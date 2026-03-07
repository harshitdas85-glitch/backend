import UserModel from "@/models/user.model";
import { cloudlocationfinder_v1alpha } from "googleapis";
import jwt from "jsonwebtoken"
import { NextRequest,NextResponse } from "next/server";


async function authMiddleware(request : NextRequest){
    const token = request.cookies.get("token")
    if(!token){
        return NextResponse.json({message:"Unauthorised Access"})
    }

try{
    const decoded = jwt.verify(token,process.env.JWT_TOKEN)
    const user = await UserModel.findById(decoded._id).select("+systemUser")
if(!user.systemUser){
    return NextResponse.json({message:"Forbidden Access"})

}
request.headers.set("user",JSON.stringify(user))

}catch(error){
return NextResponse.json({message:"Unauthorised Access",success:false})
}
}
export const config = {
      matcher: ['/api/transactions']
      
}
export default authMiddleware