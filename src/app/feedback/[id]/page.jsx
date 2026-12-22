"use client";

import axios from "axios";
import { useParams, useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import { IoIosArrowDown } from "react-icons/io";
import ReactMarkdown from "react-markdown";
import remarkBreaks from "remark-breaks";
import remarkGfm from "remark-gfm";
import { toast } from "sonner";

const FeedbackPage = () => {
  const { id } = useParams();
  const router = useRouter();
  const [feedback, setFeedback] = useState(null);
  const [loading, setLoading] = useState(true);
  const [transcriptVisible, setTranscriptVisible] = useState(false);

  useEffect(() => {
    const fetchFeedback = async () => {
      try {
        const res = await axios.get(
          `/api/feedback?id=${encodeURIComponent(id)}`,
          {
            withCredentials: true,
          },
        );
        setFeedback(res.data.feedback);
      } catch (error) {
        const message =
          error?.response?.data?.message || "Something went wrong";
        toast.error(message);
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchFeedback();
  }, [id]);

  return (
    <div className="min-h-screen w-full bg-[linear-gradient(to_bottom,#5f6b5e_0%,#8c84c9_22%,#5b4fb0_38%,#2a2470_55%,#0e0c36_75%,#05051a_100%)] flex flex-col items-center p-4 sm:p-6 lg:p-10">
      <div className="w-full max-w-5xl">
        <button
          onClick={() => router.push("/dashboard")}
          className="mb-6 px-5 py-2 bg-[#393BB2] text-white rounded-lg text-sm font-medium hover:bg-[#5145c5] transition"
        >
          Back to Dashboard
        </button>

        {loading ? (
          <p className="text-white">Loading feedback...</p>
        ) : feedback ? (
          <div className="flex flex-col gap-6">
            <section className="bg-white shadow-2xl rounded-xl p-4 sm:p-6 md:p-8">
              <div className="flex flex-col gap-2 md:grid md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)_auto] md:items-center md:gap-5">
                <h1 className="text-2xl md:text-3xl font-bold text-black md:truncate">
                  {feedback.name}
                </h1>
                <p className="text-gray-700 md:truncate">{feedback.domain}</p>
                <p className="text-sm text-gray-700 md:whitespace-nowrap">
                  {feedback.createdAt
                    ? new Date(feedback.createdAt).toLocaleDateString()
                    : "Date unavailable"}
                </p>
              </div>
            </section>

            <section className="bg-white shadow-2xl rounded-xl p-4 sm:p-6 md:p-8">
              <div className="flex items-center justify-between gap-4">
                <h2 className="text-xl md:text-2xl font-bold text-black">
                  Interview Transcript
                </h2>
                <button
                  type="button"
                  aria-expanded={transcriptVisible}
                  aria-controls="interview-transcript"
                  onClick={() => setTranscriptVisible(!transcriptVisible)}
                  className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-slate-800 hover:bg-slate-100 transition-colors duration-150"
                >
                  {transcriptVisible ? "Hide transcript" : "View transcript"}
                  <IoIosArrowDown
                    className={`transition-transform duration-200 ${transcriptVisible ? "rotate-180" : ""}`}
                  />
                </button>
              </div>
              <div
                id="interview-transcript"
                aria-hidden={!transcriptVisible}
                className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out ${transcriptVisible ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
              >
                <div className="min-h-0 overflow-hidden">
                  <div className="mt-4 flex flex-col gap-3 rounded-xl bg-slate-100 p-3 sm:p-5">
                    {feedback.transcript?.length ? (
                      feedback.transcript.map((item, index) => {
                        const isUser = item.role === "user";
                        return (
                          <div
                            key={item._id || index}
                            className={`w-fit max-w-[90%] rounded-2xl px-4 py-3 ${
                              isUser
                                ? "self-end rounded-br-sm bg-[#393BB2] text-white"
                                : "self-start rounded-bl-sm bg-white text-slate-900 shadow-sm"
                            }`}
                          >
                            <p className="mb-1 text-xs font-semibold opacity-75">
                              {isUser ? "You" : "Interviewer"}
                            </p>
                            <p className="whitespace-pre-wrap break-words">
                              {item.messege}
                            </p>
                          </div>
                        );
                      })
                    ) : (
                      <p className="text-slate-700">No transcript available.</p>
                    )}
                  </div>
                </div>
              </div>
            </section>

            <section className="bg-white rounded-xl shadow-2xl p-4 sm:p-6 md:p-8">
              <h2 className="text-xl md:text-2xl font-bold text-slate-900 mb-5">
                Interview Feedback
              </h2>
              <div className="whitespace-pre-wrap break-words text-sm leading-7 text-slate-700 [tab-size:4] sm:text-base [&_a]:text-indigo-700 [&_a]:underline [&_blockquote]:my-4 [&_blockquote]:border-l-4 [&_blockquote]:border-indigo-300 [&_blockquote]:pl-4 [&_blockquote]:italic [&_code]:rounded [&_code]:bg-slate-100 [&_code]:px-1 [&_code]:py-0.5 [&_code]:font-mono [&_code]:text-sm [&_h1]:mb-3 [&_h1]:mt-5 [&_h1]:text-2xl [&_h1]:font-bold [&_h1]:text-slate-900 [&_h2]:mb-2 [&_h2]:mt-4 [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-slate-900 [&_h3]:mb-2 [&_h3]:mt-3 [&_h3]:text-lg [&_h3]:font-semibold [&_h3]:text-slate-900 [&_li]:pl-1 [&_ol]:mb-3 [&_ol]:list-decimal [&_ol]:space-y-1 [&_ol]:pl-6 [&_p]:mb-3 [&_p:last-child]:mb-0 [&_pre]:my-4 [&_pre]:overflow-x-auto [&_pre]:whitespace-pre [&_pre]:rounded-xl [&_pre]:bg-slate-100 [&_pre]:p-4 [&_strong]:font-semibold [&_strong]:text-slate-900 [&_table]:my-4 [&_table]:w-full [&_table]:border-collapse [&_td]:border [&_td]:border-slate-200 [&_td]:p-2 [&_th]:border [&_th]:border-slate-200 [&_th]:bg-slate-100 [&_th]:p-2 [&_ul]:mb-3 [&_ul]:list-disc [&_ul]:space-y-1 [&_ul]:pl-6">
                <ReactMarkdown remarkPlugins={[remarkGfm, remarkBreaks]}>
                  {feedback.feedback || "No feedback available."}
                </ReactMarkdown>
              </div>
            </section>
          </div>
        ) : (
          <p className="text-white">Feedback could not be loaded.</p>
        )}
      </div>
    </div>
  );
};

export default FeedbackPage;
