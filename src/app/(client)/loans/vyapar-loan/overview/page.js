import React from "react";
import banner from "@/src/assets/images/par.png";
import HeroSection from "@/src/components/heroSection";
import VyaparLoanComponentCard from "@/src/components/vyaparLoanComponentCard";
import BackToTop from "@/src/components/BackToTop";

export const metadata = {
  title: "Secured Business Loan Up To 3 Crore | Apply Online",
  description:
    "Get secured business loans up to ₹3 crores with Ambit Finvest. Ideal for business expansion, equipment purchase, or cash flow management with favorable terms.",
};

const LoanPage = () => {
  const sliderImages = [
    {
      image: banner,
      alt: "Smiling businessman in an orange shirt with folded fabric, representing small business loans in India, secured business loans (Vyapar Loan) by Ambit Finvest",
      heading1: "Fuel Your Business",
      heading2: " Growth with Our Quick Loans",
    },
  ];

  return (
    <>
      <BackToTop />
      <HeroSection
        sliderImages={sliderImages}
        link="/apply/secured-business-loan"
      />
      <VyaparLoanComponentCard />
    </>
  );
};

export default LoanPage;
