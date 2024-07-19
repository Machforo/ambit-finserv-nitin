"use client";
import React, { useEffect, useState } from "react";

const SimpleInput = ({
  value = "",
  label = "",
  errors = "",
  placeholder = "",
  inputProps = {},
  onChange = () => {},
  type = "text",
  required = false,
  name = "",
  onInput = () => {},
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
        <label className="text-[12px]  font-normal">
          {label} {required && <span style={{ color: "red" }}>*</span>}
        </label>
      )}
      <input
        name={name}
        value={inputValue}
        className="w-full border  border-gray-300 shadow-md px-5 py-1 outline-none focus:border-[#2c3e50] rounded mt-1"
        {...inputProps}
        onChange={handleChange}
        type={type}
        placeholder={placeholder}
        autoComplete="off"
        onKeyDown={(e) => {
          if (e.which === 38 || e.which === 40) {
            e.preventDefault();
          }
        }}
        onInput={onInput}
        onWheel={(e) => e.target.blur()}
        required={required}
      />
      <p className="text-xs font-medium text-red-500 mt-1">{errors}</p>
    </div>
  );
};

export default SimpleInput;
