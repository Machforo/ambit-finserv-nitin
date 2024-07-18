import React from "react";
import banner from "@/src/assets/images/u.png";
import HeroSection from "@/src/components/heroSection";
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
