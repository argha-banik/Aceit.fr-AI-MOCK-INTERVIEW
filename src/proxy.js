import { NextResponse,NextRequest } from 'next/server'
import * as jose from 'jose'

export async function proxy(request) {
  
try {
  const secret = new TextEncoder().encode(process.env.JWT_SECRET);  
  const token = request.cookies.get('token')?.value;
  

  const { payload } = await jose.jwtVerify(token, secret);

  console.log(payload);
    
  return NextResponse.next();

} catch (error) {

   return NextResponse.redirect(new URL('/', request.url));
    
}
}

export const config = {
  matcher: ['/dashboard',]
}