"use client";
import React, { useState } from "react";
import banner from "@/src/assets/images/p.png";
import LoanSection from "@/src/components/loanComponentCategory";
import HeroSection from "@/src/components/heroSection";
import ChatWithUs from "@/src/components/ChatWithUs";
import BackToTop from "@/src/components/BackToTop";
import LoanCompontCard from "@/src/components/loanComponentCard";

const Loan = () => {
  const sliderImages = [
    {
      image: banner,
      heading1: "Scale Up Your Business,",
      heading2: "Amplify Your Profit",
    },
  ];

  return (
    <>
      <BackToTop />
      <HeroSection sliderImages={sliderImages} link="/apply/loan" />
      <LoanCompontCard />
    </>
  );
};

export default Loan;
