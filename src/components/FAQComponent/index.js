"use client";
import React, { useState } from "react";
import { IoIosArrowDown } from "react-icons/io";

export default function FAQComponent({ question, answer, idx }) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="space-y-2">
      <div className="flex items-start space-x-4 max-w-6xl">
        <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-gray-100 dark:bg-gray-100 flex justify-center items-center">
          {idx + 1}
        </div>
        <div className="space-y-2 w-full">
          <div className="flex justify-between items-center w-full">
            <div
              onClick={() => setIsOpen((prev) => !prev)}
              className="font-semibold cursor-pointer"
            >
              {question}
            </div>

            <IoIosArrowDown
              onClick={() => setIsOpen((prev) => !prev)}
              className={`font-semibold cursor-pointer ${
                isOpen && "rotate-180"
              }`}
            />
          </div>
          {isOpen && (
            <div className="text-sm text-gray-500 dark:text-gray-400">
              {answer}
            </div>
          )}
        </div>
      </div>
      <div className="border-t border-gray-200 dark:border-gray-800" />
    </div>
  );
}
