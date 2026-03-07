import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import UserModel from './models/user.model';
import authMiddleware from './proxy/auth';
import jwt from "jsonwebtoken"
// This function runs on every request that matches your matcher
export async function proxy(request: NextRequest) {
  // Example: block unauthenticated users
  const token = request.cookies.get('token');
  if (!token) {
    return NextResponse.redirect(new URL('/login', request.url))
  }
 
  console.log(process.env.JWT_TOKEN)
   const decoded = jwt.verify(token.value,process.env.JWT_TOKEN)
  
    const user = await UserModel.findById(decoded._id)
     if (!user) {
      return NextResponse.redirect(new URL('/login', request.url));
    }

    const response = NextResponse.next();
    response.headers.set("x-user-id", user._id.toString());
     await authMiddleware(request)
    return response;
}

export const config = {
  matcher: ['/api/accounts', '/api/transactions'],
};

