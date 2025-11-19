"use client";
import React, { useEffect, useState } from "react";
import BlogCard from "./bolgCard";
import Blog2 from "../../assets/images/Blog2.webp";
import Blog1 from "../../assets/images/Blog1.jpg";
import Blog3 from "../../assets/images/Blog3.jpg";
import useGetQuery from "@/src/hooks/getQuery.hook";
import apiUrls from "@/src/apis/urls";
import Button from "../button";
import { useRouter } from "next/navigation";
import { Swiper, SwiperSlide } from "swiper/react";

import { Autoplay, Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
const BlogSection = () => {
  const [blogs, setBlogs] = useState([]);
  const { getQuery } = useGetQuery();
  const router = useRouter();
  useEffect(() => {
    const fetchedBlogs = async () => {
      try {
        const result = await getQuery({
          url: apiUrls?.blogs?.getAllBlogs,
        });
        setBlogs(result.data);
      } catch (error) {
        console.log(error);
      }
    };
    fetchedBlogs();
  }, []);

  const items = [
    {
      title: "How to reduce tax outflow?",
      image: Blog2,
    },
    {
      title: "A Guide to Udyam registration",
      image: Blog1,
    },
    {
      title: "How to Improve Your CIBIL Score?",
      image: Blog3,
    },
  ];

  return (
    <div id="blog" className="mt-8  bg-white ">
      <h2 className="uppercase text-5xl font-bold text-center text-[rgb(0,0,0)] mb-8">
        BLOGS
      </h2>

      <div className="max-w-6xl mx-auto">
        <Swiper
          
          slidesPerView={1}
          autoplay={{ delay: 1500, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          modules={[Autoplay, Pagination]}
          className="h-[500px] md:h-[520px]"
          breakpoints={{
            1024: {
              slidesPerView: 3,
            },
          }}
        >
          {blogs?.slice(0, 3).map((item, index) => (
            <SwiperSlide key={index}>
              <BlogCard
                key={item._id}
                id={item._id}
                image={item.image}
                title={item.title}
                desc={item.description}
                date={item.date}
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      <button
        type="button"
        onClick={() => {
          router.push("/blog");
        }}
        className={`bg-[#f30402] z-50 mt-4 !cursor-pointer !mx-auto  rounded-md px-4 py-1.5 text-white font-semibold flex items-center gap-2 `}
      >
        See More
      </button>
    </div>
  );
};

export default BlogSection;
