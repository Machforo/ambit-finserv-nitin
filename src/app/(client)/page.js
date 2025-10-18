"use client";
import React, { useEffect, useState } from "react";
import BlogSection from "@/src/components/bolgs";
import NewsLetter from "@/src/components/newsLetter";
import TestimonialSection from "@/src/components/Testimonial";
import CounterSection from "@/src/components/counterSection";
import LoanCard from "@/src/components/loanCard";
import Offer from "@/src/components/Offer";
import AwardsCarousel from "@/src/components/awardsCarousel";
import BackToTop from "@/src/components/BackToTop";
import useGetQuery from "@/src/hooks/getQuery.hook";
import apiUrls from "@/src/apis/urls";
import Image from "next/image";
import { useRouter } from "next/navigation";
import diwaliBannerDesktop from "../../assets/images/diwali/5.png";
import diwaliBannerMobile from "../../assets/images/diwali/11.png";

export default function Home() {
  const { getQuery, loading } = useGetQuery();
  const [data, setData] = useState(null);
  const router = useRouter();

  const handleBannerClick = () => {
    router.push("/apply");
  };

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

  return (
    <main className="relative">
      <BackToTop />
      
      {/* Desktop Banner */}
      <div 
        className="w-full" 
        style={{
          margin: 0, 
          padding: 0, 
          lineHeight: 0, 
          paddingTop: '7rem',
          display: 'none'
        }}
        ref={(el) => {
          if (el) {
            const mediaQuery = window.matchMedia('(min-width: 768px)');
            const updateDisplay = () => {
              el.style.display = mediaQuery.matches ? 'block' : 'none';
            };
            mediaQuery.addListener(updateDisplay);
            updateDisplay();
          }
        }}
      >
        <Image
          src={diwaliBannerDesktop}
          alt="Diwali Banner"
          className="w-full h-auto cursor-pointer"
          onClick={handleBannerClick}
          priority
          style={{margin: 0, padding: 0, display: 'block'}}
        />
      </div>
      
      {/* Mobile Banner */}
      <div 
        className="w-full" 
        style={{
          margin: 0, 
          padding: 0, 
          lineHeight: 0, 
          paddingTop: '10rem',
          display: 'block'
        }}
        ref={(el) => {
          if (el) {
            const mediaQuery = window.matchMedia('(min-width: 768px)');
            const updateDisplay = () => {
              el.style.display = mediaQuery.matches ? 'none' : 'block';
            };
            mediaQuery.addListener(updateDisplay);
            updateDisplay();
          }
        }}
      >
        <Image
          src={diwaliBannerMobile}
          alt="Diwali Banner Mobile"
          className="w-full h-auto cursor-pointer"
          onClick={handleBannerClick}
          priority
          style={{margin: 0, padding: 0, display: 'block'}}
        />
      </div>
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
