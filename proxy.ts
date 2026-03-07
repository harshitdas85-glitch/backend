import { NextResponse } from 'next/server';
import { NextRequest } from 'next/server';

import authMiddleware from './proxy/auth';
import { authuser } from './proxy/authuser';
import jwt from "jsonwebtoken"
// This function runs on every request that matches your matcher
export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const token = request.cookies.get("token");
  console.log("i am the main")  
  console.log(token?.value) 
    if(!token){
        return NextResponse.json({message:"Unauthorised Access"})
    }
    try{
     const decoded =  jwt.verify(token.value,process.env.JWT_TOKEN)
     console.log(decoded)
      if (pathname ==='/api/transactions') {
      return authuser(request, decoded); 
    }
    if (pathname.startsWith('/api/accounts')) {
      return authuser(request, decoded);
    }
     if (pathname.startsWith('/api/transactions/system/initial-funds')) {
      return authMiddleware(request, decoded);
    }

    
     NextResponse.next()
    }
    catch(error){
      console.log(error)
    }
    
}
const config={
  matcher: ['/api/accounts/path*', '/api/transactions/system/initial-funds',],
}
