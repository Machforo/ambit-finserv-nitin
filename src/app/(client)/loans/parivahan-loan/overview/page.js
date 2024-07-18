import React from "react";
import banner from "@/src/assets/images/u.png";
import HeroSection from "@/src/components/heroSection";
import BackToTop from "@/src/components/BackToTop";
import ParivahanLoanComponent from "@/src/components/parivahanLoanComponent";

export const metadata = {
  title: "Used Vehicle Loans – Quick Financing with Ambit Finvest",
  description: "Get quick and reliable financing for pre-owned cars, commercial vehicles, and tractors with Ambit Finvest’s Parivahan Loans. Apply now to power your dreams with our fast and easy loan process!",
};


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
