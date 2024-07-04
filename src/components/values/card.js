import React from "react";
import { PiHandshakeLight } from "react-icons/pi";
const Card = ({ name, information, icon }) => {
  return (
    <>
      <div
        // data-aos="fade-up"
        // data-aos-duration="700"
        className="min-w-[300px] max-w-sm rounded-xl shadow-lg sm:w-1/2 md:w-1/3 lg:w-1/5 relative mt-5 border-[1px] border-[#f30402]"
      >
        <div className="flex justify-center">
          <img
           className="w-[70px] h-[70px] flex justify-center items-center -mt-10"
          src={icon?.src}
          />
          {/* <div className="w-14 h-14 bg-[#f30402] border-[5px] border-white rounded-full flex justify-center items-center -mt-6">
            {Icon({
              color: "white",
              size: 24,
            })}
          </div> */}
        </div>
        {/* Your content goes here */}
        <div className="px-6 py-4">
          <div className="font-bold text-xl mb-2"> {name} </div>
          <p
            className="text-gray-700 text-base"
            style={{ textAlign: "justify" }}
          >
            {information}
          </p>
        </div>
      </div>
    </>
  );
};

export default Card;
