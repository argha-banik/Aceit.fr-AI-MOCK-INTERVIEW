"use client"
import { interviewDomains, interviewTypes } from '@/data/interview'
import React, { useState } from 'react'
import { IoMdArrowDropdown } from "react-icons/io";


const page = () => {


  const [domain , setDomain] = useState('');
  const [domainVisible , setDomainVisible ] = useState(false);

  const [interview , setInterview] = useState('');
  const [interviewVisible , setInterviewVisible] = useState(false);

  return (
   <>
    <div className='flex flex-col justify-between items-center gap-10 mt-6 '>
      <h1 className='text-3xl font-bold '>Interview Schedule</h1>
      <button className='bg-linear-to-r from-yellow-500 via-red-800 to-purple-500 px-10 py-2 rounded-4xl text-white '>Add New Interview</button>
    </div>

    {/* starting form  */}

    <div className='h-auto w-full flex flex-col pl-6 gap-2 mt-10'>
      <input placeholder='Enter Your Name' type='text' />
      <input placeholder='Enter Your Experince (if any)' type='text' />
      <span className=' select-none flex items-center gap-2' onClick={()=>setDomainVisible(!domainVisible)}>{domain?domain:'Select your domain'}<IoMdArrowDropdown className={`${domainVisible?'rotate-180':'rotate-0'} duration-500 ease-in-out text-2xl`} /> </span>
      <div className={`w-full ${domainVisible?'block':'hidden'} max-h-40 bg-gray-200 flex flex-col  overflow-y-scroll scrollbar-hide`}>
        {interviewDomains.map((item , idx) => {
          return <span key={idx} onClick={()=>{setDomain(item);setDomainVisible(false)}} className='select-none'>{item}</span>
        })}
      </div>
      <span className=' select-none flex items-center gap-2' onClick={()=>setInterviewVisible(!interviewVisible)}>{interview?interview:'Interview Type'}<IoMdArrowDropdown className={`${interviewVisible?'rotate-180':'rotate-0'} duration-500 ease-in-out text-2xl`} /> </span>
      <div className={`w-full ${interviewVisible?'block':'hidden'} max-h-40 bg-gray-200 flex flex-col  overflow-y-scroll scrollbar-hide`}>
        {interviewTypes.map((item , idx) => {
          return <span key={idx} onClick={()=>{setInterview(item);setInterviewVisible(false)}} className='select-none'>{item}</span>
        })}
      </div>
    </div>

   </>
  )
}

export default page
