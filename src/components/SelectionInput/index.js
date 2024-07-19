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
    <div className="w-full mb-2 mt-4">
      {label && (
        <label className="text-[12px] font-normal">
          {label} {required && <span style={{ color: "red" }}>*</span>}
        </label>
      )}
      <select
        name={name}
        value={inputValue}
        className="w-full border border-gray-300 shadow-md px-5 py-1 outline-none focus:border-[#2c3e50] rounded mt-1"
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
          <option key={index} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      <p className="text-xs font-medium text-red-500 mt-1">{errors}</p>
    </div>
  );
};

export default SelectionInput;
