"use client";
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/pagination";
import { Pagination } from "swiper/modules";
// import bg from '/src/assets/images/bnr.jpg';
import { images } from "@/src/assets/images";
import Button from "../button";
import { IoDocumentTextOutline } from "react-icons/io5";
import LoanSection from "../loanComponentCategory";
import Image from "next/image";
import Offer from "../Offer";

function LoanHeroSection() {
  return (
    <div className="overflow-y-visible">
      <Swiper
        pagination={true}
        modules={[Pagination]}
        spaceBetween={50}
        slidesPerView={1}
      >
        <SwiperSlide>
          <div
            style={{
              backgroundImage: `url(${images.HeroBackground.src})`,
            }}
            className={`h-[28rem]  md:h-[31.25rem] w-full bg-no-repeat bg-cover lg:bg-cover md:px-[120px] pl-10 flex items-center`}
          >
            <div>
              <p className="text-[#e06572] font-semibold text-base">
                Ambit Finvest is an RBI registered NBFC
              </p>
              <h1 className="font-bold text-3xl text-[#323232] mt-10 mb-8">
                Reach Greater Milestones <br /> with Our Business Loans
              </h1>
              <div className="flex items-center gap-5">
                <div className="flex items-center gap-2">
                  <div className="bg-[#f00402] w-[35px] h-[35px] rounded-full flex justify-center items-center">
                    <IoDocumentTextOutline size={20} color="#fff" />
                  </div>
                  <span className="text-[#979797] font-medium text-sm">
                    Quick and Hassle Free
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="bg-[#f00402] w-[35px] h-[35px] rounded-full flex justify-center items-center">
                    <IoDocumentTextOutline size={20} color="#fff" />
                  </div>
                  <span className="text-[#979797] font-medium text-sm">
                    Minimum Documentation
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="bg-[#f00402] w-[35px] h-[35px] rounded-full flex justify-center items-center">
                    <IoDocumentTextOutline size={20} color="#fff" />
                  </div>
                  <span className="text-[#979797] font-medium text-sm">
                    Attractive Interest Rate
                  </span>
                </div>
              </div>
              <Button containerStyle={{ marginTop: "2.5rem" }} />
            </div>
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div
            style={{
              backgroundImage: `url(${images.HeroBackground.src})`,
            }}
            className={`h-[28rem]  md:h-[31.25rem] w-full bg-no-repeat bg-cover lg:bg-cover md:px-[120px] pl-10 flex items-center`}
          >
            <div>
              <p className="text-[#e06572] font-semibold text-base">
                Ambit Finvest is an RBI registered NBFC
              </p>
              <h1 className="font-bold text-3xl text-[#323232] mt-10 mb-8">
                Reach Greater Milestones <br /> with Our Business Loans
              </h1>
              <div className="flex items-center gap-5">
                <div className="flex items-center gap-2">
                  <div className="bg-[#f00402] w-[35px] h-[35px] rounded-full flex justify-center items-center">
                    <IoDocumentTextOutline size={20} color="#fff" />
                  </div>
                  <span className="text-[#979797] font-medium text-sm">
                    Quick and Hassle Free
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="bg-[#f00402] w-[35px] h-[35px] rounded-full flex justify-center items-center">
                    <IoDocumentTextOutline size={20} color="#fff" />
                  </div>
                  <span className="text-[#979797] font-medium text-sm">
                    Minimum Documentation
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="bg-[#f00402] w-[35px] h-[35px] rounded-full flex justify-center items-center">
                    <IoDocumentTextOutline size={20} color="#fff" />
                  </div>
                  <span className="text-[#979797] font-medium text-sm">
                    Attractive Interest Rate
                  </span>
                </div>
              </div>
              <Button containerStyle={{ marginTop: "2.5rem" }} />
            </div>
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div
            style={{
              backgroundImage: `url(${images.HeroBackground.src})`,
            }}
            className={`h-[28rem]  md:h-[31.25rem] w-full bg-no-repeat bg-cover lg:bg-cover md:px-[120px] pl-10 flex items-center`}
          >
            <div>
              <p className="text-[#e06572] font-semibold text-base">
                Ambit Finvest is an RBI registered NBFC
              </p>
              <h1 className="font-bold text-3xl text-[#323232] mt-10 mb-8">
                Reach Greater Milestones <br /> with Our Business Loans
              </h1>
              <div className="flex items-center gap-5">
                <div className="flex items-center gap-2">
                  <div className="bg-[#f00402] w-[35px] h-[35px] rounded-full flex justify-center items-center">
                    <IoDocumentTextOutline size={20} color="#fff" />
                  </div>
                  <span className="text-[#979797] font-medium text-sm">
                    Quick and Hassle Free
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="bg-[#f00402] w-[35px] h-[35px] rounded-full flex justify-center items-center">
                    <IoDocumentTextOutline size={20} color="#fff" />
                  </div>
                  <span className="text-[#979797] font-medium text-sm">
                    Minimum Documentation
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="bg-[#f00402] w-[35px] h-[35px] rounded-full flex justify-center items-center">
                    <IoDocumentTextOutline size={20} color="#fff" />
                  </div>
                  <span className="text-[#979797] font-medium text-sm">
                    Attractive Interest Rate
                  </span>
                </div>
              </div>
              <Button containerStyle={{ marginTop: "2.5rem" }} />
            </div>
          </div>
        </SwiperSlide>
      </Swiper>
      <div className="relative overflow-visible">
        <LoanSection />
      </div>
    </div>
  );
}

export default LoanHeroSection;
