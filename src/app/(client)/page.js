"use client";
import React, { useEffect, useState } from "react";
import BlogSection from "@/src/components/bolgs";
import NewsLetter from "@/src/components/newsLetter";
import TestimonialSection from "@/src/components/Testimonial";
import CounterSection from "@/src/components/counterSection";
import HeroSection from "@/src/components/heroSection";
import LoanCard from "@/src/components/loanCard";
import Offer from "@/src/components/Offer";
import AwardsCarousel from "@/src/components/awardsCarousel";

import banner1 from "../../assets/images/banner/H1.png";
import banner2 from "../../assets/images/banner/h2.png";
import banner3 from "../../assets/images/banner/H3.png";
import banner4 from "../../assets/images/banner/H4.jpg";

import bannerForMobile1 from "../../assets/images/loan1.png";
import bannerForMobile2 from "../../assets/images/loan2.png";
import bannerForMobile3 from "../../assets/images/loan3.png"; 
import bannerForMobile4 from "../../assets/images/loan4.jpeg";

import BackToTop from "@/src/components/BackToTop";
import useGetQuery from "@/src/hooks/getQuery.hook";
import apiUrls from "@/src/apis/urls";
import HeroSectionForMobile from "@/src/components/heroSectionMobile";
import { useRouter } from "next/navigation";
import bannerAdvisory from "../../assets/images/finvest-advisory.jpg";
import bannerAdvisoryMobile from "../../assets/images/finvest-mobile.jpg";
import diwaliBannerDesktop from "../../assets/images/diwali/5.png";
import diwaliBannerMobile from "../../assets/images/diwali/11.png";

export default function Home() {
  const { getQuery, loading } = useGetQuery();
  const [data, setData] = useState(null);
  const router = useRouter();
  useEffect(() => {
    console.log(data?.[0]?.statistics, "dshboard");
  }, [data]);

    useEffect(() => {
        const handleWheel = (e) => {
          if (
            document.activeElement.type === 'number' &&
            document.activeElement === e.target
          ) {
            e.preventDefault();
          }
        };
    
        window.addEventListener('wheel', handleWheel, { passive: false });
    
        return () => {
          window.removeEventListener('wheel', handleWheel);
        };
      }, []);
  
  const sliderImages = [
    // {
    //   image: bannerAdvisory,
    //   heading1: "",
    //   heading2: "",
    //   showKeys: false,
    // },
    {
      image: diwaliBannerDesktop,
      alt: "Diwali Special Business Loan Offers - Click to Apply",
      heading1: "",
      heading2: "",
      showKeys: false,
      link: "/apply",
    },
    {
      image: banner1,
      alt: "Happy man standing in a textile shop, representing small business owners in India who can benefit from fast, unsecured business loans without collateral with Ambit Finvest.",
      heading1: "Achieve Your Milestones ",
      heading2: "with Our Business Loans",
    },
    {
      image: banner2,
      alt: "Smiling woman standing in a store, representing small business owners in India who can benefit from fast, unsecured business loans without collateral with Ambit Finvest.",
      heading1: "Grow Your Business ",
      heading2: "and Maximize Profits",
    },
    {
      image: banner3,
      alt: "Happy couple standing in front of a car, representing individuals who can benefit from used car loans and second hand commercial vehicle finance options with Ambit Finvest.",
      heading1: "Chase Your Dreams ",
      heading2: "with Confidence",
    },
    // {
    //   image: banner4,
    //   alt: "Ambit Finvest Partners with DCB Bank for co-lending to MSMEs.",
    //   heading1: "Ambit Finvest Partners with DCB <br /> Bank for co-lending to MSMEs ",
    //   textColor: "black",
    //   showOnlyHeading1: true,
    //   button: "Read More",
    //   module: "https://ambittestbuckets.s3.ap-south-1.amazonaws.com/DCB+Bank+x+Ambit+Finvest_final.pdf"
    // },
  ];

  const sliderImagesForMobile = [
    // {
    //   image: bannerAdvisoryMobile,
    //   heading1: "",
    //   heading2: "",
    //   showKeys: false,
    // },
    {
      image: diwaliBannerMobile,
      alt: "Diwali Special Business Loan Offers - Click to Apply",
      heading1: "",
      heading2: "",
      showKeys: false,
      link: "/apply",
    },
    {
      image: bannerForMobile1,
      alt: "Happy man standing in a textile shop, representing small business owners in India who can benefit from fast, unsecured business loans without collateral with Ambit Finvest.",
      heading1: "Achieve Your Milestones",
      heading2: "with Our Business Loans",
    },
    {
      image: bannerForMobile2,
      alt: "Smiling woman standing in a store, representing small business owners in India who can benefit from fast, unsecured business loans without collateral with Ambit Finvest.",

      heading1: "Grow Your Business ",
      heading2: "and Maximize Profits",
    },
    {
      alt: "Happy couple standing in front of a car, representing individuals who can benefit from used car loans and second hand commercial vehicle finance options with Ambit Finvest.",
      image: bannerForMobile3,
      heading1: "Chase Your Dreams ",
      heading2: "with Confidence",
    },
    // {
    //   image: bannerForMobile4,
    //   alt: "Ambit Finvest Partners with DCB Bank for co-lending to MSMEs.",
    //   heading1: "Ambit Finvest Partners with DCB <br /> Bank for co-lending to MSMEs ",
    //   textColor: "black",
    //   showOnlyHeading1: true,
    //   button: "Read More",
    //   module: "https://ambittestbuckets.s3.ap-south-1.amazonaws.com/DCB+Bank+x+Ambit+Finvest_final.pdf"
    // },
  ];

  const fetchDashboard = async () => {
    await getQuery({
      url: apiUrls?.dashboard?.getDashboardAmmenities,
      onSuccess: (result) => {
        setData(result?.data);
      },
      onFail: (err) => {
        console.log(err);
      },
    });
  };

  useEffect(() => {
    fetchDashboard();
  }, []);

  const handleBannerClick = () => {
    router.push('/apply');
  };

  return (
    <main className="relative">
      <BackToTop />
      <div className="show-web-only">
        <HeroSection sliderImages={sliderImages}  />
      </div>
      <div className="show-mobile-only">
        <HeroSectionForMobile sliderImages={sliderImagesForMobile} />
      </div>
      {/*  */}
      <div
        // style={{
        //   backgroundImage: `url('${images.newBG.src}')`,
        // }}
        className="bg-no-repeat bg-cover  "
      >
        <CounterSection data={data} />
        <div className="md:max-w-4xl max-w-lg text-lg mt-10 mb-8   m-auto  ">
          <div
            // data-aos="fade-up"
            // data-aos-duration="700"
            className="px-8  text-justify"
          >
            <p className="text-center font-semibold mb-4">
              Your Success is Our Mission!{" "}
            </p>
            {data?.[0]?.dashboard_description}
            {/* <span className="font-medium">Ambit Finvest Pvt. Ltd.</span> is the
            systemically important Non-Banking Financial Company (NBFC) of the
            Ambit Group, which has so far helped 68,000+ MSME business owners.
            Spread across 11 states with 165+ branches, it offers customers
            business loans for expansion, working capital, Capital Expenditure,
            and caters to various other business loan requirements, thus being
            the pragati ke partner. Since inception, Ambit Finvest has disbursed
            over INR ~6,000 crore worth of loans and currently has an AUM of INR
            3,800+ crore. */}
          </div>
        </div>
        <div className="max-w-10xl border h-0.1 bg-black mt-8 m-auto"></div>

        <Offer />
        <div className="max-w-10xl border h-0.1 bg-black mt-0 m-auto"></div>
        <LoanCard />
      </div>
      <TestimonialSection />

      <div className="bg-no-repeat bg-cover">
        {/* <AwardsSection /> */}
        <AwardsCarousel />
        <div className="max-w-2xl border h-0.5 bg-black mt-10 m-auto"></div>
        <BlogSection />
        <NewsLetter />
      </div>
    </main>
  );
}
