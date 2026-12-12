"use client"
import Vapi from '@vapi-ai/web';
import { usePathname, useSearchParams } from 'next/navigation';



function page() {
  
  const pathname = usePathname();  
  const searchParams = useSearchParams();

  const vapi = new Vapi('your-public-key');  

  const interviewData = searchParams.get("data");
  const decoded = interviewData?decodeURIComponent(interviewData):null;
  const final = JSON.parse(decoded);

 
  return (
    <>
      
    </>
  )
}

export default page
