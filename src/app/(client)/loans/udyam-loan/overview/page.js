"use client";
import React from "react";
import banner from "@/src/assets/images/p.png";
import HeroSection from "@/src/components/heroSection";
import BackToTop from "@/src/components/BackToTop";
import LoanCompontCard from "@/src/components/loanComponentCard";
import Head from 'next/head';
const Loan = () => {
  const sliderImages = [
    {
      image: banner,
      heading1: "Business Growth Made Easy",
      heading2: "with Unsecured Loans",
    },
  ];

  return (
    <>
    <Head>
        <title>Home Page</title>
        <meta name="description" content="Apply Business Loan without Collateral | Ambit Finvest." />
      </Head>
      <BackToTop />
      <HeroSection sliderImages={sliderImages} link="/apply/loan" />
      <LoanCompontCard />
    </>
  );
};

export default Loan;
