"use client";

import Vapi from "@vapi-ai/web";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useMemo, useState } from "react";
import { FaUserCircle } from "react-icons/fa";
import { RiRobot2Fill } from "react-icons/ri";
import { toast } from "sonner";
import { FiPhoneOff } from "react-icons/fi";

function Interview() {
  const searchParams = useSearchParams();
  const interviewData = searchParams.get("data");
  const decoded = interviewData ? decodeURIComponent(interviewData) : null;
  const final = useMemo(
    () => (decoded ? JSON.parse(decoded) : null),
    [decoded],
  );

  const finishInterview = () => {};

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
    <div className="min-h-screen w-full  bg-[linear-gradient(to_bottom,#5f6b5e_0%,#8c84c9_22%,#5b4fb0_38%,#2a2470_55%,#0e0c36_75%,#05051a_100%)] flex flex-col items-center gap-6 md:gap-8 p-4 sm:p-6 lg:p-10">
      <div className="w-full flex-1 flex flex-col lg:flex-row items-stretch gap-4 md:gap-6 lg:gap-8">
        <div
          className={`relative flex-1 min-h-[260px] flex flex-col justify-center items-center gap-4 rounded-3xl bg-white/5 border shadow-2xl overflow-hidden transition-all duration-500 ease-in-out motion-preset-slide-up motion-duration-700 ${
            active === "agent"
              ? "border-[#E2CBFF]/60 shadow-[0_0_40px_rgba(57,59,178,0.45)]"
              : "border-white/10"
          }`}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-[#393BB2]/20 to-transparent pointer-events-none" />

          <div className="relative flex items-center justify-center">
            {active === "agent" && (
              <span className="absolute inset-0 rounded-full bg-[#E2CBFF]/30 animate-[heartbeat-ring_1.2s_ease-in-out_infinite]" />
            )}
            <span
              className={`relative z-30 p-5 rounded-full bg-gradient-to-br from-[#393BB2] to-[#5145c5] text-white text-5xl sm:text-6xl lg:text-[70px] shadow-lg ${
                active === "agent"
                  ? "animate-[heartbeat_1.2s_ease-in-out_infinite]"
                  : ""
              }`}
            >
              <RiRobot2Fill />
            </span>
          </div>

          <div className="relative z-30 flex flex-col items-center gap-2">
            <span className="text-xl sm:text-2xl text-white font-semibold tracking-widest">
              ASSISTANT
            </span>
            <span className="flex items-center gap-2 text-xs sm:text-sm text-gray-300">
              <span
                className={`h-2 w-2 rounded-full ${
                  active === "agent"
                    ? "bg-green-400 animate-[heartbeat_1.2s_ease-in-out_infinite]"
                    : "bg-gray-500"
                }`}
              />
              {active === "agent" ? "Speaking..." : "Idle"}
            </span>
          </div>
        </div>

        <div
          className={`relative flex-1 min-h-[260px] flex flex-col justify-center items-center gap-4 rounded-3xl bg-white/5 border shadow-2xl overflow-hidden transition-all duration-500 ease-in-out motion-preset-slide-up motion-duration-700 motion-delay-150 ${
            active === "user"
              ? "border-[#E2CBFF]/60 shadow-[0_0_40px_rgba(57,59,178,0.45)]"
              : "border-white/10"
          }`}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-white/10 to-transparent pointer-events-none" />

          <div className="relative flex items-center justify-center">
            {active === "user" && (
              <span className="absolute inset-0 rounded-full bg-[#E2CBFF]/30 animate-[heartbeat-ring_1.2s_ease-in-out_infinite]" />
            )}
            <span
              className={`relative z-30 p-5 rounded-full bg-white/15 text-white text-5xl sm:text-6xl lg:text-[70px] shadow-lg ${
                active === "user"
                  ? "animate-[heartbeat_1.2s_ease-in-out_infinite]"
                  : ""
              }`}
            >
              <FaUserCircle />
            </span>
          </div>

          <div className="relative z-30 flex flex-col items-center gap-2">
            <span className="text-xl sm:text-2xl text-white font-semibold tracking-widest">
              YOU
            </span>
            <span className="flex items-center gap-2 text-xs sm:text-sm text-gray-300">
              <span
                className={`h-2 w-2 rounded-full ${
                  active === "user"
                    ? "bg-green-400 animate-[heartbeat_1.2s_ease-in-out_infinite]"
                    : "bg-gray-500"
                }`}
              />
              {active === "user" ? "Speaking..." : "Idle"}
            </span>
          </div>
        </div>
      </div>

      <button
        onClick={finishInterview}
        className="group w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-3 rounded-full bg-[#ef1212] hover:bg-[#c40e0e] text-white text-sm sm:text-base font-semibold shadow-lg shadow-red-900/40 hover:shadow-red-700/50 hover:scale-105 active:scale-95 transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-300 motion-preset-slide-up motion-duration-700 motion-delay-300"
      >
        <FiPhoneOff className="text-lg group-hover:rotate-12 transition-transform duration-300" />
        Finish Your Interview
      </button>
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
