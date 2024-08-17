"use client";
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import { Navigation } from "swiper/modules";
import "./styles.css";
import { useState } from "react";
import AwardCard from "../awards/awardsCard";
import Image from "next/image";

export default function LifeAtAmbit({
  title,
  subtitle,
  images,
  award = false,
}) {
  return (
    <div className="flex justify-center">
      <div
        style={{ background: "white" }}
        className="relative w-full max-w-7xl shadow-xl rounded-xl mt-8 border-t-4  pb-4 border-[#f30402] flex flex-col items-center justify-center "
      >
        <h2 className="text-center text-4xl font-semibold my-4">{title}</h2>
        <p className="text-center mb-8">{subtitle}</p>

        <Swiper
          slidesPerView={1}
          navigation={true}
          modules={[Navigation]}
          className="mySwiper"
          breakpoints={{
            1024: {
              slidesPerView: 3,
            },
          }}
        >
          {images.map((image, index) => (
            <SwiperSlide key={index}>
              <HoverComponent
                title={image?.description}
                image={image?.url}
                award={award}
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
}

function HoverComponent({ image, award, title }) {
  const [hover, setHover] = useState(false);
  return (
    <div>
      {award === true ? (
        <SwiperSlide>
          <AwardCard image={image} description={title} />
        </SwiperSlide>
      ) : (
        <div
          onMouseEnter={() => setHover(true)}
          onMouseLeave={() => setHover(false)}
          className="w-96 h-96 border relative rounded-xl"
        >
          <Image
            src={image}
            alt="img"
            
            layout="fill"
            className="w-96 h-96 object-cover absolute rounded-xl"
          />
          <div
            className={`absolute -bottom-11 text-center w-96 h-10 rounded-xl bg-gray-300 duration-500 z-50 ${
              hover ? "-translate-y-10" : ""
            }`}
          >
            {title}
          </div>
          <div
            className={`absolute  rounded-xl  top-0 bottom-0 right-0 left-0 w-96 h-96 duration-500 z-40 ${
              hover === true ? "  bg-[#00000091]" : ""
            }`}
          ></div>
        </div>
      )}
    </div>
  );
}
