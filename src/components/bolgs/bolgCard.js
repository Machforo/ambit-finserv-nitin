"use client";
import React from "react";
import { useRouter } from "next/navigation";
import { IoPersonOutline } from "react-icons/io5";
import Image from "next/image";
const BlogCard = ({ image, title, desc, date, id }) => {
  const router = useRouter();

  let route = "union-budget-2025-msme-updates-reforms-benefits";

  if (
    title ===
    "Seasonal Business Loans: Smart Funding Tips for Indian SMEs"
  ) {
    route = "seasonal-business-loans-smart-funding-tips-indian-smes";
  }

  if (
    title ===
    "7 Common Myths About Business Loans Every Indian Entrepreneur Should Know"
  ) {
    route = "common-myths-about-business-loans";
  }



  if (
    title ===
    "Nutan Varsh, Vistrit Vyapar New Year, Expanded Business: 3 Steps to Plan Your Business Growth"
  ) {
    route = "new-year-business-expansion-plan";
  }

  if (
    title === "5 Steps to Get Your Shop Diwali Ready & Maximise Your Profits"
  ) {
    route = "diwali-ready-shop-maximize-profits";
  }

  if (
    title ===
    "Understanding Your Business Loan Eligibility: A Simple Guide for Shopkeepers"
  ) {
    route = "business-loan-eligibility-guide-shopkeepers";
  }

  if (title === "Why choose NBFCs for Unsecured Business Loans in India?") {
    route = "nbfc-vs-bank-unsecured-business-loan";
  }
  if (title === "Union Budget 2025-26: MSMEs Set to Soar") {
    route = "union-budget-2025-msme-updates-reforms-benefits";
  }

  if (title === "GST 2.0 Reforms: Everything You Need to Know") {
    route = "gst-2-0-reform-bill-new-rates-2025";
  }

  if (title === "8 Essential Types of Business Loans in India") {
    route = "types-of-business-loans-in-india";
  }
  if (title === "Unsecured Finance: Types, Definition, and How It Works") {
    route = "unsecured-finance-definition-types-benefits";
  }
  if (
    title ===
    "Top 10 Proven Tax-Saving Strategies Every Entrepreneur Should Use to Cut Costs"
  ) {
    route = "top-10-tax-saving-tips-for-entrepreneurs";
  }

  if (title === "A Step-by-Step Guide to Securing Your First Business Loan") {
    route = "how-to-get-first-business-loan-india-step-by-step-guide";
  }

  if (title === "Used Car Loans: Meaning, Eligibility Criteria, and Benefits") {
    route = "used-car-loans-meaning-eligibility-benefits";
  }

  if (
    title === "Unsecured Business Loans in India - A Complete Guide for MSMEs"
  ) {
    route = "unsecured-business-loan-everything-you-need-to-know";
  }

  if (
    title ===
    "Business Loans in India: Types, Eligibility, & Required Documents"
  ) {
    route = "business-loans-types-eligibility-documents";
  }

  if (
    title ===
    "Business Loans in India: Why Businesses Need Them and How to Apply"
  ) {
    route = "top-5-reasons-to-get-business-loan-in-india";
  }

  if (
    title ===
    "Collateral-Free Loans in India: How to Apply and Grow Your Business"
  ) {
    route = "collateral-free-loans-india";
  }

  if (
    title === "Key Elements Influencing Business Loan Interest Rates in 2024"
  ) {
    route = "business-loan-interest-rates-factors";
  }

  if (
    title ===
    "Business Loan Interest Rates: Flat vs. Reducing and How to Choose Wisely"
  ) {
    route = "business-loan-interest-rates-flat-vs-reducing-how-to-choose";
  }

  if (
    title ===
    "How Commercial Loans Differ from Business Loans: A Detailed Guide for Entrepreneurs"
  ) {
    route = "commercial-and-business-loans-comprehensive-guide";
  }

  if (title === "How to Choose the Right Business Loan for Your Business") {
    route = "how-to-choose-the-right-business-loan-in-india";
  }

  if (title === "7 Proven Strategies for Effective MSME Cash Flow Management") {
    route = "tips-for-msme-cash-flow-management";
  }

  if (
    title === "8 Smart Strategies to Grow and Scale Your Enterprise in 2024"
  ) {
    route = "8-smart-strategies-to-grow-scale-your-enterprise-2024";
  }

  if (title === "Types of Business Loans: Secured vs. Unsecured") {
    route = "types-of-business-loans-secured-vs-unsecured";
  }

  if (
    title ===
    "CIBIL Score: Importance, Ranges, and 5 Essential Tips to Boost Your Credit"
  ) {
    route = "how-to-improve-cibil-score-quickly-2024-tips";
  }
  if (title === "Top 5 Union Budget 2024 Highlights for MSMEs") {
    route = "top-5-changes-union-budget-2024-impacting-msmes";
  }
  if (title === "The Significance of GST Registration in India ") {
    route = "gst-registration-process-benefits-india";
  }
  if (title === "UDYAM Registration: A Simple Guide for MSMEs in India") {
    route = "udyam-registration-simple-guide-msmes-india";
  }
  if (title === "MSME Growth Through Digital Public Infrastructure") {
    route = "msme-growth-digital-public-infrastructure";
  }
  if (title === "Why Should You Choose a Secured Business Loan in 2025") {
    route = "why-choose-secured-business-loan-2025";
  }

  return (
    <div
      onClick={() => router.push(`/blog/${route}`)}
      className="cursor-pointer h-full w-full flex justify-center items-center"
    >
      <div
        style={{ boxShadow: "rgba(0, 0, 0, 0.24) 0px 3px 8px" }}
        className=" overflow-hidden rounded-t-md rounded-b-xl bg-[#f5f5f5]  w-[300px] md:w-[350px]  hover:rounded-none transition-all duration-100  h-[400px]"
      >
        <div className="relative ">
          <Image
            width={200}
            height={200}
            style={{ height: "200px", objectFit: "cover" }}
            className="w-full object-cover"
            src={image}
            alt=""
          />
        </div>

        <div className=" p-5 px-8" style={{ backgroundColor: "#f5f5f5" }}>
          <div className="flex items-center justify-between mb-2  ">
            <div className="flex space-x-2 items-center  font-medium text-sm">
              <IoPersonOutline />
              <span>By Admin</span>
            </div>
          </div>
          <h2 className="text-[#3d3d3d] capitalize font-medium text-3xl md:text-xl">
            {title}
          </h2>
          <div className="w-full  flex items-center justify-between mt-2 ">
            <div className="bg-gray-400 h-0.5 w-[150px] "></div>
            <button
              onClick={() => router.push(`/blog/${route}`)}
              className="font-semibold text-lg bg-gradient-to-r from-red-600  to-black inline-block text-transparent bg-clip-text"
            >
              Know More
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlogCard;
