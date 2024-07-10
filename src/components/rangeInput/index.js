"use client";
import React, { useEffect, useState } from "react";
import "./rangeinput.css";

const RangeInput = ({
  minTitle = "1 Year",
  maxTitle = "1 Year",
  min = 0,
  max = 100,
  value = 0,
  step = 1,
  name = "",
  error = () => {},
  onChange = () => {},
}) => {
  const [rangeValue, setRangeValue] = useState(value);
  useEffect(() => {
    setRangeValue(value);
  }, [value]);
  const handleChange = (e) => {
    if (name.length > 0) {
      console.log("erased");
      error(name);
    }
    setRangeValue(e.target.value);
    onChange(e.target.value);
  };

  return (
    <div className="">
      <input
        onChange={(e) => handleChange(e)}
        type="range"
        min={min}
        max={max}
        value={rangeValue}
        step={step}
        className="appearance-none  "
      />
      <div className="flex justify-between px-2">
        <p className="text-[#bbbbbb] font-normal text-base">{minTitle}</p>
        <p className="text-[#bbbbbb] font-normal text-base">{maxTitle}</p>
      </div>
    </div>
  );
};

export default RangeInput;
