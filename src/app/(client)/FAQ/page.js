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
export default function FAQ() {
  const Faqs = [
    {
      question: "What are the different types of accounts that can be opened ?",
      answer: "Demat account and Trading Account",
    },
    {
      question: "In which segments I can open an account ?",
      answer: "Equity, Derivatives and Commodity",
    },
    {
      question: "How will I come to know if the form is rejected?",
      answer: "Your RM will contact you in case if there is any rejection.",
    },
    {
      question: "How will I be intimated regarding the account opening?",
      answer:
        "You will receive welcome SMS on your registered mobile number, welcome email on the registered email id and welcome letter along with welcome kit on the registered address.",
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
              {faqData?.map((Faq, index) => (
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
