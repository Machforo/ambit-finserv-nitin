"use client";
import Image from "next/image";
import "./index.css";
import React, { useState } from "react";
import { Fa0, FaChevronRight } from "react-icons/fa6";
import { IoIosClose } from "react-icons/io";
export default function ChatWithUs() {
  const [open, setOpen] = useState(false);
  const chatWithUsImage = "./chatwithus.png";
  return (
    <div className="fixed bottom-2 right-6 cursor-pointer z-50">
      {open ? (
        <div className="flex space-y-2 flex-col justify-center items-center">
          <div className="relative">
            <Image
              width={100}
              height={100}
              className="w-20 h-20 mr-2"
              src={chatWithUsImage}
              alt="Chat with Us"
            />
            <div
              onClick={() => setOpen(false)}
              className="absolute top-0 right-0 h-6 w-6 rounded-full border bg-red-500 hover:scale-110 duration-200 flex items-center justify-center"
            >
              <IoIosClose className="h-10 w-10" />
            </div>
          </div>
          <div className="w-20 z-10  relative overflow-hidden flex justify-center items-center text-lg h-8 font-medium bg-yellow-300 rounded-lg">
            <div className="chat "></div>
            Ask
          </div>
        </div>
      ) : (
        <div
          onClick={() => setOpen(true)}
          className="relative z-10 w-20 overflow-hidden flex justify-center  items-center text-lg h-8 font-medium bg-yellow-300 rounded-lg mx-1"
        >
          <div className="chat overflow-hidden"></div>
          Chat
          <span className="-rotate-90 ml-2  ">
            <FaChevronRight size={15} />
          </span>
        </div>
      )}
    </div>
  );
}
