"use client";
import { useState } from "react";
import { CiStar } from "react-icons/ci";
import CareerForm from "../CareerForm/CareerForm";
import Link from "next/link";
export default function CareerCard({ data }) {
  const [isCareerFormOpen, setIsCareerFormOpen] = useState(false);

  const toggleCareerForm = () => {
    setIsCareerFormOpen(!isCareerFormOpen);
  };

  return (
    <Link className="bg-white" href={`/career/Description?id=${data?._id}`}>
      <div className="border relative h-fit w-full py-6 ">
        <div className="absolute top-0 w-full h-1.5 bg-gradient-to-r to-[#f68c28] from-[#722e3e]"></div>
        <div className="flex items-center pl-6 ">
          <div className="uppercase text-sm font-medium ">
            <span className="pr-2">{data?.location}</span> |
            <span className="pl-2">{data?.state}</span>
          </div>
        </div>
        <div className="pl-10 mt-6">
          <div className="text-3xl font-semibold -ml-4">
            {data?.position}
          </div>
          <div>
            <div className="font-semibold text-sm mt-4 -ml-4">
              Product:
              <span className="font-normal"> {data?.product}</span>
            </div>
          </div>
          <div className="mt-3 font-semibold -ml-4">
            Department:
            <span className="font-normal"> {data?.department}</span>
          </div>
          <div className="mt-3 font-semibold -ml-4">
            Education:
            <span className="font-normal"> {data?.education}</span>
          </div>
          <div className="mt-3 font-semibold -ml-4">
            Experience Required:
            <span className="font-normal"> {data?.experience_required}</span>
          </div>


          {/* <div className="mt-3 text-sm italic text-gray-400 -ml-4">
            Posted within last 24 hours
          </div> */}

          <button
            // onClick={toggleCareerForm}
            className="mt-2 text-base rounded-md  text-white -ml-4 bg-[#f30402] px-4 py-1 font-medium"
          >
            Apply Now
          </button>
        </div>
        <CareerForm isOpen={isCareerFormOpen} onClose={toggleCareerForm} />
      </div>
    </Link>
  );
}
