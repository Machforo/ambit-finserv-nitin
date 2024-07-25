import React from "react";
import banner from "@/src/assets/images/p.png";
import HeroSection from "@/src/components/heroSection";
import BackToTop from "@/src/components/BackToTop";
import LoanCompontCard from "@/src/components/loanComponentCard";

export const metadata = {
  title: "Apply Business Loan without Collateral | Ambit Finvest",
  description:
    "Get collateral-free business loans up to ₹50 lakh easily. No collateral needed, making financing simple and accessible. Apply now!",
};

const Loan = () => {
  const sliderImages = [
    {
      image: banner,
      alt: "Smiling female small business owner in a shop, representing unsecured business loans in India, business loan without collateral (Udyam Loan) by Ambit Finvest",
      heading1: "Business Growth Made Easy",
      heading2: "with Unsecured Loans",
    },
  ];

  return (
    <>
      <BackToTop />
      <HeroSection
        sliderImages={sliderImages}
        link="/apply/unsecured-business-loan"
      />
      <LoanCompontCard />
    </>
  );
};

export default Loan;
