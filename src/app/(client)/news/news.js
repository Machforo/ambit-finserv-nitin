"use client";
import React, { useState, useEffect } from "react";
import BackToTop from "@/src/components/BackToTop";
import ChatWithUs from "@/src/components/ChatWithUs";
import HeroSection from "@/src/components/heroSection";
import banner from "@/src/assets/images/news11.png";
import NewsBanner2 from "../../../../public/banners/news2.png"
import LoanSection from "@/src/components/loanComponentCategory";
import NewsLetter from "@/src/components/newsLetter";
import useGetQuery from "@/src/hooks/getQuery.hook";
import apiUrls from "@/src/apis/urls";
import YearSelector from "@/src/components/yearSelector";

const News = () => {
  const [selected, setSelected] = useState("News");
  const [newsData, setNewsData] = useState([]);
  const [mediaData, setMediaData] = useState([]);
  const [selectedYear, setSelectedYear] = useState(2024);

  const { getQuery: getNewsQuery, loading: newsLoading } = useGetQuery();
  const { getQuery: getMediaQuery, loading: mediaLoading } = useGetQuery();

  const filteredNewsData = newsData.filter((item) => {
    // Checking if the item's year matches the selected year
    return new Date(item.date).getFullYear() === selectedYear;
  });
  const handleYearChange = (year) => {
    setSelectedYear(year);
  };
  useEffect(() => {
    getNewsQuery({
      url: apiUrls?.newsV2?.getAllNews({ page: 1, limit: 100 }),
      onSuccess: (result) => {
        // Response structure: { success: true, data: { news: [...], pagination: {...} } }
        // or might be { success: true, data: { data: { news: [...] }, pagination: {...} } }
        const data = result?.data?.data?.news || result?.data?.news || result?.data?.data || result?.data || [];
        setNewsData(data);
      },
    });

    getMediaQuery({
      url: apiUrls?.mediaContact?.getMediaContacts,
      onSuccess: (result) => {
        setMediaData(result?.data);
      },
    });
  }, []);
  // console.log(newsData);
  
  const sliderImages = [
    {
      image: banner,
      alt: "A person holding tab reading News artical. Symbolic to reading Ambit Finvest news mentions.",
      heading1: "In the Headlines: Follow",
      heading2: "Latest Updates",
    },
    {
      image:NewsBanner2,
      alt: "A person holding tab reading News artical. Symbolic to reading Ambit Finvest news mentions.",
     
    },

  ];

  return (
    <div style={{ backgroundColor: "rgba(255,244,220)" }}>
      <BackToTop />
      <HeroSection sliderImages={sliderImages} visible={false} nbfc={false} />
      <LoanSection
        selected={selected}
        items={[
          {
            title: "News",
            onClick: () => {
              setSelected("News");
            },
            classes: "!text-base",
          },
          {
            title: "Press Release",
            onClick: () => {
              setSelected("Press Release");
            },
            classes: "!text-base",
          },
        ]}
      />
      <div className="sm:my-10 mb-10 mt-0 mx-6">
        {selected == "News" && (
          <div>
            <YearSelector
              data={[2023, 2024]}
              onYearChange={handleYearChange}
              selectedY={2024}
            />
            {filteredNewsData
              ?.filter((item) => item?.news_type === "news")
              ?.map((item, index) => (
                <ul
                  key={index}
                  className="max-w-4xl mx-auto mt-4 list-decimal space-y-4"
                >
                  <div className="font-medium text-lg">
                    {index + 1}. {item.title}
                  </div>
                  <div className="text-sm">{item.date}</div>
                  <a aria-label="news-link" target="_blank" href={item.news_link}>
                    <div className="text-[#F30402]">Read me</div>
                  </a>
                </ul>
              ))}
          </div>
        )}
        {selected == "Press Release" && (
          <div>
            <YearSelector data={[2023, 2024,2025]} onYearChange={handleYearChange} />
            {filteredNewsData
              ?.filter((item) => item?.news_type === "press-release")
              ?.map((item, index) => (
                <ul
                  key={index}
                  className="max-w-4xl mx-auto mt-4 list-decimal space-y-4"
                >
                  <div className="font-medium text-lg">
                    {index + 1}. {item.title}
                  </div>
                  <div className="text-sm">{item.date}</div>
                  <a aria-label="news-link" target="_blank" href={item.news_link}>
                    <div className="text-[#F30402]">Read me</div>
                  </a>
                </ul>
              ))}
          </div>
        )}
        {selected == "Media Contact" && (
          <div>
            {mediaData?.map((items, index) => {
              return (
                <div key={index} className="max-w-96 mx-auto mt-4">
                  <div>{items?.name}</div>
                  <div>{items?.address}</div>
                  <div>{items?.email}</div>
                  <div>{items?.designation}</div>
                </div>
              );
            })}
          </div>
        )}
      </div>
      <NewsLetter />
    </div>
  );
};

export default News;
