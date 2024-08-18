"use client";
import React, { useState, useEffect, Suspense } from "react";
import CareerForm from "@/src/components/CareerForm/CareerForm";
import {
  MdOutlineHealthAndSafety,
  MdOutlineKeyboardArrowLeft,
  MdTwoWheeler,
} from "react-icons/md";
import { LiaGiftsSolid } from "react-icons/lia";
import NewsLetter from "@/src/components/newsLetter";
import usePostQuery from "@/src/hooks/postQuery.hook";
import useSuspenseSearchParams from "../../../../hooks/searchparams.hook"; // Adjust the path as necessary
import apiUrls from "@/src/apis/urls";
import withSearchParamsSuspense from "../../../../hocs/withSearchParamsSuspense"; // Adjust the path as necessary
import { useRouter } from "next/navigation";
import Link from "next/link";

const Page = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isCareerFormOpen, setIsCareerFormOpen] = useState(false);
  const [careerDetails, setCareerDetails] = useState();
  const { postQuery, loading } = usePostQuery();
  const id = useSuspenseSearchParams("id");

  useEffect(() => {
    if (!id) return;
    postQuery({
      url: apiUrls?.careers?.getCareerDetails,
      postData: {
        id: id,
      },
      onSuccess: (data) => {
        setCareerDetails(data?.data);
      },
    });
  }, [id]);

  const toggleCareerForm = () => {
    setIsCareerFormOpen(!isCareerFormOpen);
  };
  const data = [
    {
      icon: <MdTwoWheeler className="h-6 w-10" />,
      heading: "Two Wheeler loan",
    },
    {
      icon: <LiaGiftsSolid className="h-6 w-10" />,
      heading: "Kids Day Care Facility",
    },
    {
      icon: <MdOutlineHealthAndSafety className="h-6 w-10" />,
      heading: "Health insurance (employee and parents)",
    },
  ];
  const bg2 = "/OfferingsBg.jpeg";
  const router = useRouter();
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <div
        className=""
        style={{
          backgroundImage: `url("${bg2}")`,
          backgroundRepeat: "no-repeat",
          backgroundPosition: "cover",
          backgroundSize: "cover",
        }}
      >
        <div className=" flex justify-center">
          <Link
            href="/career"
            className="hover:scale-110 fixed  cursor-pointer  top-36 left-8 flex items-center border pr-2 bg-[#F30402] rounded-lg"
          >
            <div>
              <MdOutlineKeyboardArrowLeft className="h-6 w-6" fill="white" />
            </div>
            <div className="text-lg -ml-1 text-white">Back</div>
          </Link>
          <div className="max-w-6xl flex flex-col sm:flex-row justify-center  sm:gap-10 relative">
            <div className="  px-4 py-8 mt-28 ">
              <div className="bg-white shadow-lg mb-10 rounded-lg p-6 sm:w-[700px] w-[350px]">
                <h1 className="text-3xl font-bold mb-4">
                  {careerDetails?.position}
                </h1>
                <h2 className="text-xl font-normal mb-2">
                  Product: {careerDetails?.product}
                </h2>
                <h2 className="text-xl font-normal mb-2">
                  Department: {careerDetails?.department}
                </h2>
                <h2 className="text-xl font-normal mb-2">
                  Education: {careerDetails?.education}
                </h2>
                <h2 className="text-xl font-normal mb-2">
                  Experience Required: {careerDetails?.experience_required}
                </h2>

                {/* <h3 className="text-sm mb-4">Posted within last 24 hours</h3> */}
                <a 
                  href={`/career/form?type=resume&department=${careerDetails?.department}&product=${careerDetails?.product}&branch=${careerDetails?.location}&position=${careerDetails?.position}`}
                  className="bg-[#f30402] hover:bg-[#f32902] text-white font-bold py-1 px-2 rounded"
                >
                  Apply Now
                </a>
              </div>
              <div className="mb-8 bg-white rounded-lg p-6 sm:w-[700px] w-[350px]">
                <h2 className="text-xl font-semibold mb-2">Job Description:</h2>
                {careerDetails?.jd?.split(" | ")?.map((item, index) => {
                  return (
                    <ul key={index} className="list-disc pl-4">
                      <li>{item}</li>
                    </ul>
                  );
                })}
                <div className="mt-8 mb-4">
                  <h2 className="text-lg font-medium">Skill Set Required:</h2>
                  {careerDetails?.skill_set_required
                    ?.split(" | ")
                    ?.map((item, index) => {
                      return (
                        <ul key={index} className="list-disc pl-4">
                          <li>{item}</li>
                        </ul>
                      );
                    })}
                </div>
                <a aria-label="carerr-details"
                  href={`/career/form?type=resume&department=${careerDetails?.department}&product=${careerDetails?.product}&branch=${careerDetails?.location}&position=${careerDetails?.position}`}
                  className="bg-[#f30402] hover:bg-[#f32902] text-white font-bold mt-4 py-1 px-2 rounded"
                >
                  Apply Now
                </a>
              </div>
            </div>

            <div className="sm:w-[25%] sm:mt-36 sm:sticky sm:h-max flex justify-center  ">
              <div className="bg-white p-4 rounded-md w-fit ">
                <h2 className="text-lg font-semibold mb-4">Benefits</h2>
                <div className="">
                  {data.map((item, index) => (
                    <div
                      key={index}
                      className="flex items-start justify-center   mb-4"
                    >
                      <div className="mr-2 w-[20%]">{item.icon}</div>
                      <div className="w-[80%]">
                        <h3 className="text-base font-medium">
                          {item.heading}
                        </h3>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
          <CareerForm isOpen={isCareerFormOpen} onClose={toggleCareerForm} />
        </div>
        <NewsLetter />
      </div>
    </Suspense>
  );
};

export default withSearchParamsSuspense(Page); // Wrap Page component with withSearchParamsSuspense HOC
