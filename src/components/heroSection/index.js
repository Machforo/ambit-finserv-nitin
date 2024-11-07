"use client";
import udayam from "@/src/assets/images/OfferIcons/Offers/udyamu.png";
import parivahans from "@/src/assets/images/OfferIcons/Offers/privhn-loan1.png";
import paricom from "@/src/assets/images/ucl.png";
import nbfcb from "@/src/assets/images/nl.png";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { BsCalculatorFill } from "react-icons/bs";
import { IoCallOutline } from "react-icons/io5";
import { LiaUserCheckSolid } from "react-icons/lia";
import { RxCross2 } from "react-icons/rx";
import Modal from "react-modal";
import "swiper/css";
import "swiper/css/pagination";
import { Autoplay, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import third from "../../assets/images/heroIcons/attRates.png";
import second from "../../assets/images/heroIcons/minimum.png";
import First from "../../assets/images/heroIcons/quickk.png";
import Button from "../button";
import Link from "next/link";

function HeroSection({
  sliderImages = [],
  visible = true,
  link = "/apply",
  nbfc = true,
  buttonVisible = true,
  parivahan = false,
  logo1,
  logo2,
  logo3,
  showButtonForEmi = false,
}) {
  const [call, setCall] = useState(false);
  const [eligibility, setEligibility] = useState(false);
  const [contact, setContact] = useState(false);
  const router = useRouter();
  const [isOpenModal, setOpenModal] = useState(false);
  const customStyles = {
    content: {
      top: "50%",
      left: "50%",
      right: "auto",
      bottom: "auto",
      marginRight: "-50%",
      transform: "translate(-50%, -50%)",
      padding: 0,
      width: "500px",
      height: "300px",
      zIndex: 50,
    },
    overlay: {
      zIndex: 50,
    },
  };
  const onClickSubmit = () => {
    router.push(link);
  };

  return (
    <div className="overflow-y-visible relative md:pt-[115px] pt-[100px]">
      <Swiper
        autoplay={{
          delay: 10000,
          disableOnInteraction: true,
        }}
        loop={true}
        pagination={{
          clickable: true,
          renderBullet: function (index, className) {
            return `<span className="${className}   " style="background-color: #FFFFFF "></span>`;
          },
        }}
        modules={[Pagination, Autoplay]}
        slidesPerView={1}
        className=""
      >
        {sliderImages.map((item, index) => {
          return (
            <SwiperSlide key={index}>
              <div
                className={`pt-20 sm:pb-10 pb-4  ${
                  visible && "h-48 md:h-96"
                }   w-screen flex items-center relative overflow-hidden after:bg-black after:opacity-30 ${
                  !visible && "md:h-96 h-48"
                }`}
              >
                <div className="absolute top-0 left-0 w-full">
                  <Image
                    className={` w-screen  ${
                      item?.image?.src ===
                      "/_next/static/media/finvest-advisory.1d4a602c.jpg"
                        ? "object-contain md:h-[21rem] h-48"
                        : "object-cover md:h-96 h-48"
                    }      ${!visible && "md:h-96 h-48"} ${
                      visible && "h-48 md:h-96"
                    } `}
                    src={item?.image}
                    alt={item.alt || "Image"}
                    title={item.title || ""}
                  />
                </div>
                {item?.showKeys !== false && (
                  <div className="z-[1] -mt-[47px] sm:-mt-14 md:-mt-10 ml-8 md:ml-16 text-white">
                    {nbfc && (
                      <div className="flex items-center mt-4">
                        <Image
                          style={{ filter: "invert(100%)" }}
                          src={nbfcb}
                          className="h-6 w-6 md:w-8 md:h-8"
                          alt="nbfc"
                        />
                        <p className="ml-2 font-normal  text-base sm:text-xl">
                          {item.heading2 === ""
                            ? ""
                            : "Ambit Finvest is an RBI registered NBFC"}
                        </p>
                      </div>
                    )}

                    <h2 className="sm:font-bold font-medium text-lg md:text-2xl lg:text-3xl xl:text-5xl mt-1 sm:mt-4 mb-1 sm:mb-8">
                      {item.heading1} <br /> {item.heading2}
                    </h2>
                    {visible && (
                      <div>
                        <div className="hidden md:flex lg:flex-row flex-col lg:items-center gap-4">
                          <div className="flex items-center gap-2">
                            <div className="border  w-10 h-10 sm:w-[42px] sm:h-[42px] rounded-full hover:scale-105 hover:bg-[#722e3e] hover:border-[#FFD700] cursor-pointer flex justify-center items-center">
                              <Image
                                alt="Logo"
                                src={logo1 ? logo1 : First}
                                height={28}
                                width={28}
                                className="object-cover"
                              />
                            </div>
                            <span className=" font-medium text-md">
                              {item?.text1 || "Quick"}
                            </span>
                          </div>
                          <div className="flex items-center gap-2">
                            <div className="border w-10 h-10 sm:w-[42px] sm:h-[42px] rounded-full hover:scale-105 hover:bg-[#722e3e] hover:border-[#FFD700] cursor-pointer flex justify-center items-center">
                              <Image
                                alt="Logo"
                                src={logo2 ? logo2 : second}
                                height={28}
                                width={28}
                                className="object-cover "
                              />
                            </div>

                            <span className=" font-medium text-md">
                              {item?.text2 || "Easy"}
                            </span>
                          </div>
                          <div className="flex items-center gap-2">
                            <div className="border  w-10 h-10 sm:w-[42px] sm:h-[42px] rounded-full hover:scale-105 hover:bg-[#722e3e] hover:border-[#FFD700] cursor-pointer flex justify-center items-center">
                              <Image
                                alt="Logo"
                                src={logo3 ? logo3 : third}
                                height={45}
                                width={45}
                                className="object-cover  "
                              />
                            </div>
                            <span className=" font-medium text-md">
                              {item?.text3 || "Affordable"}
                            </span>
                          </div>
                        </div>
                        {buttonVisible && !parivahan && (
                          <Button
                            onClick={onClickSubmit}
                            classNames="hover:scale-110 scale-110 !px-6 !py-2  md:scale-100 md:hover:scale-105 mt-4 sm:mt-[1.5rem] "
                          />
                        )}
                        {parivahan && (
                          <Button
                            onClick={() => setOpenModal((prev) => !prev)}
                            classNames="hover:scale-110 scale-110 !px-6 !py-2  md:scale-100 md:hover:scale-105 mt-4 sm:mt-[1.5rem] "
                          />
                        )}
                      </div>
                    )}
                     {showButtonForEmi && (
                    <Button
                      title="Pay EMI"
                      onClick={onClickSubmit}
                      classNames="hover:scale-110 scale-110 !px-6 !py-2  md:scale-100 md:hover:scale-105 mt-4 sm:mt-[1.5rem] "
                    />
                  )}
                  </div>
                )}
              </div>
            </SwiperSlide>
          );
        })}
        <Modal
          isOpen={isOpenModal}
          onRequestClose={() => setOpenModal(false)}
          style={customStyles}
        >
          <button
            className=" absolute top-1 right-0 w-[30px] h-[30px]"
            style={{ color: "black" }}
            onClick={() => setOpenModal(false)}
          >
            <RxCross2 size={24} />
          </button>
          <div className="z-20 flex justify-center items-center space-x-16 w-full h-full">
            <Link
              href="/apply/parivahan/used-commercial-vehicle-loan"
              className="h-36 w-40 hover:scale-110 duration-300 hover:rounded-none cursor-pointer flex flex-col justify-center items-center bg-gradient-to-r to-[#f68c28] from-[#722e3e] !text-white rounded-md"
            >
              <Image
                src={paricom}
                className="h-16 w-16 "
                alt="used-commercial-vehicle-loan"
              />
              <div className="text-center">Used Commercial Vehicle Loan</div>
            </Link>
            <Link
              href="/apply/parivahan/used-car-loan"
              className="h-36 w-40 hover:scale-110 duration-300 hover:rounded-none cursor-pointer flex flex-col justify-center items-center bg-gradient-to-r to-[#f68c28] from-[#722e3e] !text-white rounded-md"
            >
              <Image
                src={parivahans}
                style={{ filter: "invert(100%)" }}
                className="h-16 w-16 "
                alt="used-car-loan"
              />
              <div className="text-center">Used Car Loan</div>
            </Link>
          </div>
        </Modal>
        {/* <SwiperSlide>
          <div
            // style={{
            //   backgroundImage: `url(${item.src})`,
            //   objectFit: 'contain',
            // }}
            className={`h-[35rem] md:h-[32rem]  lg:h-[40rem] xl:h-[45rem] w-full bg-no-repeat bg-cover lg:bg-cover md:px-[20px] pl-10 flex items-center after:bg-black after:absolute after:top-0 after:left-0 after:w-full after:h-full after:opacity-30 relative`}
          >
            <div className="absolute top-0 left-0 w-full h-[32rem] md:h-[45rem]  lg:h-[40rem] xl:h-[50rem] md:-mt-[4rem]">
              <Image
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
                    <Image alt="Logo" 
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
                    <Image alt="Logo" 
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
                    <Image alt="Logo" 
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
              <Image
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
                    <Image alt="Logo" 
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
                    <Image alt="Logo" 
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
                    <Image alt="Logo" 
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
              <Image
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
                    <Image alt="Logo" 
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
                    <Image alt="Logo" 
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
                    <Image alt="Logo" 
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
              className={`${!call && "hidden"} flex flex-col justify-center   `}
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
            <BsCalculatorFill
              color="red"
              size={25}
              onClick={() => {
                router.push("/#loanCalculator").then(() => {
                  const headerOffset = 220;
                  const section = document.getElementById("loanCalculator");
                  if (section) {
                    const elementPosition = section.getBoundingClientRect().top;
                    const offsetPosition =
                      elementPosition + window.pageYOffset - headerOffset;
                    window.scrollTo({
                      top: offsetPosition,
                      behavior: "smooth",
                    });
                  }
                });
              }}
            />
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
              <div className="flex items-center text-sm ">Customer Service</div>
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
  );
}

export default HeroSection;
