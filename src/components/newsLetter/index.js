import React from "react";
import { GrMail } from "react-icons/gr";
import { CiMail } from "react-icons/ci";

const NewsLetter = () => {
  const bg = "./bg-shape.png";
  return (
    // <div
    //   // style={{
    //   //   backgroundImage: `url("${bg}")`,
    //   // }}
    //   className="btn-4 w-[90%] md:w-[80%] bg-[#853047]/90 z-10  h-60 sm:h-52 mx-auto rounded-3xl  px-10 md:px-20  relative top-24"
    // >
    //   <div className="flex h-full justify-center  gap-3  sm:justify-between items-center ">
    //     <div>
    //       <p className="text-white  text-2xl">Stay up-to-date with our </p>
    //       <p className="text-white font-medium text-2xl">
    //         <span className="font-bold text-4xl capitalize">newsletter</span>
    //       </p>
    //     </div>
    //     <div className="relative flex h-16 w-[250px]  sm:w-[500px]">
    //       <input
    //         type="email"
    //         className="w-full h-full px-4 py-4 rounded-lg focus:outline-none"
    //         placeholder="Email Address"
    //       />
    //       <div className="absolute right-2 top-3 sm:top-1.5 px-2 sm:px-6 py-1 sm:py-3 space-x-2 rounded-lg   flex justify-center items-center bg-[#F00402] text-xl text-white">
    //         <CiMail />
    //         <span>Subscribe</span>
    //       </div>
    //     </div>
    //   </div>
    // </div>
    <div className="relative w-full ">
      <div className="btn-4 w-[90%] md:w-[80%] bg-[#853047]/90 z-10 h-60 sm:h-52 mx-auto rounded-3xl px-6 md:px-12 py-8 md:py-16 absolute top-24">
        <div className="flex h-full justify-center gap-3 sm:justify-between items-center flex-col sm:flex-row text-center sm:text-left">
          <div>
            <p className="text-white text-xl sm:text-2xl">
              Stay up-to-date with our
            </p>
            <p className="text-white font-medium text-xl sm:text-2xl">
              <span className="font-bold text-2xl sm:text-4xl capitalize">
                Newsletter
              </span>
            </p>
          </div>
          <div className=" flex h-16 w-[250px]  sm:w-[500px]">
            <div className="relative flex mx-auto  h-16 w-[90%] sm:w-[500px]">
              <input
                type="email"
                className="w-full h-full px-4 py-4 rounded-lg focus:outline-none"
                placeholder="Enter Email Address"
              />
              <div className="absolute right-2 top-3 sm:top-1.5 px-2 sm:px-6 py-1 sm:py-3 space-x-2 rounded-lg flex justify-center items-center bg-[#F00402] text-lg sm:text-xl text-white">
                <CiMail />
                <span>Subscribe</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewsLetter;
