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
    <div className="h-[100vh] w-full relative overflow-hidden flex flex-col justify-start items-center">
      <img src="/assets/AI_mockinterview_bg.png" className="h-full w-full object-cover " />

      {/* NAVBAR */}

      <div className={`w-full h-screen backdrop-blur-3xl bg-white/[1%]  z-30 fixed  top-0 ${menuvisible ? "translate-y-0":"-translate-y-full"} duration-500 ease-in-out`}>
        <span onClick={()=>setvisible(false)} className=" absolute top-5 right-7 text-4xl text-white "><RxCross1 /></span>
         <div className="text-white w-full montserrat-normal flex flex-col gap-2 text-4xl justify-center items-center mt-60">
              {navbar.map((item,idx) => {
            return <span className="" key={idx}>{item.name}</span>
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
              {navbar.map((item,idx) => {
            return <span className="" key={idx}>{item.name}</span>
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

    </div>
    </>
  );
}
