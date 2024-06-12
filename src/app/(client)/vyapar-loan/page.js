"use client";
import React, { useEffect, useState } from "react";
import { images } from "@/src/assets/images";
import banner from "@/src/assets/images/vyapar.jpg";
import LoanSection from "@/src/components/loanComponentCategory";
import HeroSection from "@/src/components/heroSection";
import VyaparLoanComponentCard from "@/src/components/vyaparLoanComponentCard";
import ChatWithUs from "@/src/components/ChatWithUs";
import BackToTop from "@/src/components/BackToTop";
const LoanPage = () => {
  const sliderImages = [
    {
      image: banner,
      heading1: "Achieve Your Milestones",
      heading2: "with Our Business Loans",
    },
  ];

  return (
    <>
      {/* */}
      <BackToTop />
      <HeroSection sliderImages={sliderImages} />
      <VyaparLoanComponentCard />
    </>
  );
};

export default LoanPage;
