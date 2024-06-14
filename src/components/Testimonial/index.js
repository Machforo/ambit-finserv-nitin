"use client";
import "./index.css";
import React, { useEffect, useState } from "react";
import TestimonialCard from "./testimonialCard";
import { images } from "@/src/assets/images";
import Avatar from "../../assets/images/testimonials/Avatar.jpg";
import bg from "../../assets/images/Testimonial/bg.jpg";
import useGetQuery from "@/src/hooks/getQuery.hook";
import apiUrls from "@/src/apis/urls";
import { Swiper, SwiperSlide } from "swiper/react";
import world from "@/src/assets/images/testimonials/world.jpeg";

import { Autoplay, Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

// import required modules
const TestimonialSection = () => {
  const [updated, setUpdated] = useState([]);
  const { getQuery } = useGetQuery();
  useEffect(() => {
    const fetchedTestimonial = async () => {
      //   setLoading(true);
      await getQuery({
        url: apiUrls?.testimonial?.getTestimonials,
        onSuccess: (result) => {
          // console.log(result.data , "data")
          setUpdated((prevState) => result.data);
          //    console.log(updated , "function");
          //     setData(result?.data);
          //   setLoading(false);
        },
        onFail: (err) => {
          console.log(err);
          //    setLoading(false);
        },
      });
    };
    fetchedTestimonial();
  }, []);

  const data = [
    {
      image: Avatar,
      information:
        "The Ambit Finvest team was very clear and transparent in their communication. They patiently explained to me the various aspects of the loan documents and the Schedule of Charges so that there was no ambiguity at any point.",
      profile: "Delhi-based customer education sector",
    },
    {
      image: Avatar,
      information:
        "Having dealt with other loan providers, what impressed me the most about Ambit Finvest was the personalised attention that the Relationship Manager gave me. They went to great lengths to understand the peculiarities of my business and then structured the loan in a manner that met our specific needs.",
      profile: "Mumbai-based customer Advertising and Marketing Sector",
    },
    {
      image: Avatar,
      information:
        "The entire loan process was very smooth. The Relationship Manager understood our requirements and guided us through the whole process.",
      profile: "Delhi-based customer Industrial Equipment Sector",
    },
  ];
  const worldImage = "/world-1.jpeg";
  const worldImage2 = "/world.jpeg";
  const worldImage3 = "/India.jpeg";
  const worldImage4 = "/bg.jpg";
  const bg = "/testimonialsBgg.jpg";
  const bg2 = "/OfferingsBg.jpeg";
  return (
    <div
      className="max-h-screen max-w-screen relative pt-12  pb-4 border bg-no-repeat bg-cover"
      style={{
        backgroundImage: `url(${bg2})`,
      }}
      // style={{
      //   backgroundImage: `url(${images.TestimonialBg.src})`,
      // }}border-l-[200px] border-l-black border-b-transparent border-b-[1080px]
      // className="bg-no-repeat  bg-cover relative after:bg-black after:opacity-60 after:w-full after:h-full after:absolute after:top-0 after:left-0 z-[1]  after:z-[-1]"
    >
      {/* <div className="z-[-10] h-full w-full absolute top-0 flex">
        <div className="w-[50%] h-full bg-[#ffcc34] box-border overflow-hidden "></div>
        <div className="relative w-full h-full">
          <div
            className="absolute inset-0 w-full h-full bg-cover bg-center "
            // style={{
            //   backgroundImage: `url("${bg}")`,
            //   height: "100%",
            // }}
          >
            <div className="h-full w-full bg-gray-500/30"></div>
          </div>
          <div className="absolute overflow-hidden  inset-0 w-full h-full box-border border-l-[400px] border-l-[#ffcc34] border-b-transparent border-b-[1080px]"></div>
        </div>
      </div> */}

      <div className="max-w-7xl mx-auto px-8">
        <div className=" mx-auto">
          <h2 className="uppercase text-center text-4xl font-bold mb-3 pl-12 lg:pl-0 ">
            Clients Testimonials
          </h2>
          <p className="text-xl  text-center pl-12 lg:pl-0 mb-10 ">
            UUnleashing the power of your business! Success stories of our happy
            clients
          </p>
        </div>

        <Swiper
          slidesPerView={1}
          autoplay={{ delay: 1500, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          modules={[Autoplay, Pagination]}
          className="sm:h-[400px] h-[300px] "
          breakpoints={{
            1024: {
              slidesPerView: 3,
            },
          }}
        >
          {updated.length > 0 &&
            updated.map((item, index) => (
              <SwiperSlide key={index}>
                <TestimonialCard
                  image={item.image}
                  information={item.information}
                  profile={item.title}
                />
              </SwiperSlide>
            ))}
        </Swiper>
      </div>
    </div>
  );
};

export default TestimonialSection;
