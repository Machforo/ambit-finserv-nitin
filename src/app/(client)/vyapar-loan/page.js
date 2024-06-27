"use client";
import React, { useEffect, useState } from "react";
import { images } from "@/src/assets/images";
import banner from "@/src/assets/images/par.png";
import LoanSection from "@/src/components/loanComponentCategory";
import HeroSection from "@/src/components/heroSection";
import VyaparLoanComponentCard from "@/src/components/vyaparLoanComponentCard";
import ChatWithUs from "@/src/components/ChatWithUs";
import BackToTop from "@/src/components/BackToTop";
const LoanPage = () => {
  const sliderImages = [
    {
      image: banner,
      heading1: "Banner Text- Fuel Your Business",
      heading2: " Growth with Our Quick Loans",
    },
  ];

  return (
    <>
      {/* */}
      <BackToTop />
      <HeroSection sliderImages={sliderImages} link="/apply/vyapar" />
      <VyaparLoanComponentCard />
    </>
  );
};

export default LoanPage;
