"use client"
import axios from "axios";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import { IoReturnDownBack } from "react-icons/io5";
import { toast } from "sonner";




const page = () => {

  const [email , setEmail ] = useState('');
  const [password , setPassword ] = useState('');
  
  const [submitting , setSubmitting ] = useState(false);
  const router = useRouter();

  const submit = async()=> {
    if (submitting) return;
    if(!email.trim() || !password.trim() ){
      toast.error("All fields are required!!");
      return; 
    }

      const id = toast.loading("processing..");
      setSubmitting(true);

      try {
        const res = await axios.post(
          "/api/auth",
          {
            email,
            password,
            type: "login",
          },
          { withCredentials: true },
        );

        if(res.status === 200){
          toast.success('Login Succesfull :)');
          setTimeout(() => {
            router.push('/dashboard')
          },2000);
        }

      } catch (error) {

         const message = error?.response?.data?.message || "something went wrong ";
         toast.error(message);
         console.error(error);
      }  finally {
         setSubmitting(false);
         toast.dismiss(id);
      }

  }


  return (
    <div className="h-[100vh] w-full relative overflow-hidden flex flex-col justify-start items-center">

      <Link href={"/"} className="absolute top-5 left-5 text-white text-3xl"><IoReturnDownBack /></Link>

      <img
        src="/assets/AI_mockinterview_bg.png"
        className="h-full w-full object-cover "
      />

      <div className="w-auto h-auto pb-5 px-5 gap-5 rounded-3xl backdrop-blur-3xl bg-white/[10%] absolute top-1/2 -translate-y-1/2 left-1/2 -translate-x-1/2 flex flex-col  text-white">
        <div className="py-5 text-3xl ">
          <p className="w-full text-center">Login</p>
        </div>
        <input

           onChange={(e) => setEmail(e.target.value)}
          className="border-1 border-white rounded-2xl text-start px-10 py-2 "
          type="email"
          id="email"
          placeholder="Enter your email"
        />
        <input

           onChange={(e) => setPassword(e.target.value)}
          className="border-1 border-white rounded-2xl text-start px-10 py-2 "
          type="password"
          id="password"
          placeholder="Enter your password"
        />
        <Link href={"/login"} className="text-sm w-full text-end pr-3">
          Forget Password ?
        </Link>
        <span onClick={submit} className="text-center bg-white text-black py-2 rounded-2xl">
          Login
        </span>
      </div>
    </div>
  );
};

export default page;
