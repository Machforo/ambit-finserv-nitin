"use client";
import React, { useEffect, useState } from "react";
import banner from "@/src/assets/images/benefitss.png";
import BackToTop from "@/src/components/BackToTop";
import HeroSection from "@/src/components/heroSection";
import NewsLetter from "@/src/components/newsLetter";
import apiUrls from "@/src/apis/urls";
import {
  MdOutlineHealthAndSafety,
  MdOutlineKeyboardArrowLeft,
  MdTwoWheeler,
} from "react-icons/md";
import { LiaGiftsSolid } from "react-icons/lia";
import { useRouter } from "next/navigation";
import useGetQuery from "@/src/hooks/getQuery.hook";
import Image from "next/image";

export default function Benefits() {
  const { getQuery, loading } = useGetQuery();
  const [perksData, setPerksData] = useState([]);
  const data = [
    {
      icon: <MdTwoWheeler className="h-8 w-8" />,
      heading: "Two Wheeler loan",
      description:
        "Provides loans specifically tailored for purchasing two-wheeler vehicles.",
    },
    {
      icon: <LiaGiftsSolid className="h-8 w-8" />,
      heading: "Kids Day Care Facility",
      description:
        "Provides childcare services or facilities for employees' children, allowing working parents to balance work and family responsibilities.",
    },
    {
      icon: <MdOutlineHealthAndSafety className="h-8 w-8" />,
      heading: "Health insurance (employee and parents)",
      description:
        "Offers comprehensive health insurance coverage for both employees and their parents, ensuring financial protection against medical expenses.",
    },
  ];

  const sliderImages = [
    {
      image: banner,
      heading1: "Discover Our Competitive Rewards",
      heading2: "",
    },
  ];
  const router = useRouter();

  const fetchPerks = async () => {
    await getQuery({
      url: apiUrls?.perks?.getPerks,
      onSuccess: (result) => {
        setPerksData(result?.data);
      },
      onFail: (err) => {
        console.log(err);
      },
    });
  };

  useEffect(() => {
    fetchPerks();
  }, []);

  return (
    <div
      style={{
        backgroundColor: "#fff4dc",
      }}
    >
      {/* */}
      <BackToTop />
      <HeroSection visible={false} sliderImages={sliderImages} nbfc={false}/>
      <div className="relative max-w-7xl mx-auto my-10">
        <div
          onClick={() => router.push("/career")}
          className="hover:scale-110 absolute  cursor-pointer  top-4  flex items-center border pr-2 bg-[#F30402] rounded-lg"
        >
          <div>
            <MdOutlineKeyboardArrowLeft className="h-6 w-6" fill="white" />
          </div>
          <div className="text-lg -ml-1 text-white">Back</div>
        </div>
        <div className="text-5xl text-center font-medium mb-10">Benefits</div>
        <div className="max-w-7xl mx-auto grid gap-10 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {perksData.map((item, index) => (
            <div
              key={index}
              className="bg-[#f1f1f1] rounded-lg shadow-md p-6 mb-6 mr-2 ml-2"
            >
              <div className="flex items-start justify-start mb-6 gap-4">
                <div className="">
                  <Image width={50} height={50} src={item?.icon} style={{ width: "50px" }} />
                </div>
                <h2 className="text-xl font-semibold mb-2">{item?.name}</h2>
              </div>
              <div className="text-start">
                <p className="text-gray-700">{item?.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <NewsLetter />
    </div>
  );
}
