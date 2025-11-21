"use client";
import "./index.css";
import React, { useEffect, useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import apiUrls from "@/src/apis/urls";
import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/pagination";
import "swiper/css/navigation";
import {
  EffectCoverflow,
  Pagination,
  Navigation,
  Autoplay,
} from "swiper/modules";
import useGetQuery from "@/src/hooks/getQuery.hook";
import AwardCard from "../awards/awardsCard";
const AwardsCarousel = () => {
  const [award, setAward] = useState([]);
  const { getQuery } = useGetQuery();
  const [effect, setEffect] = useState("coverflow");
  const swiperRef = useRef(null);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) {
        setEffect("");
      } else {
        setEffect("coverflow");
      }
    };

    // Set initial effect based on screen size
    if (typeof window !== "undefined") {
      handleResize();
      // Add event listener for window resize
      window.addEventListener("resize", handleResize);
    }

    // Clean up event listener on component unmount
    return () => {
      if (typeof window !== "undefined") {
        window.removeEventListener("resize", handleResize);
      }
    };
  }, []);

  useEffect(() => {
    if (swiperRef.current && award.length >= 6) {
      if (swiperRef.current.slideToLoop) {
        swiperRef.current.slideToLoop(5, 0);
      } else {
        swiperRef.current.slideTo(5, 0);
      }
    }
  }, [award]);
  
  useEffect(() => {
    const fetchedAwards = async () => {
      await getQuery({
        url: apiUrls?.awards?.getAllAwards,
        onSuccess: (result) => {
          console.log(result.data, "data");
          setAward((prevState) => result.data);
        },
        onFail: (err) => {
          console.log(err);
        },
      });
    };
    fetchedAwards();
  }, []);

 useEffect(() => {
  if (swiperRef.current && award.length > 0) {
    setTimeout(() => {
      swiperRef.current.update();
      swiperRef.current.autoplay.start();
    }, 300);
  }
}, [award]);

  const colors = [
    "bg-[#E0F1F7]",
    "bg-[#FEF5CD]",
    "bg-[#D6C2E2]",
    "bg-[#C3DFA2]",
  ];
  const totalSlides = award.length;
  const initialSlide =
    totalSlides % 2 === 0 ? totalSlides / 2 : (totalSlides - 1) / 2;
  let slidesPerSide = Math.ceil(totalSlides / 2);
  if (totalSlides % 2 !== 0) {
    slidesPerSide++;
  }
  const worldImage4 = "/awardBg.jpg";
  const bg1 = "/Award1.jpeg";
  const bg2 = "/Award2.jpeg";

  return (
    <div
      style={{
        backgroundImage: `url("${bg2}")`,
      }}
      className="z-20 pt-8 bg-no-repeat bg-cover"
    >
      <h2 className="text-5xl pb-8 md:pb-0 md:text-5xl lg:text-5xl font-bold text-center uppercase text-[rgb(0,0,0)]  ">
        AWARDS
      </h2>
      <div className="max-w-screen-xl mx-auto">
        <Swiper
          effect={effect}
          grabCursor={true}
          // autoplay={false}
          autoplay={{ delay: 2000, disableOnInteraction: false }}
          centeredSlides={true}
          slidesPerView={"auto"}
          spaceBetween={200}
          coverflowEffect={{
            rotate: 0,
            stretch: 100,
            depth: 150,
            modifier: 1.5,
            slideShadows: false,
          }}
          pagination={{ clickable: true }}
          modules={[EffectCoverflow, Pagination, Autoplay]}
          className="swiper-container h-[360px] md:h-[520px] mx-auto"
          loop={true}
          loopAdditionalSlides={1}
          initialSlide={5}
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
          }}
        >
          {award.map((item, index) => (
            <SwiperSlide key={index}>
              <AwardCard
                background={colors[index % colors.length]}
                image={item.image}
                description={
                  <span className="text-lg font-semibold">{item.title}</span>
                }
                descriptions={item.description}
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};

export default AwardsCarousel;
