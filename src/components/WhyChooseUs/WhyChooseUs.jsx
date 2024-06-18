import React from "react";
import { TbBulb } from "react-icons/tb";
import { LuListTodo } from "react-icons/lu";
import { FaRegClock } from "react-icons/fa6";
import { FaUserAlt } from "react-icons/fa";
const WhyChooseUs = () => {
  return (
    <div className="bg-[#722e3e] pt-5  ">
      {/* <div className=" border-2 border-white "></div> */}
      <div className="py-8 px-4 md:px-16  w-[100%] overflow-hidden flex flex-col items-center">
        <div className="mb-4">
          <h2 className="text-white text-[2.5rem] mb-2 font-medium">
            Why Choose Us?
          </h2>
        </div>
        <div className="flex justify-between w-full   ">
          <div className="flex items-center">
            <TbBulb className="text-white text-5xl" />
            <p className="text-white md:text-lg ml-2">
              Unique Credit Evaluation Method
            </p>
          </div>
          <div className="flex items-center">
            <LuListTodo className="text-white text-5xl" />
            <p className="text-white md:text-lg ml-2">Minimum Documentation</p>
          </div>
          <div className="flex items-center">
            <FaRegClock className="text-white text-5xl" />
            <p className="text-white md:text-lg ml-2">Quick Loan Processing</p>
          </div>
          <div className="flex items-center">
            <FaUserAlt className="text-white text-5xl" />
            <p className="text-white md:text-lg ml-2">
              Dedicated Relationship Manager
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WhyChooseUs;
