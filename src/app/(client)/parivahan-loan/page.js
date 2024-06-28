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
      heading2: "Used Vehicle Loan",
      heading1: "Parivahan Loan",
    },
  ];

  return (
    <>
      <BackToTop />
      <HeroSection
        visible={true}
        sliderImages={sliderImages}
        parivahan={true}
        nbfc={false}
      />
      <ParivahanLoanComponent />
    </>
  );
}
