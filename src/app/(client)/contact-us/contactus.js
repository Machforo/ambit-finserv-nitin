"use client";

import BackToTop from "@/src/components/BackToTop";
import BranchLocator from "@/src/components/BranchLocator/BranchLocator";
import HeroSection from "@/src/components/heroSection";
import banner from "@/src/assets/images/conatct-us11.png";
import banner1 from "@/src/assets/images/banner/secondbanner.jpeg";
import banner2 from "@/src/assets/images/banner/bannerr3.jpeg";
import React, { useState, useEffect, Suspense } from "react";
import ChatWithUs from "@/src/components/ChatWithUs";
import useGetQuery from "@/src/hooks/getQuery.hook";
import apiUrls from "@/src/apis/urls";
import NewsLetter from "@/src/components/newsLetter";
import CustomersRedressal from "@/src/components/BranchLocator/CustomersRedressal";
import InvestorsRedressal from "@/src/components/BranchLocator/InvestorsRedressal";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useSearchParams } from "next/navigation";
// import BranchLocators from "./contact-us/branch-locator/page";

const Contact = ({ redirect = "", currentPage = "" }) => {
  const [activeTab, setActiveTab] = useState("a");
  const [addressData, setAddressData] = useState([]);
  const [branchAddress, setBranchAddress] = useState([]);
  const { getQuery, loading } = useGetQuery();
  const searchParams = useSearchParams();
  const router = useRouter();
  const sliderImages = [
    {
      image: banner,
      alt: "Hands holding contact symbols representing phone, email, and mail for Ambit Finvest's contact page, offering business loans without collateral and used car loans.",
      heading1: "Connect with Us: Empowering",
      heading2: "MSMEs with Seamless Support",
    },
  ];
  useEffect(() => {
    getQuery({
      url: apiUrls?.address?.getAddress,
      onSuccess: (result) => {
        setAddressData(result?.data);
      },
    });

    getQuery({
      url: apiUrls?.branchAddress?.getBranchAddress,
      onSuccess: (result) => {
        setBranchAddress(result?.data);
      },
    });
  }, []);

  const handleTabChange = (tab) => {
    setActiveTab(tab);
  };
  const [selected, setSelected] = useState("Address");

  useEffect(() => {
    if (searchParams.get("activeTab")) {
      setSelected(searchParams.get("activeTab"));
    }
  }, [searchParams]);

  const items = [
    {
      title: "Address",
      content: {
        heading: banner.src,
        paragraph: (
          <div className="">
            {addressData.map((item) => (
              <div
                key={item}
                className={`flex flex-col justify-center items-center px-4 py-10 rounded-lg ${"bg-gray-100 mb-2"}`}
              >
                <h2 className="text-center text-xl font-medium mb-2">
                  {item?.address}
                </h2>
                <h2 className="text-center text-xl font-medium mb-2 md:mx-14">
                  {item?.subAddress}
                </h2>
                <h4 className="text-center text-xl">{item?.email}</h4>
                <h4 className="text-center text-xl ">{item?.mobile}</h4>
              </div>
            ))}
          </div>
        ),
      },
      additionalData: "Address Additional Data",
      onClick: () => {
        router.push("/contact-us?activeTab=Address");
        setSelected("Address");
      },
    },

    {
      title: "Branch Locator",
      content: {
        paragraph: (
          <>
            <BranchLocator branchAddress={branchAddress} />
          </>
        ),
      },
      additionalData: "Branch Locator Additional Data",
      onClick: () => {
        router.push(
          `/contact-us/branch-locator?activeTab=${encodeURIComponent(
            "Branch Locator"
          )}`
        );
        setSelected("Branch Locator");
      },
    },
    {
      title: "Customer Grievances",
      content: {
        paragraph: (
          <>
            <CustomersRedressal
              activeTab={activeTab}
              handleTabChange={handleTabChange}
            />
            <div className="mt-16">
              <div className="max-w-6xl border-b border-black text-lg font-medium">
                Sachet Portal
              </div>
              <div className="text-sm pl-8 mt-2 text-black">
                Portal Link:-{" "}
                <Link
                  className="text-blue-600"
                  href="https://sachet.rbi.org.in/"
                >
                  https://sachet.rbi.org.in/
                </Link>
              </div>
            </div>
          </>
        ),
      },
      additionalData: "Customer Grievances Redressal",
      onClick: () => {
        router.push(
          `/contact-us/customer-grievances?activeTab=${encodeURIComponent(
            "Customer Grievances"
          )}`
        );
        setSelected("Customer Grievances");
      },
    },
    {
      title: "Investor Grievances",
      content: {
        paragraph: (
          <>
            <InvestorsRedressal activeTab={activeTab} handleTabChange={handleTabChange} />
          </>
        ),
      },
      additionalData: "Investor Grievances Redressal",
      onClick: () => {
        router.push(
          `/contact-us/investor-grievances?activeTab=${encodeURIComponent(
            "Investor Grievances"
          )}`
        );
        setSelected("Investor Grievances");
      },
    },
  ];
  return (
    <div style={{ backgroundColor: "rgba(255,244,220)" }}>
      {/* <GoogleMaps /> */}
      {/* */}
      <BackToTop />
      <HeroSection sliderImages={sliderImages} visible={false} nbfc={false} />
      <div className="flex justify-center">
        <div className="mt-10 flex justify-center items-center gap-2 md:gap-10">
          {items.map((item) => (
            <div
              key={item.title}
              onClick={item.onClick}
              title={item.title}
              className={`!rounded-full text-black px-2 bg-gray-300 ${
                selected === item.title &&
                "bg-gradient-to-r to-[#f68c28] from-[#722e3e] text-white"
              }`}
            >
              <button className="rounded-md px-5 py-2 font-semibold flex items-center gap-2 text-large">
                {item.title}
              </button>
            </div>
          ))}
        </div>
      </div>
      <div className="my-[3.2rem]">
        <div className="xs:max-w-[62vw] max-w-[95vw] my-0 mx-6   xs:mx-auto">
          {items.find((item) => item.title === selected)?.content.paragraph}
        </div>
      </div>
      <NewsLetter />
    </div>
  );
};

const ContactPage = () => {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <Contact currentPage="contact-us" />
    </Suspense>
  );
};

export default ContactPage;
