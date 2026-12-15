"use client";

import Vapi from "@vapi-ai/web";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useMemo, useState } from "react";
import { FaUserCircle } from "react-icons/fa";
import { RiRobot2Fill } from "react-icons/ri";
import { toast } from "sonner";

function Interview() {
  const searchParams = useSearchParams();
  const interviewData = searchParams.get("data");
  const decoded = interviewData ? decodeURIComponent(interviewData) : null;
  const final = useMemo(
    () => (decoded ? JSON.parse(decoded) : null),
    [decoded],
  );
  const [active, setActive] = useState("");

  useEffect(() => {
    if (!final) return;

    const vapi = new Vapi(process.env.NEXT_PUBLIC_VAPI_API_KEY);
    const options = {
      model: {
        provider: "openai",
        model: "gpt-3.5-turbo",
        messages: [
          {
            role: "system",
            content: `You are an assistant of ai mock interview platform and your task is to interview candidates
                  based on their provided data.At a time you will ask a candidate a question,he/she will answer
                  it to you.then you will ask another question and this loop will continue.if you don't find relatable questions
                  from the data provided then you can create your own questions with the help of the provided data.
                  NAME:${final.name},ENTERVIEWTYPE:${final.interviewType},DOMAIN:${final.domain},QUESTIONS:${final.questions}`,
          },
        ],
      },
      voice: {
        provider: "deepgram",
        voiceId: "asteria",
      },
    };

    const id=toast.loading("please wait....Starting your interview");
    vapi.on("call-start", () => {
      vapi.say(
        `Hello...I am Sienna,Your mock interview assistent for the role of ${final.domain}.are you ready?`,
      );
      toast.dismiss(id);
    });
    vapi.on("speech-start", () => {
      setActive("agent");
      toast.dismiss(id);
    });
    vapi.on("speech-end", () => {
      setActive("user");
    });
    vapi.on("error", (error) => {
      console.error("Vapi Error:", error);
      toast.error("Something went wrong with the interview");
      toast.dismiss(id);
    });
    vapi.on("call-start-failed", (failure) => {
      console.error("Vapi call start failed:", failure);
      toast.dismiss(id);
    });
    vapi.on("call-start-success", (call) => {
      console.info("Vapi call started:", call);
      toast.dismiss(id);
    });
    vapi.on("message", (message) => {
      if (message?.type === "status-update" && message.status === "ended") {
        console.error("Vapi call ended:", message.endedReason ?? "unknown reason");
      }
    });

    const startTimer = window.setTimeout(() => {
      vapi.start(options).catch((error) => {
        console.error("Vapi start rejected:", error);
      });
    }, 0);

    return () => {
      window.clearTimeout(startTimer);
      vapi.stop();
    };
  }, [final]);

  return (
    <div className="bg-amber-600 h-screen w-full flex flex-col lg:flex-row justify-center items-center gap-8 px-5 py-8">
      <div className="bg-green-600 h-full w-full flex flex-col justify-center items-center relative gap-3 rounded-4xl shadow-2xl">
        <span className="p-5 bg-white/15 z-30 rounded-full text-[70px] text-white">
          <RiRobot2Fill />
        </span>
        <span className="text-2xl text-white z-30 font-semibold">
          ASSISTANT
        </span>
        <div
          className={`p-16 ${
            active === "agent" ? "opacity-100" : "opacity-0"
          } duration-300 ease-in-out scale-200 absolute z-10 top-[27%] md:top-[32%] lg:top-[43.50%] xl:top-[38%] motion-preset-pulse motion-duration-2000 left-1/2 -translate-x-1/2 bg-white/5 rounded-full`}
        />
      </div>
      <div className="bg-green-900 h-full w-full flex flex-col justify-center items-center relative gap-3 rounded-4xl shadow-2xl">
        <span className="p-5 bg-white/15 z-30 rounded-full text-[70px] text-white">
          <FaUserCircle />
        </span>
        <span className="text-2xl text-white z-30 font-semibold">YOU</span>
        <div
          className={`p-16 ${
            active === "user" ? "opacity-100" : "opacity-0"
          } duration-300 ease-in-out scale-200 absolute z-10 top-[27%] md:top-[32%] lg:top-[43.50%] xl:top-[38%] motion-preset-pulse motion-duration-2000 left-1/2 -translate-x-1/2 bg-white/5 rounded-full`}
        />
      </div>
    </div>
  );
}

function Page() {
  return (
    <Suspense fallback={null}>
      <Interview />
    </Suspense>
  );
}

export default Page;
