"use client";
import React, { useState } from "react";
import { FaAngleLeft, FaAngleRight } from "react-icons/fa";

const YearSelector = ({ data, onYearChange, selectedY = "2024-25" }) => {
  const [selected, setSelected] = useState(selectedY);

  const handleYearClick = (year) => {
    setSelected(year);
    onYearChange(year); // Pass the selected year to the parent component
  };

  return (
    <div className="max-w-6xl mx-auto h-16 mb-2">
      <div className="flex items-center h-full justify-center">
        <FaAngleLeft
          // onClick={() => {
          //   if (selected > 2016 - 17) {
          //     setSelected((prev) => prev - 1);
          //   }
          // }}
          className={`mr-4 h-8 w-8 cursor-pointer `}
        />
        {data.map((year, index) => (
          <div
            key={index}
            onClick={() => handleYearClick(year)} // Use handleYearClick for consistency
            id={year}
            className={`mx-2 sm:text-lg cursor-pointer ${selected === year && "underline underline-offset-1 text-red-700 decoration-black font-bold"
              }`}
          >
            F.Y.{year}
          </div>
        ))}
        <FaAngleRight
          // onClick={() => {
          //   if (selected < 2024 - 25) {
          //     setSelected((prev) => prev + 1);
          //   }
          // }}
          className="ml-4 h-8 w-8 cursor-pointer"
        />
      </div>
    </div>
  );
};

export default YearSelector;
