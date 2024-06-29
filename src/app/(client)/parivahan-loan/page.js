"use client";
import React, { useEffect, useState } from "react";
import { images } from "@/src/assets/images";
import banner from "@/src/assets/images/u.png";
import LoanSection from "@/src/components/loanComponentCategory";
import HeroSection from "@/src/components/heroSection";
import ChatWithUs from "@/src/components/ChatWithUs";
import BackToTop from "@/src/components/BackToTop";
import ParivahanLoanComponent from "@/src/components/parivahanLoanComponent";
export default function ParivahanLoan() {
  const sliderImages = [
    {
      image: banner,
      heading1: "Your Vehicle, Your Success, ",
      heading2: "Our Support!",
    },
  ];

  return (
    <>
      <BackToTop />
      <HeroSection
        visible={true}
        sliderImages={sliderImages}
        parivahan={true}
        
      />
      <ParivahanLoanComponent />
    </>
  );
}
