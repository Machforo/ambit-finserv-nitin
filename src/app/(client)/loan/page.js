"use client";
import React, { useState } from "react";
import banner from "@/src/assets/images/udhyam.jpg";
import LoanSection from "@/src/components/loanComponentCategory";
import HeroSection from "@/src/components/heroSection";
import ChatWithUs from "@/src/components/ChatWithUs";
import BackToTop from "@/src/components/BackToTop";
import LoanCompontCard from "@/src/components/loanComponentCard";

const Loan = () => {
  const sliderImages = [
    {
      image: banner,
      heading1: "Scale Up Your Business",
      heading2: "Amplify Your Profit",
    },
  ];

  return (
    <>
      <BackToTop />
      <HeroSection sliderImages={sliderImages} />
      <LoanCompontCard />
    </>
  );
};

export default Loan;
