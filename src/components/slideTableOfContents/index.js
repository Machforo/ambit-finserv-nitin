import React from "react";
import { IoMdArrowDropright } from "react-icons/io";

export default function TableOfContent({ data, activeId }) {
  const clickHandler = (id) => {
    const Section = document.getElementById(id);
    if (Section) {
      var headerOffset = 150;
      var elementPosition = Section.getBoundingClientRect().top;
      var offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="bg-white hidden md:inline-block w-60 fixed left-10">
      <h2 className="text-xl font-bold mb-1 -ml-[6px]">Table of Contents</h2>

      <ul className="list-none text-gray-700 border-l border-[#d4d4d4] pl-4">
        {data.map((item, index) => (
          <li key={index} className="mb-2 relative">
            {activeId === item.id && (
              <div className="absolute -left-[27px]  p-0.5  bg-white">
                <IoMdArrowDropright fill="#F30402" className="h-5 w-5" />
              </div>
            )}
            <div
              onClick={() => clickHandler(item.id)}
              className={`text-[13px]  cursor-pointer hover:underline ${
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
  );
}
