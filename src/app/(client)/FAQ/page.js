"use client";
import React, { useState, useEffect } from "react";
import banner from "@/src/assets/images/faq.png";

import HeroSection from "@/src/components/heroSection";
import ChatWithUs from "@/src/components/ChatWithUs";
import BackToTop from "@/src/components/BackToTop";
import FAQComponent from "@/src/components/FAQComponent";
import NewsLetter from "@/src/components/newsLetter";
import useGetQuery from "@/src/hooks/getQuery.hook";
import apiUrls from "@/src/apis/urls";
import Link from "next/link";
export default function FAQ() {
  const FAQ = [
    {
      title: "How can I reach out to Ambit Finvest?",
      description: (
        <p>Call us on: +91 22 68410001 Email us at: info.retail@ambit.co</p>
      ),
    },
    {
      title: "Do you charge a processing fee? If yes, how much?",
      description: (
        <p>
          We charge processing fees of a minimum of upto 2% of loan amount +
          applicable taxes for processing an application.
        </p>
      ),
    },
    {
      title:
        "What documentation would you need to process my loan application?",
      description: (
        <p>
          KYC Documents, Statement of Bank Accounts, Proof of Business Vintage,
          Additional relevant documents required for credit assessment
        </p>
      ),
    },
    {
      title:
        "What are the concepts of Overdue date, SMA and NPA classification?",
      description: (
        <Link
          className="text-red-500"
          href="https://finvest.ambit.co/docs/FAQs%20related%20to%20your%20loan%20account.pdf"
        >
          FAQ&#39;s related to your loan account
        </Link>
      ),
    },
    {
      title: "How can I reach out to Ambit Finvest?",
      description: (
        <p>
          Call us on: +91 22 68410001 Email us at: info.retail@ambit.co Our
          Branch network
        </p>
      ),
    },
    {
      title:
        "What documentation would you need to process my loan application?",
      description: (
        <p>
          KYC Documents Statement of Bank Accounts Proof of Business Vintage
          Additional relevant documents required for credit
          assessmentil@ambit.co Our Branch network
        </p>
      ),
    },
    {
      title: "Do you charge a processing fee? If yes, how much?",
      description: (
        <p>
          We charge processing fees of a minimum of upto 2% of loan amount +
          applicable taxes for processing an application.
        </p>
      ),
    },
    {
      title: "What is the eligibility criteria for a business loan",
      description: (
        <p>
          Applicants must be between 25 to 55 years old. Applicant must be a
          self-employed professional / non-professional, like proprietors,
          retailers, traders and others. The applicant must have spent a minimum
          of three years in the same line of business. Loan eligibility is
          derived basis the customer business model, cash flow and internal
          policy of AFPL.
        </p>
      ),
    },
    {
      title: "What are the purposes for which Ambit provides loans to SMEs",
      description: (
        <p>
          Expansion of Business. Requirement of Working capital. Purchase of
          Capital equipment (CAPEX). Replacement of Assets. Note: End use of
          loans for personal purposes and/or speculation is not allowed
        </p>
      ),
    },
    {
      title: "What is the maximum loan amount I can apply for?",
      description: (
        <p>
          For Udyam Loans (Unsecured Business Loans): You can avail loan amount
          upto Rs. 25 Lakhs* For Vyapar Loans (Secured Business Loans): You can
          avail loan amount upto Rs. 3 Crore* * Terms and Conditions apply
        </p>
      ),
    },
    {
      title: "What is the maximum loan tenure available?",
      description: (
        <p>
          For Udyam Loans (Unsecured Business Loans) : Upto 36 months For Vyapar
          Loans (Secured Business Loans): Upto 180 months
        </p>
      ),
    },
    {
      title: "Are there any charges applicable if I pre-pay the loan?",
      description: (
        <p>
          Yes, the pre-payment charges are applicable. The charges are mentioned
          under the Schedule of Charges accompanying your loan document and are
          updated periodically.
        </p>
      ),
    },
    {
      title: "What is Emergency Credit Line Guarantee Scheme (ECLGS)?",
      description: (
        <div>
          <div>
            {" "}
            Refer attachment for details,{" "}
            <Link
              href="https://finvest.ambit.co/docs/ECLGS_Document.pdf"
              className="text-red-500"
            >
              ECLGS Document
            </Link>
          </div>
          <div>
            For further details, Kindly refer:
            <Link className="text-red-500" href="https://www.eclgs.com/">
              https://www.eclgs.com/
            </Link>
          </div>
        </div>
      ),
    },
    {
      title: "What is the process for Udyam Registration?",
      description: (
        <div>
          <div>
            You can refer to the following documents for Udyam Registration:
          </div>
          <Link
            href="https://finvest.ambit.co/docs/MSME_FAQ.pdf"
            className="text-red-500"
          >
            MSME FAQ
          </Link>
          <br />
          <Link
            href="https://finvest.ambit.co/docs/MSME_Registration_and_process.pdf"
            className="text-red-500"
          >
            MSME Registration and process
          </Link>
          <br />
          <Link
            href="https://finvest.ambit.co/docs/process_msme_regisration_new_pan_Yes.pdf"
            className="text-red-500"
          >
            Udyam Registration Form
          </Link>
          <br />
          <div>
            For further details visit:{" "}
            <a
              className="text-red-500"
              href="https://www.udyogaadhaar.gov.in/Government-India/Ministry-MSME-registration.htm"
              target="_blank"
            >
              https://www.udyogaadhaar.gov.in/Government-India/Ministry-MSME-registration.htm
            </a>
          </div>
        </div>
      ),
    },
    // {
    //   title:
    //     "How do I Stop /Cancel the NACH mandate against the loan facility availed with Ambit Finvest Private Limited?",
    //   description: (
    //     <p>Please click here to request to cancel/stop NACH Mandate.</p>
    //   ),
    // },
    {
      title: "What are Ambit Finvest Private Limited’s Schedule of Charges",
      description: (
        <Link
          href="https://finvest.ambit.co/docs/Schedule%20of%20charges.pdf"
          className="text-red-500"
        >
          Schedule Of Charges
        </Link>
      ),
    },
  ];

  const [faqData, setFaqData] = useState([]);
  const { getQuery, loading } = useGetQuery();

  useEffect(() => {
    getQuery({
      url: apiUrls?.faq?.getFaq,
      onSuccess: (result) => {
        setFaqData(result?.data);
        console.log(result?.data, "clientFaq");
      },
    });
  }, []);

  const text =
    "Have a question? Check out our FAQ. If you still can't find the answer you're looking for, feel free to contact our supportteam.";

  const sliderImages = [
    {
      image: banner,
      heading1: "Quick Answers for Your ",
      heading2: "Loan Queries",
      text1: "Fast",
      text2: "Reliable",
      text3: "Hassle-Free",
    },
  ];

  return (
    <div style={{ backgroundColor: "rgba(255,244,220)" }}>
      {/* */}
      <BackToTop />
      <HeroSection sliderImages={sliderImages} buttonVisible={false} />
      <div className="my-10">
        <div className="w-full max-w-3xl mx-auto px-4">
          <div className="space-y-4">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tight">
                Frequently Asked Questions
              </h2>
              <p className="text-gray-500 dark:text-gray-400">{text}</p>
            </div>
            <div className="space-y-4">
              {FAQ?.map((Faq, index) => (
                <FAQComponent
                  key={index}
                  idx={index}
                  question={Faq?.title}
                  answer={Faq.description}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
      <NewsLetter />
    </div>
  );
}
