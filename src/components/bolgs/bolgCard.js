"use client";
import React from "react";
import Button from "../button";
import { useRouter } from "next/navigation";
import { IoPersonOutline } from "react-icons/io5";
const BlogCard = ({ image, title, desc, date, id }) => {
  const router = useRouter();

  const onClickSubmit = () => {
    router.push("/apply");
  };

  return (
    <div
      onClick={() => router.push(`/blog/${id}`)}
      className="cursor-pointer h-full w-full flex justify-center items-center"
    >
      <div
        // data-aos="fade-up"
        // data-aos-duration="700"
        style={{ boxShadow: "rgba(0, 0, 0, 0.24) 0px 3px 8px" }}
        className=" overflow-hidden rounded-t-md rounded-b-xl bg-[#f5f5f5]  w-[300px] md:w-[350px]  hover:rounded-none transition-all duration-100  "
      >
        {console.log(image)}
        <div className="relative ">
          <img
            style={{ height: "200px", objectFit: "cover" }}
            className="w-full object-cover"
            src={image}
            alt=""
          />

          {/* <div className="absolute right-2 -bottom-6 h-16 w-16 border border-b-2  border-b-red-600 bg-white rounded-lg ">
          <div className="mt-2 ml-2 flex items-center justify-center">
            {date}
          </div>
        </div> */}
        </div>

        <div className=" p-5 px-8" style={{ backgroundColor: "#f5f5f5" }}>
          <div className="flex items-center justify-between mb-2  ">
            <div className="flex space-x-2 items-center  font-medium text-sm">
              <IoPersonOutline />
              <span>By Admin</span>
            </div>
            {/* <div className="text-sm">{date}</div> */}
          </div>
          <h2 className="text-[#3d3d3d] font-medium text-3xl md:text-xl">
            {title}
          </h2>
          {/* <p
          style={{ color: "#a6a6a6" }}
          className="text-[#8b8b8b] font-normal text-xl md:text-base text-justify mt-3 mb-3"
        >
          {desc}
        </p> */}
          {/* <Button
          onClick={onClickSubmit}
          title="Know More"
          classNames=" hover:scale-110"
        /> */}
          <div className="w-full  flex items-center justify-between mt-2 ">
            <div className="bg-gray-400 h-0.5 w-[150px] "></div>
            <button
              onClick={() => router.push(`/blog/${id}`)}
              className="font-semibold text-lg bg-gradient-to-r from-red-600  to-black inline-block text-transparent bg-clip-text"
            >
              Know More
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlogCard;
