"use client";
import Link from "next/link";
import React, { useEffect, useState } from "react";

export default function ThankYou() {
  const [data, setData] = useState("");
  useEffect(() => {
    const content = localStorage.getItem("thankyou");
    if (content === "form") {
      setData(
        "Thank you for submitting your details! Our representative will reach out shortly from 1409331009. Kindly save this number to recognize the call."
      );
    } else {
      setData("Thank you for submitting your details! Our representative will reach out shortly from 1409331009. Kindly save this number to recognize the call.");
    }
  }, []);
  return (
    // <div className="flex flex-col items-center justify-center min-h-[100dvh] bg-background px-4 py-12 sm:px-6 lg:px-8">
    //   <div className="mx-auto max-w-md text-center">
    //     <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl ">
    //       Thank You!
    //     </h1>
    //     <p className="mt-4 text-muted-foreground">{data}</p>
    //     <div className="mt-6">
    //       <Link
    //         href="/"
    //         className="inline-flex bg-[#F30402] hover:scale-110 transition-all duration-100 text-white items-center rounded-md  px-4 py-2 text-sm font-medium text-primary-foreground shadow-sm  "
    //         prefetch={false}
    //       >
    //         Go to Homepage
    //       </Link>
    //     </div>
    //   </div>
    // </div>
    <div className=" relative pt-48 pb-16 flex items-center justify-center ">
      <div className=" btn-4 text-center bg-[#853047]/90 z-10 px-4 md:px-0 md:w-[868px] py-8 rounded-xl">
        <div className="italic text-lg font-medium text-white">{data}</div>
        <div className="mt-6">
          <Link
            href="/"
            className="inline-flex bg-[#F30402] hover:scale-110 transition-all duration-100 text-white items-center rounded-md  px-4 py-2 text-sm font-medium text-primary-foreground shadow-sm  "
            prefetch={false}
          >
            Go to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
