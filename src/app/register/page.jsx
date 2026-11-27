"use client"
import axios from 'axios';
import Link from 'next/link'
import { useRouter } from 'next/navigation';
import React, { useState } from 'react'
import { IoReturnDownBack } from "react-icons/io5";
import { toast } from 'sonner';



const page = () => {

  const [userName , setUserName] =useState("");
  const [userEmail , setUserEmail] =useState("");
  const [userPassword , setUserPassword] =useState("");
  const [submitting , setSubmitting] =useState(false);
  const router = useRouter()


  const submit = async () => {
    if(submitting) return;
    if(!userName.trim() || !userEmail.trim() || !userPassword.trim()){
      toast.error("All fields required !!");
      return;
    }
    if(userPassword.length < 7) {
      toast.error("Password must be seven characters long");
      return;
    }

    if (userPassword[0] !== userPassword[0].toUpperCase()){
      toast.error("First character mustbe in uppercase!!");
      return;
    }

    if (!userEmail.includes('@gmail.com') && !userEmail.includes('@outlook.com')){
      toast.error("Enter a valid address!!");
      return;
    }

    setSubmitting(true)
    const id = toast.loading("Registering..")
    try {
      const res = await axios.post("/api/auth",{
        name : userName,
        email : userEmail,
        password : userPassword,
        type : "register",
      });
      
      if(res.status === 201){
        toast.success("User register successfully");
        router.push("/login");
      }

    } catch (error) {
      const message = error?.response?.data?.message || "something went wrong ";
      toast.error(message);
      console.error(error);
    } finally {
      setSubmitting(false);
      toast.dismiss(id);
    }
  }

  return (
  <>  
  <div className='h-[100vh] w-full relative overflow-hidden flex flex-col justify-start items-center'>

      <Link href={"/"} className="absolute top-5 left-5 text-white text-3xl"><IoReturnDownBack /></Link>

       <img src="/assets/AI_mockinterview_bg.png" className="h-full w-full object-cover " />

       <div className="w-auto h-auto pb-5 px-5 gap-5 rounded-3xl backdrop-blur-3xl bg-white/[10%] absolute top-1/2 -translate-y-1/2 left-1/2 -translate-x-1/2 flex flex-col  text-white">
       <div className='py-5 text-3xl '>
        <p className='w-full text-center'>Register</p>
       </div>
         < input onChange={(e)=>setUserName(e.target.value)} className='border-1 border-white rounded-2xl text-start px-10 py-2 ' type='text' id='name' placeholder='Enter your name'/>
         < input onChange={(e)=>setUserEmail(e.target.value)} className='border-1 border-white rounded-2xl text-start px-10 py-2 ' type='email' id='email' placeholder='Enter your email'/>
         < input onChange={(e)=>setUserPassword(e.target.value)} className='border-1 border-white rounded-2xl text-start px-10 py-2 ' type='password' id='password' placeholder='Enter your password'/>
         <Link href={"/login"} className='text-sm w-full text-end pr-3'>Already have an account ?</Link>
        <span onClick={submit} className='text-center bg-white text-black py-2 rounded-2xl'>
          Create Account
        </span>
       </div>

    </div>
    </>
  )
}

export default page
