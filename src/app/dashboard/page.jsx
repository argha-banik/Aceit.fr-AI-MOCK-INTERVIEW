"use client";
import { interviewDomains, interviewTypes } from "@/data/interview";
import axios from "axios";
import React, { useState } from "react";
import { IoMdArrowDropdown } from "react-icons/io";
import { toast } from "sonner";

const page = () => {
  const [domain, setDomain] = useState("");
  const [domainVisible, setDomainVisible] = useState(false);

  const [interview, setInterview] = useState("");
  const [interviewVisible, setInterviewVisible] = useState(false);

  const [name, setName] = useState("");
  const [experience, setexperince] = useState("");

  const [isOpen, setIsOpen] = useState(false);

  const [submiting , setSubmiting] = useState(false)

  const submit = async () => {
    if (submiting ) return;
    if (!name || !domain || !interview) {
      toast.error("Name , Domain , Interviewtype Requred");
      return;
    }
    const id = toast.loading("Submiting....");
    try {
      const res = await axios.post(
        "/api/interview",
        {
          name,
          domain,
          interview,
          experience,
        },
        {
          withCredentials: true,
        },
      );
      if (res.status === 200) {
        toast.dismiss(id);
        toast.success("interview created successfully :)");
        setIsOpen(false);
      }
    } catch (error) {
      const message = error?.response?.data?.message || "something went wrong ";
      toast.error(message);
      console.error(error);
    } finally {
      setSubmitting(false);
      toast.dismiss(id);
    }
  };

  return (
    <>
      <div className="w-full  h-screen  flex flex-col justify-start items-center overflow-hidden relative">
        <div className="w-full z-10 absolute h-screen bottom-0">
          <video
            className="h-full  w-full object-cover"
            src="/assets/bg_video.mp4"
            muted
            autoPlay
            loop
          />
        </div>

        <div className="flex z-30 flex-col text-white justify-between items-center gap-10 mt-6 ">
          <h1 className="text-3xl font-bold md:text-6xl ">
            Interview Schedule
          </h1>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="relative inline-flex h-12 overflow-hidden rounded-full p-[1px] focus:outline-none focus:ring-1 focus:ring-blue-500 "
          >
            <span className="absolute inset-[-1000%] animate-[spin_2s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#E2CBFF_0%,#393BB2_50%,#E2CBFF_100%)]" />
            <span className="inline-flex h-full w-full cursor-pointer items-center justify-center rounded-full  px-6 py-1 text-sm font-medium bg-[#1e0345] text-white backdrop-blur-3xl">
              Add New Interview
            </span>
          </button>
        </div>

        {/* starting form  */}

        <div
          className={`${isOpen ? "block" : "hidden"} w-[90%] md:w-[75%] md:text-3xl h-auto pb-5 z-30 mt-10 py-5 px-5 gap-3 rounded-3xl backdrop-blur-3xl bg-white/[10%]  flex flex-col text-xl text-white`}
        >
          <input
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter Your Name"
            type="text"
          />
          <input
            onChange={(e) => setexperince(e.target.value)}
            placeholder="Enter Your Experince (if any)"
            type="text"
          />
          <span
            className=" select-none flex items-center gap-2"
            onClick={() => setDomainVisible(!domainVisible)}
          >
            {domain ? domain : "Select your domain"}
            <IoMdArrowDropdown
              className={`${domainVisible ? "rotate-180" : "rotate-0"} duration-500 ease-in-out text-2xl`}
            />{" "}
          </span>
          <div
            className={`w-full ${domainVisible ? "block" : "hidden"} max-h-40 bg-white/10 px-5 py-5 rounded-2xl flex flex-col  overflow-y-scroll scrollbar-hide`}
          >
            {interviewDomains.map((item, idx) => {
              return (
                <span
                  key={idx}
                  onClick={() => {
                    setDomain(item);
                    setDomainVisible(false);
                  }}
                  className="select-none"
                >
                  {item}
                </span>
              );
            })}
          </div>
          <span
            className=" select-none flex items-center gap-2"
            onClick={() => setInterviewVisible(!interviewVisible)}
          >
            {interview ? interview : "Interview Type"}
            <IoMdArrowDropdown
              className={`${interviewVisible ? "rotate-180" : "rotate-0"} duration-500 ease-in-out text-2xl`}
            />{" "}
          </span>
          <div
            className={`w-full ${interviewVisible ? "block" : "hidden"} max-h-40 bg-white/10 px-5 py-5 rounded-2xl flex flex-col  overflow-y-scroll scrollbar-hide`}
          >
            {interviewTypes.map((item, idx) => {
              return (
                <span
                  key={idx}
                  onClick={() => {
                    setInterview(item);
                    setInterviewVisible(false);
                  }}
                  className="select-none"
                >
                  {item}
                </span>
              );
            })}
          </div>
          <div className="h-auto w-auto">
            <button
              onClick={submit}
              className="bg-amber-50 text-black w-full py-2 text-center rounded-4xl"
            >
              Submit
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default page;
