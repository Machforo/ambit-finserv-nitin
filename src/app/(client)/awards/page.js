"use client";
import React, { useEffect, useState } from "react";
import HeroSection from "@/src/components/heroSection";
import banner from "@/src/assets/images/award11.png";

import ChatWithUs from "@/src/components/ChatWithUs";
import BackToTop from "@/src/components/BackToTop";
import useGetQuery from "@/src/hooks/getQuery.hook";
import apiUrls from "@/src/apis/urls";
import { useRouter } from "next/navigation";
import NewsLetter from "@/src/components/newsLetter";
import LoanSection from "@/src/components/loanComponentCategory";

export default function AwardsPage() {
  const router = useRouter();
  const [award, setAward] = useState([]);
  const { getQuery } = useGetQuery();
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
  // console.log(award)
  const sliderImages = [
    {
      image: banner,
      heading1: "Achieve Your Milestones",
      heading2: "with Our Business Loans",
    },
  ];

  return (
    <div style={{ backgroundColor: "rgb(255,244,220)" }} className="w-screen">
      <BackToTop />
      <HeroSection sliderImages={sliderImages} />
      {/* <LoanSection
        items={[
          {
            title: "ACE leadership awards",
            onClick: () => {},
          },
          {
            title: "ACE Awards",
            onClick: () => {},
          },
          {
            title: "Prashansa",
            onClick: () => {},
          },
          {
            title: "R&R - Telesales",
            onClick: () => {},
          },
          {
            title: "Monthly R&R",
            onClick: () => {},
          },
        ]}
      /> */}
      <div className="max-w-7xl justify-center items-center flex flex-wrap mx-auto gap-6 my-10">
        {award.length > 0 ? (
          award.map((item, index) => (
            <div
              data-aos="fade-up"
              data-aos-duration="700"
              // onClick={() => router.push(`/awards/${item._id}`)}
              key={item._id}
              className="sm:w-96 w-[320px] "
            >
              <div
                className={`group  overflow-hidden backdrop-blur-3xl bg-gradient-to-t to-[#ffcc34] from-[#722e3e] flex items-center flex-col p-4 rounded-xl hover:rounded-xl transition-all duration-400 `}
              >
                <p className="font-semibold group-hover:text-[#722e3e] text-gray-800 ">
                  {item.title}
                </p>
                <p className="text-sm text-center font-medium">
                  {item.description}
                </p>
                <div className="relative w-[340px] sm:w-[300px] h-[400px] overflow-hidden rounded-lg shadow-lg">
                  <img
                    src={item.image}
                    layout="fill"
                    alt={item.title}
                    className="hover:scale-110 transition-all duration-200 ease-in-out w-full h-auto object-cover"
                  />
                </div>
              </div>
            </div>
          ))
        ) : (
          <button
            disabled
            type="button"
            class="py-2.5 px-5 me-2 text-sm font-medium text-gray-900 bg-white rounded-lg border border-gray-200 hover:bg-gray-100 hover:text-blue-700 focus:z-10 focus:ring-2 focus:ring-blue-700 focus:text-blue-700 dark:bg-gray-800 dark:text-gray-400 dark:border-gray-600 dark:hover:text-white dark:hover:bg-gray-700 inline-flex items-center"
          >
            <svg
              aria-hidden="true"
              role="status"
              class="inline w-4 h-4 me-3 text-gray-200 animate-spin dark:text-gray-600"
              viewBox="0 0 100 101"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z"
                fill="currentColor"
              />
              <path
                d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z"
                fill="#1C64F2"
              />
            </svg>
            Loading...
          </button>
        )}
      </div>
      <NewsLetter />
    </div>
  );
}
