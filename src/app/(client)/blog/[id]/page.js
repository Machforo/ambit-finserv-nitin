"use client";
import apiUrls from "@/src/apis/urls";
import banner from "@/src/assets/images/banner/bannerr1.jpeg";
import BackToTop from "@/src/components/BackToTop";
import NewsLetter from "@/src/components/newsLetter";
import useGetQuery from "@/src/hooks/getQuery.hook";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import "swiper/css";
import "swiper/css/pagination";
import { Autoplay, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

import { BsCalculatorFill } from "react-icons/bs";
import { IoCallOutline } from "react-icons/io5";
import { LiaUserCheckSolid } from "react-icons/lia";
import GSTBlog from "../GST/page";
import MSMEBlog from "../MSME/page";
import UdyamRegistrationBlog from "../Udyam/page";
export default function BlogDetailPage({ params }) {
  const id = params.id;
  const [blogs, setBlogs] = useState({});
  const { getQuery } = useGetQuery();
  const [allBlogs, setAllBlogs] = useState();

  useEffect(() => {
    const fetchedBlogs = async () => {
      try {
        const result = await getQuery({
          url: apiUrls?.blogs?.getAllBlogs,
        });
        setAllBlogs(result?.data);

        const filteredBlog = result.data.find((item) => item._id === id);
        setBlogs(filteredBlog);
      } catch (error) {
        console.log(error);
      }
    };
    fetchedBlogs();
  }, [id]);
  let description;
  if (id === "65c0a12bd526c16ae1ca9d9c") {
    description = <GSTBlog />;
  } else if (id === "65c0a187d526c16ae1ca9da4") {
    description = <MSMEBlog />;
  } else {
    description = <UdyamRegistrationBlog />;
  }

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
            {/* <h3 className=" md:text-3xl  font-semibold mt-10 mb-4 ml-[2rem]">
              {blogs.title}
            </h3> */}
            {/* <div className="ml-[2rem] mb-4">
              <img
                src={blogs.image}
                className="w-[599px] h-[337px] object-cover"
              />
            </div> */}
            <div className="flex flex-col lg:flex-row justify-center   items-start w-full  sm:gap-2">
              {/* <div dan
              data-aos="fade-up"
              data-aos-duration="700"
              className="w-[60%] text-lg ml-10"
            >
              {blogs?.description}
            </div> */}
              <div className="lg:w-[65%] w-[90%]  mx-[2rem] text-justify">
                {/* <img src={blogs.image} alt="" srcset="" className="mb-10 w-full h-auto" /> */}
                {description}
              </div>
              <div className="border p-4 lg:w-[25%] sm:mx-[2rem] mx-auto mt-2 sm:mt-0 w-[250px] sm:w-[40px]">
                <div
                  // data-aos="fade-up"
                  // data-aos-duration="700"
                  className=" space-y-4 py-4 rounded-md inner-blog-box"
                >
                  <div className="text-lg font-bold border-b ">Recent Post</div>
                  {allBlogs.map((item) => {
                    if (item._id !== id) {
                      return (
                        <div
                          key={item._id}
                          onClick={() => router.push(`${item._id}`)}
                          className="border-b cursor-pointer"
                        >
                          {item.title}
                        </div>
                      );
                    }
                    return null;
                  })}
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
