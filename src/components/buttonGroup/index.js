"use client";
import React, { useState } from "react";

const ButtonGroup = ({ active, setActive }) => {
  return (
    <div className="border-[#e9e9e9] border-2 rounded-lg relative">
      <button
        onClick={() => {
          setActive("year");
        }}
        className={`px-3 py-1 ${
          active === "year" ? "text-white" : "text-[#9e9e9e]"
        } relative z-[1] font-semibold`}
      >
        Yr
      </button>
      <button
        onClick={() => setActive("month")}
        className={`px-3 py-1  ${
          active === "month" ? "text-white" : "text-[#9e9e9e]"
        }  relative z-[1] font-semibold`}
      >
        Mo
      </button>
      <div
        className={` bg-[#e72831] w-1/2 h-full absolute top-0  ${
          active === "year" ? "left-0" : "left-1/2"
        } rounded-lg duration-300 `}
      ></div>
    </div>
  );
};

export default ButtonGroup;
