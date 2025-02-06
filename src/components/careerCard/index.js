"use client";
import { useState, useRef, useEffect } from "react";
import CareerForm from "../CareerForm/CareerForm";
import Link from "next/link";

export default function CareerCard({ data }) {
  const [isExpanded, setIsExpanded] = useState(false); // Controls "Read More"
  const [isOverflowing, setIsOverflowing] = useState(false);
  const [isCareerFormOpen, setIsCareerFormOpen] = useState(false); // Controls CareerForm modal
  const locationRef = useRef(null);

  useEffect(() => {
    if (locationRef.current) {
      setIsOverflowing(locationRef.current.scrollHeight > locationRef.current.clientHeight);
    }
  }, [data?.location]);

  const toggleExpand = (e) => {
    e.stopPropagation(); // Prevents triggering any parent event
    setIsExpanded(!isExpanded);
  };

  const toggleCareerForm = (e) => {
    e.stopPropagation(); // Prevents interfering with other clicks
    setIsCareerFormOpen(!isCareerFormOpen);
  };

  return (
    <div
      className={`bg-white flex flex-col justify-between transition-all duration-300 ${
        isExpanded ? "h-auto" : "h-[430px]"
      }`}
    >
      <div className="relative h-fit w-full py-6 flex flex-col flex-grow">
        <div className="absolute top-0 w-full h-1.5 bg-gradient-to-r to-[#f68c28] from-[#722e3e]"></div>
        <div className="flex items-center pl-6">
          <div className="uppercase text-sm font-medium relative">
            <span
              ref={locationRef}
              className="block transition-all duration-300 overflow-hidden"
              style={{
                display: "-webkit-box",
                WebkitBoxOrient: "vertical",
                WebkitLineClamp: isExpanded ? "unset" : 2,
                overflow: "hidden",
              }}
            >
              {data?.location} | {data?.state}
            </span>
            {isOverflowing && !isExpanded && (
              <button
                className="text-blue-600 text-sm underline cursor-pointer ml-2"
                onClick={toggleExpand}
              >
                Read More
              </button>
            )}
          </div>
        </div>
        <div className="pl-10 mt-6 flex-grow">
          <div className="text-3xl font-semibold -ml-4">{data?.position}</div>
          <div className="font-semibold text-sm mt-4 -ml-4">
            Product: <span className="font-normal">{data?.product}</span>
          </div>
          <div className="mt-3 font-semibold -ml-4">
            Department: <span className="font-normal">{data?.department}</span>
          </div>
          <div className="mt-3 font-semibold -ml-4">
            Education: <span className="font-normal">{data?.education}</span>
          </div>
          <div className="mt-3 font-semibold -ml-4">
            Experience Required:{" "}
            <span className="font-normal">{data?.experience_required}</span>
          </div>
        </div>
        {/* Now CareerForm has its own toggle function */}
        <CareerForm isOpen={isCareerFormOpen} onClose={toggleCareerForm} />
      </div>
      <div className="p-6">
        <button
          className="text-base rounded-md text-white bg-[#f30402] px-4 py-1 font-medium"
          onClick={toggleCareerForm} // Open form when clicking "Apply Now"
        >
          Apply Now
        </button>
      </div>
    </div>
  );
}