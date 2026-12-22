"use client"
import { navbar } from "@/data/navbar";
import { GiHamburgerMenu } from "react-icons/gi";
import { FaLocationArrow } from "react-icons/fa";
import { RxCross1 } from "react-icons/rx";
import { useState } from "react";
import Link from "next/link";



export default function Home() {
  const [menuvisible , setvisible ]= useState(false)
  return (
    <>
    <main className="relative isolate w-full">
    <div aria-hidden="true" className="fixed inset-0 z-0">
      <img
        src="/assets/AI_mockinterview_bg.png"
        alt=""
        className="h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-slate-950/40" />
    </div>
    <div className="relative z-10">
    <section id="home" className="h-[100vh] w-full relative overflow-hidden flex flex-col justify-start items-center">
      {/* NAVBAR */}

      <div className={`w-full h-screen backdrop-blur-3xl bg-white/[1%]  z-30 fixed  top-0 ${menuvisible ? "translate-y-0":"-translate-y-full"} duration-300 ease-in-out`}>
        <span onClick={()=>setvisible(false)} className=" absolute top-5 right-7 text-4xl text-white "><RxCross1 /></span>
         <div className="text-white w-full montserrat-normal flex flex-col gap-2 text-4xl justify-center items-center mt-60">
              {navbar.map((item) => {
                return (
                  <Link
                    href={item.link}
                    onClick={() => setvisible(false)}
                    className="hover:text-white/75 transition-colors duration-150"
                    key={item.link}
                  >
                    {item.name}
                  </Link>
                );
              })}
          </div>
          <div className=" text-white w-full mt-3 montserrat-normal flex flex-col gap-2 text-4xl justify-center items-center">
            <Link href={"/login"} className="text-white">Login</Link>
            <Link href={"/register"} className="bg-white text-black w-auto rounded-full px-5 text-3xl py-2">Register</Link>
          </div>
      </div>


      <div className="h-auto backdrop-blur-3xl bg-white/10 py-2 absolute top-5 w-[90%] xl:w-[50%] rounded-full flex justify-between items-center px-10">
          <span className="font-TESLA text-white"> ACEIT.FR </span>
          <div className="montserrat-normal">
            <span onClick={()=>setvisible(true)} className="md:hidden text-white"> <GiHamburgerMenu /> </span>
              <div className="hidden md:flex gap-5 text-white">
              {navbar.map((item) => {
                return (
                  <Link
                    href={item.link}
                    className="hover:text-white/75 transition-colors duration-150"
                    key={item.link}
                  >
                    {item.name}
                  </Link>
                );
              })}
              </div>
          </div>
          <div className="md:flex gap-3 items-center hidden">
            <Link href={"/login"} className="text-white">Login</Link>
            <Link href={"/register"} className="bg-white text-black rounded-full px-3 py-2">Register</Link>
          </div>
      </div>

      {/* HERO */}
      <div className="w-full h-auto py-5 absolute bottom-50 lg:bottom-3 flex flex-col justify-center items-center">
              <span className="font-TESLA text-white text-6xl md:text-8xl lg:text-9xl">
                ACEIT.FR
              </span>
              <span className="montserrat-normal text-white tracking-[0.5rem] lg:text-3xl lg:tracking-[0.9rem]">
                Ace It For Real
              </span>
              <span className="mt-5 bg-white px-5 rounded-full hover:px-7 duration-200 cursor-pointer ease-in-out py-2 flex justify-center items-center gap-3 group  hover:font-bold hover:drop-shadow-lg  hover:drop-shadow-white">
                Ace your interviews <span className="group-hover:rotate-45 duration-300 ease-in-out"><FaLocationArrow /></span>
              </span>
      </div>

    </section>

    <section
      id="about"
      className="scroll-mt-6 bg-slate-950/70 text-white py-20 sm:py-28"
    >
      <div className="mx-auto flex w-[90%] max-w-3xl flex-col items-start">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-indigo-300">
          About ACEIT.FR
        </p>
        <h2 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
          Practice with purpose. Interview with confidence.
        </h2>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
          ACEIT.FR helps you prepare for interviews through realistic,
          voice-based practice. Choose a domain and interview type, work
          through tailored questions, and review your performance afterward.
        </p>
        <p className="mt-4 max-w-2xl leading-7 text-slate-400">
          Each practice session gives you a place to build confidence, learn
          from your responses, and keep track of your interview preparation
          over time.
        </p>
        <Link
          href="/register"
          className="mt-8 rounded-full bg-white px-6 py-3 font-medium text-slate-950 hover:bg-slate-200 transition-colors duration-150"
        >
          Start practicing
        </Link>
      </div>
    </section>

    <section
      id="features"
      className="scroll-mt-6 bg-slate-900/70 text-white py-20 sm:py-28"
    >
      <div className="mx-auto w-[90%] max-w-5xl">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-indigo-300">
          Features
        </p>
        <h2 className="mt-4 max-w-2xl text-4xl font-semibold tracking-tight sm:text-5xl">
          Everything you need to practice your next interview.
        </h2>
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {[
            {
              title: "Role-focused questions",
              description:
                "Create practice interviews around your chosen domain, interview type, and experience level.",
            },
            {
              title: "Voice-based practice",
              description:
                "Answer questions aloud in a conversational mock interview and review the transcript afterward.",
            },
            {
              title: "Personalized feedback",
              description:
                "Get a written review of your answers, strengths, and areas to improve, then revisit saved sessions.",
            },
          ].map((feature) => (
            <article
              key={feature.title}
              className="rounded-2xl border border-white/10 bg-white/[0.04] p-6"
            >
              <h3 className="text-lg font-semibold">{feature.title}</h3>
              <p className="mt-3 leading-7 text-slate-300">
                {feature.description}
              </p>
            </article>
          ))}
        </div>
        <Link
          href="/register"
          className="mt-8 inline-flex rounded-full bg-white px-6 py-3 font-medium text-slate-950 hover:bg-slate-200 transition-colors duration-150"
        >
          Create an account
        </Link>
      </div>
    </section>
    </div>
    </main>
    </>
  );
}
