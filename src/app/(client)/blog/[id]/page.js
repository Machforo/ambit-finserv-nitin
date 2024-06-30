"use client";
import React, { useEffect, useState } from "react";
import banner from "@/src/assets/images/banner/bannerr1.jpeg";
import banner1 from "@/src/assets/images/banner/secondbanner.jpeg";
import banner2 from "@/src/assets/images/banner/bannerr3.jpeg";
import HeroSection from "@/src/components/heroSection";
import BackToTop from "@/src/components/BackToTop";
import ChatWithUs from "@/src/components/ChatWithUs";
import useGetQuery from "@/src/hooks/getQuery.hook";
import apiUrls from "@/src/apis/urls";
import NewsLetter from "@/src/components/newsLetter";
import { Swiper, SwiperSlide } from "swiper/react";
import { useRouter } from "next/navigation";
import "swiper/css";
import "swiper/css/pagination";
import { Pagination, Autoplay } from "swiper/modules";
import { images } from "@/src/assets/images";

import { IoDocumentTextOutline } from "react-icons/io5";
import { IoCallOutline } from "react-icons/io5";
import { BsCalculatorFill } from "react-icons/bs";
import { LiaUserCheckSolid } from "react-icons/lia";
import { FaWhatsapp } from "react-icons/fa";
import Image from "next/image";
import classes from "./hero.module.css";
import First from "@/src/assets/images/heroIcons/quickk.png";
import second from "@/src/assets/images/heroIcons/minimum.png";
import third from "@/src/assets/images/heroIcons/attRates.png";
import Button from "@/src/components/button";
export default function BlogDetailPage({ params }) {
  const id = params.id;
  const [blogs, setBlogs] = useState({});
  const { getQuery } = useGetQuery();

  useEffect(() => {
    const fetchedBlogs = async () => {
      try {
        const result = await getQuery({
          url: apiUrls?.blogs?.getAllBlogs,
        });

        const filteredBlog = result.data.find((item) => item._id === id);
        setBlogs(filteredBlog);
      } catch (error) {
        console.log(error);
      }
    };
    fetchedBlogs();
  }, [id]);

  const sliderImages = [
    {
      image: banner,
      heading1: "Achieve Your Milestones",
      heading2: "with Our Business Loans",
    },
    // {
    //   image: banner1,
    //   heading1: "Scale Up Your Business",
    //   heading2: "Amplify Your Profit",
    // },
    // {
    //   image: banner2,
    //   heading1: "Scale Up Your Business",
    //   heading2: "Amplify Your Profit",
    // },
  ];
  const [firstIcon, setFirstIcon] = useState(false);
  const [secondIcon, setSecondIcon] = useState(false);
  const [thirdIcon, setThirdIcon] = useState(false);
  const [call, setCall] = useState(false);
  const [eligibility, setEligibility] = useState(false);
  const [contact, setContact] = useState(false);
  const router = useRouter();
  const onClickSubmit = () => {
    router.push("/apply");
  };
  return (
    <div className="w-screen">
      {/* */}
      <BackToTop />
      {/* <HeroSection sliderImages={sliderImages} /> */}
      {Object.keys(blogs).length > 0 && (
        // Render blog only if it's not empty
        <>
          <div className="overflow-y-visible relative md:pt-[114px] pt-[70px]">
            <Swiper
              autoplay={{
                delay: 3000,
                disableOnInteraction: false,
              }}
              loop={true}
              pagination={{
                clickable: true,
                renderBullet: function (index, className) {
                  return `<span class="${className}   " style="background-color: #FFFFFF "></span>`;
                },
              }}
              modules={[Pagination, Autoplay]}
              slidesPerView={1}
            >
              {sliderImages.map((item, index) => (
                <SwiperSlide key={index}>
                  <div
                    // style={{
                    //   backgroundImage: `url(${item.src})`,
                    //   objectFit: 'contain',
                    // }}
                    className={`pt-20 sm:pb-10 pb-4  w-screen flex items-center relative overflow-hidden after:bg-black after:opacity-30 md:h-96 h-[22rem]`}
                  >
                    <div className="absolute top-0 left-0 w-full bg-gradient-to-r  from-[#722e3e]/80 via-[#f68c28]/80 to-white/80 h-full z-10  inset-0 "></div>

                    <div className="absolute top-0 left-0 w-full h-[20rem]">
                      <img
                        className=" w-screen object-cover h-[28rem]"
                        src={blogs.image}
                        alt="image"
                      />
                    </div>
                    <div className="z-[20] w-[500px]  md:-mt-50 ml-8 text-white text-[2rem] font-bold">
                      {blogs.title}
                    </div>
                  </div>
                </SwiperSlide>
              ))}
              {/* <SwiperSlide>
          <div
            // style={{
            //   backgroundImage: `url(${item.src})`,
            //   objectFit: 'contain',
            // }}
            className={`h-[35rem] md:h-[32rem]  lg:h-[40rem] xl:h-[45rem] w-full bg-no-repeat bg-cover lg:bg-cover md:px-[20px] pl-10 flex items-center after:bg-black after:absolute after:top-0 after:left-0 after:w-full after:h-full after:opacity-30 relative`}
          >
            <div className="absolute top-0 left-0 w-full h-[32rem] md:h-[45rem]  lg:h-[40rem] xl:h-[50rem] md:-mt-[4rem]">
              <img
                className="w-full h-full object-cover"
                src={sliderImages[0].src}
                alt=""
              />
            </div>
            <div className="z-[1] lg:mt-4 text-white">
              <p className=" font-medium text-lg sm:text-xl">
                Ambit Finvest is an RBI registered NBFC
              </p>
              <h1 className="sm:font-bold font-medium md:text-2xl lg:text-3xl xl:text-5xl mt-4 sm:mt-4 mb-4 sm:mb-8">
                Achieve Your Milestones <br /> with Our Business Loans
              </h1>
              <div className="flex lg:flex-row flex-col lg:items-center gap-4">
                <div className="flex items-center gap-2">
                  <div className="border  w-10 h-10 sm:w-[42px] sm:h-[42px] rounded-full hover:scale-105 hover:bg-black hover:border-[#FFD700] cursor-pointer flex justify-center items-center">
                    <Image
                      src={First}
                      height={28}
                      width={28}
                      className="object-cover "
                    />
                  </div>
                  <span className=" font-medium text-md">
                    Quick
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="border w-10 h-10 sm:w-[42px] sm:h-[42px] rounded-full hover:scale-105 hover:bg-black hover:border-[#FFD700] cursor-pointer flex justify-center items-center">
                    <Image
                      src={second}
                      height={28}
                      width={28}
                      className="object-cover "
                    />
                  </div>
                  <span className=" font-medium text-md">
                    Minimal Paperwork
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="border  w-10 h-10 sm:w-[42px] sm:h-[42px] rounded-full hover:scale-105 hover:bg-black hover:border-[#FFD700] cursor-pointer flex justify-center items-center">
                    <Image
                      src={third}
                      height={28}
                      width={28}
                      className="object-cover  "
                     
                    />
                  </div>
                  <span className=" font-medium text-md">
                    Affordable Interest Rate
                  </span>
                </div>
              </div>
              <Button
                containerStyle={{ marginTop: "1.5rem" }}
                onClick={onClickSubmit}
                classNames="hover:scale-105 "
              />
            </div>
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div
            // style={{
            //   backgroundImage: `url(${item.src})`,
            //   objectFit: 'contain',
            // }}
            className={`h-[35rem] md:h-[32rem]  lg:h-[40rem] xl:h-[45rem] w-full bg-no-repeat bg-cover lg:bg-cover md:px-[20px] pl-10 flex items-center after:bg-black after:absolute after:top-0 after:left-0 after:w-full after:h-full after:opacity-30 relative`}
          >
            <div className="absolute top-0 left-0 w-full h-[32rem] md:h-[45rem]  lg:h-[40rem] xl:h-[50rem] md:-mt-[4rem]">
              <img
                className="w-full h-full object-cover"
                src={sliderImages[1].src}
                alt=""
              />
            </div>
            <div className="z-[1] lg:mt-4">
              <p className="text-white font-medium text-lg sm:text-xl">
                Ambit Finvest is an RBI registered NBFC
              </p>
              <h1 className="sm:font-bold font-medium md:text-2xl lg:text-3xl xl:text-5xl text-[#FFFFFF] mt-4 sm:mt-4 mb-4 sm:mb-8">
                Achieve Your Milestones <br /> with Our Business Loans
              </h1>
              <div className="flex lg:flex-row flex-col lg:items-center gap-4">
                <div className="flex items-center gap-2">
                  <div className="border w-10 h-10 sm:w-[42px] sm:h-[42px] rounded-full hover:scale-105 hover:bg-black hover:border-[#FFD700] cursor-pointer flex justify-center items-center">
                    <Image
                      src={First}
                      height={28}
                      width={28}
                      className="object-cover "
                    />
                  </div>
                  <span className="text-[#FFFFFF] font-medium text-md">
                    Quick
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="border w-10 h-10 sm:w-[42px] sm:h-[42px] rounded-full hover:scale-105 hover:bg-black hover:border-[#FFD700] cursor-pointer flex justify-center items-center">
                    <Image
                      src={second}
                      height={28}
                      width={28}
                      className="object-cover "
                    />
                  </div>
                  <span className="text-[#FFFFFF] font-medium text-md">
                    Minimal Paperwork
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="border w-10 h-10 sm:w-[42px] sm:h-[42px] rounded-full hover:scale-105 hover:bg-black hover:border-[#FFD700] cursor-pointer flex justify-center items-center">
                    <Image
                      src={third}
                      height={28}
                      width={28}
                      className="object-cover "
                    />
                  </div>
                  <span className="text-[#FFFFFF] font-medium text-md">
                    Affordable Interest Rate
                  </span>
                </div>
              </div>
              <Button
                containerStyle={{ marginTop: "1.5rem" }}
                onClick={onClickSubmit}
                classNames="hover:scale-105 "
              />
            </div>
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div
            // style={{
            //   backgroundImage: `url(${item.src})`,
            //   objectFit: 'contain',
            // }}
            className={`h-[35rem] md:h-[32rem]  lg:h-[40rem] xl:h-[45rem] w-full bg-no-repeat bg-cover lg:bg-cover md:px-[20px] pl-10 flex items-center after:bg-black after:absolute after:top-0 after:left-0 after:w-full after:h-full after:opacity-30 relative`}
          >
            <div className="absolute top-0 left-0 w-full h-[32rem] md:h-[45rem]  lg:h-[40rem] xl:h-[50rem] md:-mt-[4rem]">
              <img
                className="w-full h-full object-cover"
                src={sliderImages[2].src}
                alt=""
              />
            </div>
            <div className="z-[1] lg:mt-4">
              <p className="text-white font-medium text-lg sm:text-xl">
                Ambit Finvest is an RBI registered NBFC
              </p>
              <h1 className="sm:font-bold font-medium md:text-2xl lg:text-3xl xl:text-5xl text-[#FFFFFF] mt-4 sm:mt-4 mb-4 sm:mb-8">
                Achieve Your Milestones <br /> with Our Business Loans
              </h1>
              <div className="flex lg:flex-row flex-col lg:items-center gap-4">
                <div className="flex items-center gap-2">
                  <div className="border w-10 h-10 sm:w-[42px] sm:h-[42px] rounded-full hover:scale-105 hover:bg-black hover:border-[#FFD700] cursor-pointer flex justify-center items-center">
                    <Image
                      src={First}
                      height={28}
                      width={28}
                      className="object-cover "
                    />
                  </div>
                  <span className="text-[#FFFFFF] font-medium text-md">
                    Quick
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="border w-10 h-10 sm:w-[42px] sm:h-[42px] rounded-full hover:scale-105 hover:bg-black hover:border-[#FFD700] cursor-pointer flex justify-center items-center">
                    <Image
                      src={second}
                      height={28}
                      width={28}
                      className="object-cover "
                    />
                  </div>
                  <span className="text-[#FFFFFF] font-medium text-md">
                    Minimal Paperwork
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="border w-10 h-10 sm:w-[42px] sm:h-[42px] rounded-full hover:scale-105 hover:bg-black hover:border-[#FFD700] cursor-pointer flex justify-center items-center">
                    <Image
                      src={third}
                      height={28}
                      width={28}
                      className="object-cover "
                    />
                  </div>
                  <span className="text-[#FFFFFF] font-medium text-md">
                    Affordable Interest Rate
                  </span>
                </div>
              </div>
              <Button
                containerStyle={{ marginTop: "1.5rem" }}
                onClick={onClickSubmit}
                classNames="hover:scale-105 "
              />
            </div>
          </div>
        </SwiperSlide> */}
            </Swiper>

            <div className="hidden fixed top-[50%] -translate-y-[30%] right-1 z-[2] lg:flex lg:flex-col items-end gap-y-3 text-black">
              <div
                className={`flex  h-10 items-center justify-between gap-1 cursor-pointer ${
                  call && " "
                } `}
              >
                <div
                  className={`relative -right-[50px] text-md font-bold  pr-6     pl-3 ${
                    call
                      ? "-translate-x-[40px] duration-700 bg-white w-56 h-[40px] bg-opacity-70 rounded-xl "
                      : ""
                  }`}
                >
                  <div
                    className={`${
                      !call && "hidden"
                    } flex flex-col justify-center   `}
                  >
                    <div className="text-sm">Loan Enquiry</div>
                    <div className="h-[1px] bg-black w-48"></div>
                    <div className="text-sm">+919015790157</div>
                  </div>
                </div>
                <div
                  onMouseEnter={() => setCall(true)}
                  onMouseLeave={() => setCall(false)}
                  className="border-[1px] border-red-500 bg-white rounded-xl z-10  px-2 py-2 "
                >
                  <IoCallOutline color="red" size={25} />
                </div>
              </div>
              <div
                className={`flex  h-10 items-center justify-between gap-1 cursor-pointer ${
                  eligibility && ""
                } `}
              >
                <div
                  className={`relative -right-[50px] text-md font-bold py-1 flex items-center    pl-3 ${
                    eligibility
                      ? "-translate-x-[40px] duration-700 h-[40px] w-56 bg-white bg-opacity-70 rounded-xl "
                      : ""
                  }`}
                >
                  <div className={`${!eligibility && "hidden"}  text-sm `}>
                    Check Your Loan Eligibility
                  </div>
                </div>
                <div
                  onMouseEnter={() => setEligibility(true)}
                  onMouseLeave={() => setEligibility(false)}
                  className="border-[1px] border-red-500 bg-white rounded-xl z-10  px-2 py-2 "
                >
                  <BsCalculatorFill color="red" size={25} />
                </div>
              </div>
              <div
                className={`flex  h-10 items-center justify-between gap-1 cursor-pointer ${
                  contact && " "
                } `}
              >
                <div
                  className={`relative -right-[50px] text-md font-bold py-1 flex  items-center    pl-3 ${
                    contact
                      ? "-translate-x-[40px] duration-700 h-[40px] w-56 bg-white bg-opacity-70 rounded-xl "
                      : ""
                  }`}
                >
                  {/* info.retail@ambit.co */}
                  <div className={`${!contact && "hidden"} flex flex-col  `}>
                    <div className="flex items-center text-sm ">
                      Customer Service
                    </div>
                    <div className="h-[1px] bg-black w-40"></div>
                    <div className="text-sm">+919115998000</div>
                  </div>
                </div>
                <div
                  onMouseEnter={() => setContact(true)}
                  onMouseLeave={() => setContact(false)}
                  className="border-[1px] border-red-500 bg-white rounded-xl z-10  px-2 py-2 "
                >
                  <LiaUserCheckSolid color="red" size={25} />
                </div>
              </div>
            </div>

            <div className="hidden fixed top-[50%] right-1 z-[2]  items-end gap-y-1 text-black">
              <div className="flex hover:-translate-x-[200px] duration-700 cursor-pointer w-60 h-10 relative -right-[200px] group hover:bg-slate-400 hover:bg-opacity-30 hover:rounded-xl items-center justify-between gap-1">
                <div className="hidden group-hover:inline text-md font-bold   pl-1">
                  +919115998000
                </div>
                <div className="border-[1px] border-red-500 bg-white rounded-xl  px-2 py-2 ">
                  <IoCallOutline color="red" size={20} />
                </div>
                {/* <div className="hidden group-hover:block font-semibold">
            +919115998000
          </div> */}
              </div>
              <div className="flex hover:-translate-x-[200px] duration-700 cursor-pointer w-60 h-10 relative -right-[200px] group hover:bg-slate-400 hover:bg-opacity-30 hover:rounded-xl items-center justify-between">
                <div className="hidden group-hover:inline text-md font-bold  pl-1">
                  Check Eligibility
                </div>
                <div className="border-[1px] border-red-500 bg-white rounded-xl px-2 py-2 ">
                  <BsCalculatorFill color="red" size={20} />
                </div>
                {/* <div className="hidden group-hover:block font-semibold ">
            +919115998000
          </div> */}
              </div>
              <div className="flex hover:-translate-x-[200px] duration-700 cursor-pointer w-60 h-10 relative -right-[200px] group hover:bg-slate-400 hover:bg-opacity-30 hover:rounded-xl items-center justify-between">
                <div className="hidden group-hover:inline text-md font-bold   pl-1">
                  info.retail@ambit.co
                </div>
                <div className="border-[1px] border-red-500 bg-white rounded-xl px-2 py-2 ">
                  <LiaUserCheckSolid color="red" size={20} />
                </div>
                {/* <div className="hidden group-hover:block font-semibold ">
            info.retail@ambit.co
          </div> */}
              </div>

              {/* <div className="border-[1px] border-red-500 bg-white rounded-2xl px-2 py-2 mt-1 cursor-pointer">
          <BsCalculatorFill color="red" size={20} />
        </div>
        <div className="border-[1px] border-red-500 bg-white rounded-2xl px-2 py-2 mt-1 cursor-pointer">
          <LiaUserCheckSolid color="red" size={20} />
        </div> */}
            </div>
          </div>
          <div className=" max-w-7xl  my-10 mx-2 sm:mx-auto">
            <div
              // data-aos="fade-up"
              // data-aos-duration="700"
              className="md:ml-[0px] ml-10 mb-4 text-lg font-medium text-gray-400"
            >
              {blogs.date}
            </div>
            <h3 className=" md:text-3xl  font-semibold mt-10 mb-4 ml-[2rem]">
              {blogs.title}
            </h3>
            {/* <div className="ml-[2rem] mb-4">
              <img
                src={blogs.image}
                className="w-[599px] h-[337px] object-cover"
              />
            </div> */}
            <div className="flex flex-col lg:flex-row justify-center lg:justify-between  items-start w-full sm:space-x-4 sm:gap-10">
              {/* <div dan
              data-aos="fade-up"
              data-aos-duration="700"
              className="w-[60%] text-lg ml-10"
            >
              {blogs?.description}
            </div> */}
              <div className="lg:w-[65%] w-[90%]  mx-[2rem]">
                {/* <img src={blogs.image} alt="" srcset="" className="mb-10 w-full h-auto" /> */}
                <div
                  className=" text-lg text-justify"
                  dangerouslySetInnerHTML={{ __html: blogs?.description }}
                />
              </div>
              <div className="lg:w-[25%] sm:mx-[2rem] mx-auto mt-2 sm:mt-0 w-[250px] sm:w-400px">
                <div
                  // data-aos="fade-up"
                  // data-aos-duration="700"
                  className="bg-gray-200 space-y-2 py-4 rounded-md inner-blog-box"
                >
                  <h1 className="text-4xl font-semibold ml-4">Category</h1>
                  <div className=" border-gray-300 border-[3px] ml-4  w-[90%]  rounded-xl flex items-center justify-center text-2xl h-12 font-medium">
                    Vyapar Loan
                  </div>
                  <div className=" border-gray-300 border-[3px] ml-4 w-[90%]  rounded-xl flex items-center justify-center text-2xl h-12 font-medium">
                    Udyam Loan
                  </div>
                  <div className=" border-gray-300 border-[3px] ml-4 w-[90%]  rounded-xl flex items-center justify-center text-2xl h-12 font-medium">
                    Parivahan Loan
                  </div>
                  <div className=" border-gray-300 border-[3px] ml-4 w-[90%]  rounded-xl flex items-center justify-center text-2xl h-12 font-medium">
                    Check Eligibility
                  </div>
                  <div className=" border-gray-300 border-[3px] ml-4 w-[90%]  rounded-xl flex items-center justify-center text-2xl h-12 font-medium">
                    All
                  </div>
                </div>
                <div>
                  {/* <div
                  data-aos="fade-up"
                  data-aos-duration="700"
                  className="bg-gray-200 text-gray-600 space-y-2 py-4 rounded-md mt-10"
                >
                  <h1 className="text-4xl font-semibold ml-4 text-black">
                    Popular Blogs
                  </h1>
                  <div className="ml-4 text-[18px] ">
                    Lorem ipsum dolor, sit amet consectetur adipisicing elit.
                  </div>
                  <div className="w-[90%] rounded-lg ml-4 h-1 bg-gray-400"></div>
                  <div className="ml-4 text-[18px]">
                    Lorem ipsum dolor, sit amet consectetur adipisicing elit.
                  </div>
                  <div className="w-[90%] rounded-lg ml-4 h-1 bg-gray-400"></div>

                  <div className="ml-4 text-[18px]">
                    Lorem ipsum dolor, sit amet consectetur adipisicing elit.
                  </div>
                  <div className="w-[90%] rounded-lg ml-4 h-1 bg-gray-400"></div>
                  <Button classNames="ml-4 !mt-4" />
                </div> */}
                </div>
              </div>
            </div>
          </div>
        </>
      )}
      <NewsLetter />
    </div>
  );
}
