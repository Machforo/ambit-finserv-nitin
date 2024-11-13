import React, { useEffect, useState } from "react";
import { IoMdArrowDropright } from "react-icons/io";
import { RiArrowDropDownLine } from "react-icons/ri";

export default function MobileDropdown({ data, activeId }) {
  const [isOpen, setIsOpen] = useState(false);
  const activeIndex = data.findIndex((item) => item.id === activeId);
  const widthOfLine = ((activeIndex + 1) / data.length) * 100;

  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };

  const clickHandler = (id) => {
    console.log(id);

    const Section = document.getElementById(id);
    if (Section) {
      const headerOffset = 150;
      const elementPosition = Section.getBoundingClientRect().top;
      const offsetPosition =
        elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }

    setIsOpen(false);
  };

  return (
    <div className="fixed z-50 top-40 left-0 bg-white md:hidden w-full  p-2">
      <div className="relative">
        <button
          onClick={toggleDropdown}
          className="text-lg font-bold w-full  text-left flex items-center justify-between focus:outline-none"
        >
          Table of Contents
          <RiArrowDropDownLine
            className={` transition-transform ${
              isOpen ? "rotate-180" : "rotate-0"
            }`}
            size={24}
          />
        </button>
        <div
          className={`absolute bottom-1  h-0.5 bg-[#F30402]`}
          style={{ width: `${widthOfLine}%` }}
        ></div>
      </div>

      {isOpen && (
        <div className="absolute  left-0 right-0 bg-white list-none text-gray-700 border-t-2 border-gray-500 mt-2 pt-2 shadow-lg">
          <ul className="m-4 border-l p-2 ">
            {data.map((item, index) => (
              <li key={index} className="mb-2 relative ml-4">
                {activeId === item.id && (
                  <div className="absolute -left-9  p-0.5  bg-white">
                    <IoMdArrowDropright fill="#F30402" className="h-5 w-5" />
                  </div>
                )}
                <div
                  onClick={() => clickHandler(item.id)}
                  className={`cursor-pointer hover:underline ${
                    activeId === item.id
                      ? "text-[#000] font-semibold"
                      : " text-[#444]"
                  }`}
                >
                  {item.title}
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
