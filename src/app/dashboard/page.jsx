"use client";
import { interviewDomains, interviewTypes } from "@/data/interview";
import axios from "axios";
import { useRouter } from "next/navigation";
import React, { useState, useEffect } from "react";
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

  const [submiting, setSubmiting] = useState(false);

  const [interviewStore, setinterviewStore] = useState([]);

  const router = useRouter();

  const startInterview = async (item) => {
    if (item) {
      router.push(
        `/interview?data=${encodeURIComponent(JSON.stringify(item))}`,
      );
    } else {
      return;
    }
  };

  const deleteInterview = async (id) => {
    try {
      const res = await axios.delete(`/api/interview?id=${id}`, {
        withCredentials: true,
      });
      console.log(res.data);
      if (res.status === 200);
      toast.success("Interview Deleted");
    } catch (error) {
      const message = error?.response?.data?.message || "something went wrong ";
      toast.error(message);
      console.error(error);
    }
  };

  useEffect(() => {
    const fetchInterview = async () => {
      try {
        const res = await axios.get("/api/interview", {
          withCredentials: true,
        });
        console.log(res.data);
        setinterviewStore(res.data.found);
      } catch (error) {
        console.log(error);
      }
    };
    fetchInterview();
  }, []);

  const submit = async () => {
    if (submiting) return;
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
        // console.log(res.data);
        setIsOpen(false);
      }
    } catch (error) {
      const message = error?.response?.data?.message || "something went wrong ";
      toast.error(message);
      console.error(error);
    } finally {
      setSubmiting(false);
      toast.dismiss(id);
    }
  };

  return (
    <>
      <div className="w-full  h-screen  flex flex-col justify-start items-center overflow-hidden relative">
        <div className="w-full z-10 absolute h-screen bottom-0">
          <img
            className="h-full  w-full object-cover"
            src="/assets/dashboard_bg.jpg"
          />
        </div>

        <div className="flex z-30 flex-col text-white justify-between items-center gap-10 mt-6 ">
          <h1 className="text-3xl font-bold md:text-6xl text-shadow-lg/40 montserrat-normal select-none ">
            Interview Schedule
          </h1>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="relative inline-flex h-12 overflow-hidden rounded-full p-[1px] focus:outline-none focus:ring-1 focus:ring-blue-500 shadow-2xl "
          >
            <span className="absolute inset-[-1000%] animate-[spin_2s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#E2CBFF_0%,#393BB2_50%,#E2CBFF_100%)]" />
            <span className="inline-flex h-full w-full cursor-pointer items-center justify-center rounded-full  px-6 py-1 text-sm font-medium bg-[#1e0345] text-white backdrop-blur-3xl select-none">
              Add New Interview
            </span>
          </button>
        </div>

        {/* starting form  */}

        <div
          className={`${isOpen ? "block" : "hidden"} w-[90%] md:w-[75%] lg:w-[50%] lg:text-2xl md:text-3xl h-auto pb-5 z-30 mt-10 py-5 px-5 gap-3 rounded-3xl backdrop-blur-3xl bg-white/[10%]  flex flex-col text-xl text-white shadow-2xl`}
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

        {/* fetching list */}

        <div className="w-[90%] md:w-[85%] lg:w-[75%] mt-10 mx-auto bg-white/10 shadow-2xl rounded-xl p-3 sm:p-4 md:p-6 z-30">
          {/* Interview Data */}
          <div className="flex flex-col gap-3 md:gap-4">
            {interviewStore.map((item, index) => (
              <div
                key={item._id || index}
                className="relative p-[1px] rounded-lg overflow-hidden shadow-2xl w-full"
              >
                <span className="absolute inset-[-1000%] animate-[spin_2s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#E2CBFF_0%,#393BB2_50%,#E2CBFF_100%)]" />

                <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.2fr_1fr_1fr_auto] gap-4 lg:gap-6 items-center w-full h-auto p-4 md:p-5 rounded-lg bg-[#1e0345]">
                  <div className="min-w-0">
                    <p className="text-xs uppercase tracking-wide text-gray-400">
                      Name
                    </p>
                    <p className="font-semibold text-white break-words">
                      {item.name}
                    </p>
                  </div>

                  <div className="min-w-0">
                    <p className="text-xs uppercase tracking-wide text-gray-400">
                      Domain
                    </p>
                    <p className="text-gray-300 break-words">{item.domain}</p>
                  </div>

                  <div className="min-w-0">
                    <p className="text-xs uppercase tracking-wide text-gray-400">
                      Role
                    </p>
                    <p className="text-gray-300 break-words">
                      {item.interviewType}
                    </p>
                  </div>

                  <div className="sm:col-span-2 lg:col-span-1 flex flex-col sm:flex-row gap-2 sm:gap-3 lg:justify-end">
                    <button
                      onClick={() => startInterview(item)}
                      className="w-full sm:flex-1 lg:flex-none lg:w-auto px-5 py-2 bg-[#393BB2] text-white rounded-lg text-sm font-medium hover:bg-[#5145c5] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E2CBFF] transition"
                    >
                      View
                    </button>
                    <button
                      onClick={() => deleteInterview(item._id)}
                      className="w-full sm:flex-1 lg:flex-none lg:w-auto px-5 py-2 bg-[#ef1212] text-white rounded-lg text-sm font-medium hover:bg-[#c40e0e] focus:outline-none focus-visible:ring-2 focus-visible:ring-red-300 transition"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default page;
