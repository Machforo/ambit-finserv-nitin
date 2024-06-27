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
      heading1: "Love the ride, love the price!",
      heading2: "Bring home your dream car now!",
    },
  ];

  return (
    <>
      <BackToTop />
      <HeroSection
        sliderImages={sliderImages}
        link="/apply/parivahan/used-commercial-vehicle"
      />
      <ParivahanLoanComponent />
    </>
  );
}
