import { connectdb } from "@/config/connectdb";
import { Feedback } from "@/models/feedback";
import { NextResponse } from "next/server";
import mongoose from "mongoose";
import * as jose from "jose";

export async function GET(req) {
  try {
    await connectdb();

    const token = req.cookies.get("token")?.value;
    if (!token) {
      return NextResponse.json(
        {
          success: false,
          message: "Authentication required",
        },
        {
          status: 401,
        },
      );
    }

    const secret = new TextEncoder().encode(process.env.JWT_SECRET);
    const { payload } = await jose.jwtVerify(token, secret);

    const feedbackId = new URL(req.url).searchParams.get("id");
    if (feedbackId) {
      if (!mongoose.Types.ObjectId.isValid(feedbackId)) {
        return NextResponse.json(
          {
            success: false,
            message: "Feedback not found",
          },
          {
            status: 404,
          },
        );
      }

      const feedback = await Feedback.findOne({
        _id: feedbackId,
        userEmail: payload.email,
      });

      if (!feedback) {
        return NextResponse.json(
          {
            success: false,
            message: "Feedback not found",
          },
          {
            status: 404,
          },
        );
      }

      return NextResponse.json(
        {
          success: true,
          message: "Feedback fetched",
          feedback,
        },
        {
          status: 200,
        },
      );
    }

    const found = await Feedback.find({ userEmail: payload.email });

    if (found.length === 0) {
      return NextResponse.json(
        {
          success: false,
          message: "No Feedbacks Fetched",
        },
        {
          status: 404,
        },
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: "All Feedbacks Fetched",
        found,
      },
      {
        status: 200,
      },
    );
  } catch (error) {
    console.error("Failed to fetch feedback:", error);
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