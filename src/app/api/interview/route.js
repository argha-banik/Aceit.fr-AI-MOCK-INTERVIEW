import { NextRequest, NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";
import { Interview } from "@/models/interview";
import { connectdb } from "@/config/connectdb";

import * as jose from "jose";
import { Feedback } from "@/models/feedback";


export async function POST(req) {
  await connectdb();

  const body = await req.json();
  const { type } = body;
  if (type === "create") {
    const { name, domain, interview, experience } = body;
    try {
      const secret = new TextEncoder().encode(process.env.JWT_SECRET);
      const token = req.cookies.get("token")?.value;

      const { payload } = await jose.jwtVerify(token, secret);

      const ai = new GoogleGenAI({
        apiKey: process.env.GEMINI_API_KEY,
      });

      const prompt = `DATA:${name},${domain},${interview},${experience}.
                    You are an AI assistent of a Mock INterview Platform called ACEIT.FR and I have provied you
                    the data of the corrent user. based on the current data you have to give me a number of questions 
                    whitch i will asked to the user one by one. If there is no experience mention or provided then generate the 
                    questions based on bigginer level, otherwise reframe the questions based on the number of years of experience
                    provided in the data.
                    
                   NOTE:You have to give me all the questions in a Array of String format so that after getting the response i should properly
                   parse the string into a JSON object.
                   MANDATORY:You have to only give me the String Array other then that dont respond with any unnecessery text`;

      const interaction = await ai.interactions.create({
        model: "gemini-3.5-flash-lite",
        input: prompt,
      });

      const newInterview = new Interview({
        name,
        userEmail: payload.email,
        domain,
        interviewType: interview,
        experience,
        questions: interaction.output_text,
      });

      await newInterview.save();

      return NextResponse.json(
        {
          success: true,
          message: "Interview created",
          newInterview,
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
  if (type === "submit") {
    const { name, email, domain, interviewTranscript } = body;
    // console.log(name, email, domain, interviewTranscript);

    try {
      const ai = new GoogleGenAI({
        apiKey: process.env.GEMINI_API_KEY,
      });

      const prompt = `DATA:${name},${domain},${JSON.stringify(interviewTranscript)}.
                      You've been provided with an interview data along with all transcripts now you have to properly
                      understand and analyse the entire transcript and provide the feedback in properly formatted
                      markdown string on sections: how much accurately the user is answering, confident levels,
                      on which areas to improve, pros and cons.

                      NOTE: If you did'nt found necessary information then simply return with a default
                      message that you did'nt found enough transcript for analyzing but no need to assume anything.  `;

      const interaction = await ai.interactions.create({
        model: "gemini-3.5-flash-lite",
        input: prompt,
      });
      // console.log(interaction.output_text);//mal

      return NextResponse.json(
        {
          success: true,
          message: "Feedback genareted succesfully",
          feedback:interaction.output_text,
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

  if(type === 'save'){
    const {name ,domain, email, interviewTranscript, feedback} = body;

    try {
      const newFeedback = new Feedback({
        name, domain, userEmail: email, transcript: interviewTranscript, feedback
      });
      await newFeedback.save();
      return NextResponse.json(
        {
          success: true,
          message: "Feedback saved succesfully",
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
}

export async function GET(req) {
  await connectdb();
  try {
    const secret = new TextEncoder().encode(process.env.JWT_SECRET);
    const token = req.cookies.get("token")?.value;

    const { payload } = await jose.jwtVerify(token, secret);

    const found = await Interview.find({ userEmail: payload.email });

    return NextResponse.json(
      {
        success: true,
        message: "All Interviews Fetched",
        found,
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
        found,
      },
      {
        status: 500,
      },
    );
  }
}

export async function DELETE(req) {
  await connectdb();
  const id = req.url.split("=")[1];

  try {
    const deleted = await Interview.findByIdAndDelete(id);
    if (deleted) {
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
        found,
      },
      {
        status: 500,
      },
    );
  }
}
