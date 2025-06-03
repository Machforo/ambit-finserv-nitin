"use client";
import React, { useEffect, useRef, useState } from "react";
import { Input } from "@chakra-ui/react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import "./datePickerCss.css";
import checkImage from "@/src/assets/images/check.png";
import Image from "next/image";

const SimpleInput = ({
  value = "",
  errors = "",
  placeholder = "",
  inputProps = {},
  onChange = () => {},
  type = "text",
  required = false,
  name = "",
  onInput = () => {},
  placeholderStyle,
  tick,
}) => {
  const [inputValue, setInputValue] = useState(value);
  const [isFocused, setIsFocused] = useState(false);
  const [isIphone, setIsIphone] = useState(false);
  const [visible, setVisible] = useState(true);
  const dateRef = useRef(null);

  const onclick = () => {
    if (dateRef.current) {
      dateRef.current.setFocus(); // This will open the date picker
    }
  };

  useEffect(() => {
    const userAgent = navigator.userAgent.toLowerCase();
    if (/iphone|ipod/.test(userAgent)) {
      setIsIphone(true);
    }
    setInputValue(value);
  }, [value]);

  useEffect(() => {
    if (!inputValue || inputValue.length === 0) {
      setVisible(true);
    } else {
      setVisible(false);
    }
  }, [inputValue]);

  const handleChange = (e) => {
    setInputValue(e.target.value);
    onChange(e);
  };

  const handleDateChange = (date) => {
    onChange({ target: { value: date } });
    setInputValue(date);
  };

  return (
    <div className="!w-full relative">
      {type === "date" ? (
        isIphone ? (
          // <DatePicker
          //   selected={inputValue ? new Date(inputValue) : null}
          //   onChange={handleDateChange}
          //   placeholderText="Date of Birth"
          //   className="w-[29rem] text-[#000] border border-gray-300 pt-[12px] pb-[12px] focus:border-[#2c3e50] rounded mt-1 text-base cursor-pointer leading-[20px] px-8 box-border"
          //   dateFormat="yyyy/MM/dd"
          //   autoComplete="off"
          //   required={required}
          // />
          <DatePicker
            selected={inputValue ? new Date(inputValue) : null}
            ref={dateRef}
            onChange={handleDateChange}
            placeholderText="Date of Birth"
            wrapperClassName="w-full"
            className="!w-full border border-[#b6b7bc] pt-[12px] pb-[8px] rounded-lg mt-1 py-[10px] px-[25px] leading-[20px] box-border relative cursor-pointer h-[50px] text-black"
            dateFormat="dd/MM/yyyy"
            autoComplete="off"
            required={required}
            showMonthDropdown
            showYearDropdown
            dropdownMode="select"
            maxDate={new Date()}
            yearDropdownItemNumber={100}
            scrollableYearDropdown
          />
        ) : (
          <div className="relative !w-full">
            {/* <div
              className="w-full border border-gray-300 pt-[12px] pb-[8px] rounded-lg mt-1 px-4 h-[50px] relative focus:outline-none focus:ring-1 focus:ring-blue-500 cursor-pointer"
              onClick={onclick}
            ></div> */}

            <DatePicker
              selected={inputValue ? new Date(inputValue) : null}
              ref={dateRef}
              onChange={handleDateChange}
              placeholderText="Date of Birth"
              wrapperClassName="w-full"
              className="!w-full border border-[#b6b7bc] pt-[12px] pb-[8px] rounded-lg mt-1 py-[10px] px-[25px] leading-[20px] box-border relative cursor-pointer h-[50px] text-black"
              dateFormat="dd/MM/yyyy"
              autoComplete="off"
              required={required}
              showMonthDropdown
              showYearDropdown
              dropdownMode="select"
              maxDate={new Date()}
              yearDropdownItemNumber={100}
              scrollableYearDropdown
            />
          </div>
        )
      ) : name === "mobile_number" ? (
        <div className="relative w-full ">
          <div
            className={`absolute z-10 h-[93%] border border-[#b6b7bc] ${
              isFocused && "border-black border-2 "
            } rounded-lg mt-1 flex justify-center items-center px-3`}
          >
            +91
          </div>
          <Input
            name={name}
            value={inputValue}
            className="w-full border border-[#b6b7bc] pt-[12px] pb-[8px] focus:border-[#b6b7bc] rounded-lg mt-1 py-[10px] pl-[3.8rem] leading-[20px] box-border relative cursor-pointer h-[50px]"
            {...inputProps}
            onChange={handleChange}
            type={type}
            autoComplete="off"
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            onKeyDown={(e) => {
              if (e.which === 38 || e.which === 40) {
                e.preventDefault();
              }
            }}
            onInput={onInput}
            onWheel={(e) => e.target.blur()}
            required={required}
          />
        </div>
      ) : name === "OTP" ? (
        <>
          <Input
            name={name}
            value={inputValue}
            className="w-full border border-[#b6b7bc] pt-[12px] pb-[8px]  rounded-lg mt-1 py-[10px] xl:px-[25px] lg:px-[22px] md:px-[19px] px-[14px] leading-[20px] box-border relative cursor-pointer h-[50px]"
            {...inputProps}
            onChange={handleChange}
            type={type}
            autoComplete="off"
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            onKeyDown={(e) => {
              if (e.which === 38 || e.which === 40) {
                e.preventDefault();
              }
            }}
            onInput={onInput}
            onWheel={(e) => e.target.blur()}
            required={required}
          />
          {tick && (
            <span className="absolute top-1/2 transform -translate-y-1/2 right-3 mt-1 inline-block">
              <Image src={checkImage} alt="Check Image" className="w-5 h-5" />
            </span>
          )}
        </>
      ) : (
        <Input
          name={name}
          value={inputValue}
          className="w-full border border-[#b6b7bc] pt-[12px] pb-[8px]  rounded-lg mt-1 py-[10px] xl:px-[25px] lg:px-[22px] md:px-[19px] px-[14px] leading-[20px] box-border relative cursor-pointer h-[50px]"
          {...inputProps}
          onChange={handleChange}
          type={type}
          autoComplete="off"
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          onKeyDown={(e) => {
            if (e.which === 38 || e.which === 40) {
              e.preventDefault();
            }
          }}
          onInput={onInput}
          onWheel={(e) => e.target.blur()}
          required={required}
        />
      )}
      {/* Floating Placeholder */}
      {visible && type !== "date" && (
        <>
          {name === "mobile_number" ? (
            <span
              className={`absolute ${placeholderStyle} left-[4.1rem] transition-all duration-300 text-black pointer-events-none whitespace-nowrap overflow-hidden top-1/2 -translate-y-1/2 mt-1`}
            >
              {placeholder}
            </span>
          ) : (
            <span
              className={`absolute ${placeholderStyle} left-7 transition-all duration-300 text-black pointer-events-none whitespace-nowrap overflow-hidden top-1/2 -translate-y-1/2 mt-1`}
            >
              {placeholder}
            </span>
          )}
        </>
      )}
      <p className="text-xs font-medium text-red-500 mt-1">{errors}</p>
      <style jsx>{`
        /* Specific styles for iPhones to hide cursor */

        @media screen and (max-width: 768px) and (device-width: 375px) {
          /* iPhone 6/7/8 */
          input,
          .react-datepicker__input-container input {
            cursor: none !important; /* Hide cursor on iPhone */
          }
        }
      `}</style>
    </div>
  );
};

export default SimpleInput;
