"use client";
import { useState } from "react";
import { CiStar } from "react-icons/ci";
import CareerForm from "../CareerForm/CareerForm";
import Link from "next/link";
export default function CareerListCard({ data }) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isCareerFormOpen, setIsCareerFormOpen] = useState(false);

  const toggleCareerForm = () => {
    setIsCareerFormOpen(!isCareerFormOpen);
  };
  return (
    <Link href={`/career/Description?id=${data?._id}`}>
      <div className="border relative w-full py-6 mb-4 bg-white">
        <div className="absolute top-0 w-full h-1.5 bg-gradient-to-r to-[#f68c28] from-[#722e3e]"></div>
        <div className="px-4">
          <div className="flex justify-between">
            <div className="uppercase text-sm font-medium">
              <span className="mr-2">{data?.location}</span> |
              <span className="ml-2">{data?.state}</span>
            </div>
            {/* <div className="flex items-center mt-2">
              <span className="mr-2">
                <CiStar className="h-5 w-5" />
              </span>
              <span className="text-sm">Save</span>
            </div> */}
          </div>
          <div className="mt-2">
            <div className="text-3xl font-semibold">{data?.position}</div>
            <div className="mt-2 font-semibold">
              Product:
              <span className="font-normal"> {data?.product}</span>
            </div>
            <div className="mt-2 font-semibold">
              Department:
              <span className="font-normal"> {data?.department}</span>
            </div>
            <div className="mt-2 font-semibold">
              Education:
              <span className="font-normal"> {data?.education}</span>
            </div>
            <div className="mt-2 font-semibold">
              Experience Required:
              <span className="font-normal"> {data?.experience_required}</span>
            </div>

            <div className="flex justify-between items-center">
              <button
                // onClick={toggleCareerForm}
                className="mt-2 text-base rounded-md  text-white   bg-[#f30402] px-4 py-1 font-medium"
              >
                Apply Now
              </button>

              {/* <p className=" text-sm italic text-gray-400 text-right">
                Posted within last 24 hours
              </p> */}
            </div>
          </div>
        </div>
        <CareerForm isOpen={isCareerFormOpen} onClose={toggleCareerForm} />
      </div>
    </Link>
  );
}
