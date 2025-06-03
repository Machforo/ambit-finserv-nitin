"use client";
import React, { useEffect, useState } from "react";

const SelectionInput = ({
  value = "",
  label = "",
  errors = "",
  placeholder = "",
  inputProps = {},
  onChange = () => {},
  options = [],
  required = false,
  name = "",
}) => {
  const [inputValue, setInputValue] = useState(value);

  useEffect(() => {
    setInputValue(value);
  }, [value]);

  const handleChange = (e) => {
    onChange(e);
    setInputValue(e.target.value);
  };

  return (
    <div className="w-full ">
      {/* {label && (
        <label className="text-[12px] font-normal">
          {label} {required && <span style={{ color: "red" }}>*</span>}
        </label>
      )} */}
      <select
        name={name}
        value={inputValue}
        className="w-full h-[43px] bg-white border border-gray-300  px-6 md:py-1 py-[6px] text-xl md:text-base outline-none focus:border-[#2c3e50] rounded mt-1 "
        {...inputProps}
        onChange={handleChange}
        placeholder={placeholder}
        autoComplete="off"
        required={required}
      >
        <option value="" disabled>
          {placeholder}
        </option>
        {options.map((option, index) => (
          <option key={index} value={option.value} className="bg-white">
            {option.label}
          </option>
        ))}
      </select>
      <p className="text-xs font-medium text-red-500 mt-1">{errors}</p>
    </div>
  );
};

export default SelectionInput;
