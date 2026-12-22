import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcrypt";
import { connectdb } from "@/config/connectdb";
import { User } from "@/models/user";
import jwt from "jsonwebtoken";
import * as jose from 'jose';

export async function POST(req) {
  await connectdb();

  const body = await req.json();
  const { type } = body;

  console.log(type);
  if (type === "login") {
    const { email, password } = body;
    try {

      const found = await User.findOne({email});
      if (!found){
        return NextResponse.json(
        {
          success: false,
          message: "User Not Found",
        },
        {
          status: 404,
        },
      ); 
      }

      const match = await bcrypt.compare(password , found.password);
      if (!match){
        return NextResponse.json(
        {
          success: false,
          message: "Incorrect Password",
        },
        {
          status: 403,
        },
      ); 
      }

      const token = jwt.sign({email: found.email}, process.env.JWT_SECRET,{expiresIn:'1d'});
      const res = NextResponse.json({
        success: true,
        message: "Login successful",
      });
      res.cookies.set('token',token,{
        httpOnly:true,
        secure:false,
        path: '/',
        sameSite: 'lax',
        maxAge: 86400
      });

      
      return res;

    } catch (error) {
        // console.log(error);
         return NextResponse.json(
        {
          success: false,
          message: "Something went wrong",
        },
        {
          status: 500,
        },
      ); 
    }
  }

  if (type === "register") {
    const { name, email, password } = body;
    const found = await User.findOne({ email });

    if (found) {
      return NextResponse.json(
        {
          success: false,
          message: "User Alreadt exists",
        },
        {
          status: 400,
        },
      ); 
    }
    const hashed = await bcrypt.hash(password,10);
    const newUser = new User({
        name , email , password:hashed
    }) 

    await newUser.save();

      return NextResponse.json(
        {
          success: true,
          message: "User register successfully",
        },
        {
          status: 201,
        },
      ); 
  }

  return NextResponse.json(
    {
      success: false,
      message: "Something wrong",
    },
    {
      status: 505,
    },
  );
}

export async function DELETE() {
  const res = NextResponse.json({
    success: true,
    message: "Logout successful",
  });

  res.cookies.set("token", "", {
    httpOnly: true,
    secure: false,
    path: "/",
    sameSite: "lax",
    maxAge: 0,
  });

  return res;
}
