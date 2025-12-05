"use client";
import Image from "next/image";
import React, { useState } from "react";
import OfferCard from "../offerCard";
import vyapar from "../../assets/images/OfferIcons/Offers/vyapar-loan.png";
import udayam from "../../assets/images/OfferIcons/Offers/udyamu.png";
import parivahan from "../../assets/images/truck.png";
import paricom from "@/src/assets/images/ucl.png";
import First from "../../assets/images/OfferIcons/vyapar-loan.png";
import Second from "../../assets/images/OfferIcons/udyam.png";
import Third from "../../assets/images/OfferIcons/privhn-loan.png";
import { RxCross2 } from "react-icons/rx";
import Modal from "react-modal";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";

import { Autoplay, Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

import { useRouter } from "next/navigation";
const Offer = () => {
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

  const router = useRouter();
  const card = [
    {
      title: "Secured Business Loan",
      subTitle: "Vyapar Loan",
      content:
        "Expand your business and unlock its true potential. Loans up to ₹3 crores",
      navigate: "/secured-business-loan",
      onCardClick: () => {
        router.push("/secured-business-loan");
      },
      onApplyClick: () => {
        router.push("/apply/secured-business-loan");
      },
      onLearnClick: () => {},
      onloadIcons: () => {
        return (
          <Image
            className=""
            src={vyapar}
            height={100}
            width={100}
            alt="first"
            style={{ filter: "invert(100%)" }}
          />
        );
      },
      onloadHover: () => {
        return (
          <Image
            className="p-0"
            src={First}
            height={120}
            width={120}
            alt="first"
          />
        );
      },
    },
    {
      title: "Unsecured Business Loan",
      subTitle: "Udyam Loan",
      navigate: "/unsecured-business-loan",

      content:
        "Power your business and multiply your profits. Loans up to ₹50 lakhs",

      onApplyClick: () => {
        router.push("/apply/unsecured-business-loan");
      },
      onLearnClick: () => {},
      onloadIcons: () => {
        return (
          <Image src={udayam} height={80} width={80} alt="first" className="" />
        );
      },
      onloadHover: () => {
        return (
          <Image
            className="p-0"
            src={Second}
            height={120}
            width={120}
            alt="first"
          />
        );
      },
    },
    {
      title: "Used Vehicle Loan",
      subTitle: "Parivahan Loan",
      content: "Drive your dream car or expand your fleet with quick loans.",
      navigate: "/used-commercial-vehicle-loan",
      onApplyClick: () => {
        setOpenModal(true);
      },
      onLearnClick: () => {},
      onloadIcons: () => {
        return (
          <Image
            className=""
            src={parivahan}
            height={80}
            width={80}
            alt="first"
          />
        );
      },
      onloadHover: () => {
        return (
          <Image
            className="p-0 scale-75 md:scale-100"
            src={Third}
            height={120}
            width={120}
            alt="first"
          />
        );
      },
    },
  ];
  const offering = "/Offering.jpeg";
  const bg1 = "/Award1.jpeg";
  const bg2 = "/OfferingsBg.jpeg";
  return (
    <div
      id="ourofferings" // Added ID here to enable anchor linking
      // data-aos="fade-up"
      // data-aos-duration="700"
      className="offering text-center pt-0  bg-cover bg-no-repeat "
      style={{
        backgroundImage: `url("${bg2}")`,
      }}
    >
      {/* <h2 className="uppercase text-5xl md:text-5xl font-bold text-center text-[rgb(0,0,0)] mb-8">
        Our Offerings
      </h2>
      <p className="max-w-3xl mx-auto text-xl  px-8 mb-12">
        Committed to empowering you and your business, we have a diverse range
        of flexible business loan products tailored to meet your needs.
      </p> */}
      <div className=" py-4 ">
        <div className="flex flex-col items-center">
          <h2 className="uppercase text-5xl md:text-5xl font-bold text-center text-[rgb(0,0,0)] mb-8">
            OUR OFFERINGS
          </h2>
          <p className="max-w-3xl mx-auto text-xl text-center px-8 mb-2">
            Committed to empowering you and your business, we have a diverse
            range of flexible business loan products tailored to meet your
            needs.
          </p>
        </div>
        <div className=" max-w-6xl  mx-auto">
          <Swiper
            slidesPerView={1}
            autoplay={{ delay: 1500, disableOnInteraction: false }}
            pagination={{ clickable: true }}
            modules={[Autoplay, Pagination]}
            className="md:h-96 h-[280px] "
            breakpoints={{
              1024: {
                slidesPerView: 3,
              },
            }}
          >
            {card?.map((item, index) => (
              <SwiperSlide key={index}>
                <OfferCard
                  key={item.title}
                  title={item.title}
                  subTitle={item.subTitle}
                  content={item.content}
                  navigate={item.navigate}
                  onloadIcons={item.onloadIcons()}
                  onloadHover={item.onloadHover()}
                  onApplyClick={item?.onApplyClick}
                />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
      <Modal
        isOpen={isOpenModal}
        onRequestClose={() => setOpenModal(false)}
        style={customStyles}
      >
        <button
          className="absolute top-1 z-50 right-0 w-[30px] h-[30px]"
          style={{ color: "black" }}
          onClick={() => setOpenModal(false)}
        >
          <RxCross2 size={24} />
        </button>
        <div className="flex justify-center items-center space-x-16 w-full h-full">
          <Link
            href="/apply/parivahan/used-commercial-vehicle-loan"
            className="h-36 w-40 hover:scale-110 duration-300 hover:rounded-none cursor-pointer flex flex-col justify-center items-center bg-gradient-to-r to-[#f68c28] from-[#722e3e] !text-white rounded-md"
          >
            <img src={paricom.src} className="h-16 w-16 " />
            <div className="text-center">Used Commercial Vehicle Loan</div>
          </Link>
          <Link
            href="/apply/parivahan/used-car-loan"
            className="h-36 w-40 hover:scale-110 duration-300 hover:rounded-none cursor-pointer flex flex-col justify-center items-center bg-gradient-to-r to-[#f68c28] from-[#722e3e] !text-white rounded-md"
          >
            <img
              src={parivahan.src}
              style={{ filter: "invert(100%)" }}
              className="h-16 w-16 "
            />
            <div className="text-center">Used Car Loan</div>
          </Link>
        </div>
      </Modal>
    </div>
  );
};

export default Offer;