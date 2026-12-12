import { NextRequest, NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";
import { Interview } from "@/models/interview";
import { connectdb } from "@/config/connectdb";
import * as jose from 'jose';

export async function POST(req) {
  await connectdb();

  const body = await req.json();
  const { name, domain, interview, experience } = body;
  try {

      const secret = new TextEncoder().encode(process.env.JWT_SECRET);
      const token = req.cookies.get("token")?.value;

      const { payload } = await jose.jwtVerify(token, secret);


    const ai = new GoogleGenAI({
        apiKey:process.env.GEMINI_API_KEY
    });


    const prompt = `DATA:${name},${domain},${interview},${experience}.
                    You are an AI assistent of a Mock INterview Platform called ACEIT.FR and I have provied you
                    the data of the corrent user. based on the current data you have to give me a number of questions 
                    whitch i will asked to the user one by one. If there is no experience mention or provided then generate the 
                    questions based on bigginer level, otherwise reframe the questions based on the number of years of experience
                    provided in the data.
                    
                   NOTE:You have to give me all the questions in a Array of String format so that after getting the response i should properly
                   parse the string into a JSON object.
                   MANDATORY:You have to only give me the String Array other then that dont respond with any unnecessery text`

    const interaction = await ai.interactions.create({
      model: "gemini-3.5-flash-lite",
      input: prompt,
    });

    const newInterview = new Interview({
         name, userEmail: payload.email, domain, interviewType: interview, experience, questions:interaction.output_text 
    });

    await newInterview.save();

       return NextResponse.json(
            {
              success: true,
              message: "Interview created",
              newInterview ,
            },
            {
              status: 200,
            },
          );
  } catch (error) {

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


export async function GET(req){

  await connectdb();
   try {

    const secret = new TextEncoder().encode(process.env.JWT_SECRET);
    const token = req.cookies.get("token")?.value;

    const { payload } = await jose.jwtVerify(token, secret);

    const found = await Interview.find({userEmail:payload.email});

    
       return NextResponse.json(
            {
              success: true,
              message: "All Interviews Fetched",
              found ,
            },
            {
              status: 200,
            },
          );

   } catch (error) {
    
       return NextResponse.json(
            {
              success: false,
              message: "Something went wrong",
              found ,
            },
            {
              status: 500,
            },
          );

   }
}


export async function DELETE(req){
    await connectdb();
    const id =req.url.split("=")[1];

    try {
      const deleted = await Interview.findByIdAndDelete(id);
      if (deleted){
        return NextResponse.json(
            {
              success: true,
              message: "Interview successfully deleted",
            },
            {
              status: 200,
            },
          );
      }
      return NextResponse.json(
            {
              success: true,
              message: "Nothing to be Deleted",
            },
            {
              status: 404,
            },
          );
    } catch (error) {
      return NextResponse.json(
            {
              success: false,
              message: "Something went wrong",
              found ,
            },
            {
              status: 500,
            },
          );
    }
}
