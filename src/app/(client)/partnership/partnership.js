"use client";
import React, { useState, useEffect } from "react";
import banner from "@/src/assets/images/patnership.png";
import HeroSection from "@/src/components/heroSection";
import BackToTop from "@/src/components/BackToTop";
import PartnershipCard from "@/src/components/partnershipCard";
import NewsLetter from "@/src/components/newsLetter";
import useGetQuery from "@/src/hooks/getQuery.hook";
import apiUrls from "@/src/apis/urls";
import landingCart from "@/src/assets/images/lendingkart.jpg";
import Indifi from "@/src/assets/images/Indifi.webp";
import bajaj from "@/src/assets/images/bajaj.png";
import smfg from "@/src/assets/images/smfg.png";
import insurancepartner from "@/src/assets/images/pnb.gif";
import Image from "next/image";
import unity from "@/src/assets/images/unity.png";

const Partnership = () => {
  const [partnerships, setPartnerships] = useState([]);
  const { getQuery } = useGetQuery();
  useEffect(() => {
    const fetchedPartnerships = async () => {
      await getQuery({
        url: apiUrls?.partnerships?.getPartnerships,
        onSuccess: (result) => {
          console.log(result.data, "data");
          setPartnerships((prevState) => result.data);
        },
        onFail: (err) => {
          console.log(err);
        },
      });
    };
    fetchedPartnerships();
  }, []);

  const partners = [
    {
      src: landingCart,
      heading: "Lendingkart Finance Limited",
      subHeading:
        "Sourcing, credit modeling, documentation assistance, servicing, recovery, customer service and monitoring",

      contact: "https://www.lendingkart.com/",

      privacyPolicy: "https://www.lendingkart.com/privacy/",
      email: "grievance.redressal@lendingkart.com",
      grievance_redressal_officer:
        "Ms. Ajitha K, Senior Director-Customer Service",
      grievance_redressal_mobile:
        "+91- 63588 74622 - 10.30 am to 6.00 pm Monday to Friday except National Holidays",
      grievance_redressal_location:
        "Lendingkart Finance Limited, 6th Floor, B Block, The First, The First Avenue Road, Behind Keshavbaug Party Plot, Vastrapur, Ahmedabad - 380 015.",
    },
    {
      src: Indifi,
      heading: "Indifi Technologies Private Limited",
      subHeading:
        "Sourcing, credit modeling, documentation assistance, servicing, recovery, customer service and monitoring",
      contact: "https://www.indifi.com/",
      privacyPolicy: "https://www.indifi.com/privacy-policy",
      email: "grievances@indifi.com",
      grievance_redressal_officer: "Priyanka Singh",
      grievance_redressal_mobile: "+91 84488 95332",
      grievance_redressal_location:
        "Regd. Office: Plot No. 63, Second Floor, Sector - 44, Institutional Area, Gurgaon - 122002",
    },
    {
      src: bajaj,
      heading: "BAJAJ MARKETS",
      subHeading: "Lead referral through BFDL Platform",
      description: "Bajaj Finserv Direct Limited",
      contact: "https://www.bajajfinservmarkets.in/",
      web: "https://www.bajajfinservmarkets.in/",
      playStore:
        "https://play.google.com/store/apps/details?id=in.bajajfinservmarkets.app",
      appStore:
        "https://apps.apple.com/in/app/bajaj-markets-instant-loan-app/id1482914241",
      email: "grievanceofficer@bajajfinservmarkets.in",
      grievance_redressal_officer: "Rajeev Chauhan",
      grievance_redressal_designation:
        "National Manager – Customer Service & Experience",
      grievance_redressal_mobile:
        "020-71877021 (Monday to Friday - 10 AM to 6 PM)",
      grievance_redressal_query:
        "Raise your Request/ Query/ Complaint by filling the form on",
      grievance_redressal_query_link:
        "https://www.bajajfinservmarkets.in/contact-us.html",
    },
    {
      src: smfg,
      heading: " ",
      subHeading: "",
      contact: "",
      hideContact: true,
    },
    {
      src: unity,
      heading: "Unity Small Finance Bank",
      subHeading: "",
      description: "",
      contact: "https://unity.bank.in/",
      web: "",
      playStore: "",
      appStore: "",
      email: "level3escalation@unitybank.co.in",
      grievance_redressal_officer: "Mahendra Bindra",
      grievance_redressal_designation: "Principal Nodal Officer (Central)",
      grievance_redressal_mobile:
        "+919152366104 (Monday to Friday - 9:30 AM to 6 PM)",
      grievance_redressal_query: "",
      grievance_redressal_query_link: "",
      grievance_redressal_location:
        "13th Floor, 1302/ B Wing, Rupa Renaissance, D-33 MIDC Rd, TTC Industrial Area, Turbhe, Navi-Mumbai, Maharashtra – 400705",
    },
  ];

  const sliderImages = [
    {
      image: banner,
      heading1: "Empowering Growth with",
      heading2: "Trusted Partners",
      text1: "Trust",
      text2: "Integrity",
      text3: "Excellence",
    },
  ];

  return (
    <div>
      <BackToTop />
      <HeroSection sliderImages={sliderImages} buttonVisible={false} />
      <div className="my-10">
        <h1 className="text-4xl font-semibold text-center mb-10">
          BUSINESS PARTNERS
        </h1>
        <div className="max-w-6xl justify-center flex flex-wrap mx-auto gap-6  ">
          {partners?.map((partner, index) => (
            <PartnershipCard key={index} props={partner} />
          ))}
        </div>
      </div>
      <div className="bg-[#F1EFEF] py-6">
        <h1 className="text-4xl font-semibold text-center mb-2">
          INSURANCE PARTNER
        </h1>

        <Image
          width={666}
          height={486}
          src={insurancepartner}
          className="max-h-[486px] w-[666px] mx-auto "
        />
      </div>
      <NewsLetter />
    </div>
  );
};

export default Partnership;
