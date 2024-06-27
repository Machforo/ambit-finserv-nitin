"use client";
import React, { useState, useEffect } from "react";
import LAA1 from "../../../../assets/images/LAA1.png";
import LAA2 from "../../../../assets/images/LAA2.png";

import ChatWithUs from "@/src/components/ChatWithUs";
import BackToTop from "@/src/components/BackToTop";
import HeroSection from "@/src/components/heroSection";
import NewsLetter from "@/src/components/newsLetter";
import useGetQuery from "@/src/hooks/getQuery.hook";
import apiUrls from "@/src/apis/urls";
import LifeAtAmbit from "@/src/components/LifeAtAmbit";
import { MdOutlineKeyboardArrowLeft } from "react-icons/md";
import { useRouter } from "next/navigation";

export default function FunAtWork() {
  const { getQuery, loading } = useGetQuery();
  const { getQuery: getMediaQuery, loading: getMediaLoading } = useGetQuery();
  const [careersData, setCareersData] = useState([]);
  const [mediaData, setMediaData] = useState([]);
  const [selected, setSelected] = useState("Fun at Work");
  const [award, setAward] = useState([]);
  useEffect(() => {
    const fetchedAwards = async () => {
      await getQuery({
        url: apiUrls?.awards?.getAllAwards,
        onSuccess: (result) => {
          console.log(result.data, "data");
          setAward((prevState) => result.data);
        },
        onFail: (err) => {
          console.log(err);
        },
      });
    };
    fetchedAwards();
  }, []);
  const sliderImages = [
    {
      image: LAA1,
      heading1: "Experience Our ",
      heading2: "Dynamic Culture",
    },
    {
      image: LAA2,
      heading1: "Experience Our ",
      heading2: "Dynamic Culture",
    },
    // {
    //   image: banner1,
    //   heading1: "Scale Up Your Business",
    //   heading2: "Amplify Your Profit",
    // },
    // {
    //   image: banner2,
    //   heading1: "Scale Up Your Business",
    //   heading2: "Amplify Your Profit",
    // },
  ];
  useEffect(() => {
    getQuery({
      url: apiUrls?.careers?.getCareer,
      onSuccess: (result) => {
        setCareersData(result?.data);
      },
    });

    getMediaQuery({
      url: apiUrls?.funAtWork?.getFunAtWork,
      onSuccess: (result) => {
        setMediaData(result?.data);
      },
    });
  }, []);
  const router = useRouter();
  return (
    <div
      className="relative"
      style={{
        backgroundColor: "#fff4dc",
      }}
    >
      {/* */}
      <BackToTop />
      <HeroSection visible={false} sliderImages={sliderImages} nbfc={false} />
      <div className="relative">
        <div
          onClick={() => router.push("/career")}
          className="hover:scale-110 absolute  cursor-pointer z-50  top-4 left-2 flex items-center border pr-2 bg-[#F30402] rounded-lg"
        >
          <div>
            <MdOutlineKeyboardArrowLeft className="h-6 w-6" fill="white" />
          </div>
          <div className="text-lg -ml-1 text-white">Back</div>
        </div>
        {mediaData?.map((item, index) => {
          return (
            <LifeAtAmbit
              key={index}
              title={item?.title}
              subtitle={item?.description}
              images={item?.image}
            />
          );
        })}
      </div>
      {/* {mediaData && award.length > 0 && mediaData.length > 0 && (
        <div className="flex flex-col gap-8 ">
          <LifeAtAmbit
            title="Life at Ambit"
            subtitle="We believe that happy and healthy employees make the happy and healthy workplace. Our offerings to employees go beyond the monetary benefits."
            images={mediaData.slice(0, 5)}
          />
          {award && award.length > 0 && (
            <LifeAtAmbit
              title="Rewards & Recognition..."
              subtitle="It is an initiative to identify and appreciate employees for their outstanding performance"
              images={award}
              award={true}
            />
          )}

          <LifeAtAmbit
            title="Fun Friday"
            subtitle="Fun Fridays at different regions to bring a casual and fun environment at the workplace"
            images={mediaData.slice(5, 10)}
          />
          <LifeAtAmbit
            title="Festive Celebration"
            subtitle="We believe in embracing and valuing cultural diversity and cherish the same through various initiatives."
            images={mediaData.slice(10, 15)}
          />
          <LifeAtAmbit
            title="Birthday Celebration"
            subtitle=""
            images={mediaData.slice(15, 19)}
          />
        </div>
      )} */}
      {/* <div class="px-10 py-10">
        <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 w-full">
          {mediaData?.map((image, index) => {
            return (
              <div key={index} class="relative w-full">
                <img
                  src={image?.image}
                  alt={"img"}
                  class="min-w-[99%] min-h-[99%]  max-w-[99.1%] max-h-[99.1%] object-cover rounded-lg"
                />
              </div>
            );
          })}
        </div>
      </div> */}
      <NewsLetter />
    </div>
  );
}
