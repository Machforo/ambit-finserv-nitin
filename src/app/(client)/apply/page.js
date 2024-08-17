"use client";
import React, { useState } from "react";
import vyapar from "@/src/assets/images/OfferIcons/Offers/vyapar-loan.png";
import udayam from "@/src/assets/images/OfferIcons/Offers/udyamu.png";
import parivahan from "@/src/assets/images/OfferIcons/Offers/privhn-loan1.png";
import { RxCross2 } from "react-icons/rx";
import Modal from "react-modal";
import Link from "next/link";
import NewsLetter from "@/src/components/newsLetter";
import paricom from "@/src/assets/images/ucl.png";
import Image from "next/image";

const ApplyNow = () => {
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

  return (
    <div className="pt-[140px] mb-10">
      <div className="text-center text-3xl font-semibold my-10">
        Select The Loan Type
      </div>
      <div className=" flex space-x-14 justify-center ">
        <Link
          href="/apply/secured-business-loan"
          className="h-36 hover:scale-110 duration-300 hover:rounded-none cursor-pointer w-40 flex flex-col justify-center items-center bg-gradient-to-r to-[#f68c28] from-[#722e3e] !text-white rounded-md"
        >
          <Image
            src={vyapar}
            alt="Secured Business Loan in India for small businesses, suitcase with rupee symbol (Vyapar Loan)"
            className="h-16 w-16 "
          />
          <div className="text-center">Secured Business Loan</div>
          <div className="text-[10px]">(Vyapar Loan)</div>
        </Link>

        <Link
          href="/apply/unsecured-business-loan"
          className="h-36 w-40 hover:scale-110 duration-300 hover:rounded-none cursor-pointer flex flex-col justify-center items-center bg-gradient-to-r to-[#f68c28] from-[#722e3e] !text-white rounded-md"
        >
          <Image
            src={udayam}
            style={{ filter: "invert(100%)" }}
            alt="Unsecured Business Loan in India for small businesses, rupee between two hands, business loan without collateral (Udyam Loan)"
            className="h-16 w-16 "
          />
          <div className="text-center">Unsecured Business Loan</div>
          <div className="text-[10px]">(Udyam Loan)</div>
        </Link>
        <div
          onClick={() => setOpenModal(true)}
          className="h-36 w-40 hover:scale-110 duration-300 hover:rounded-none cursor-pointer flex flex-col justify-center items-center bg-gradient-to-r to-[#f68c28] from-[#722e3e] !text-white rounded-md"
        >
          <Image
            src={paricom}
            alt="Used vehicle loan, small second hand commercial vehicle finance, vehicle with rupee symbol on its back (Parivahan Loan)"
            className="h-16 w-16 "
          />
          <div className="text-center">Used Vehicle Loan</div>
          <div className="text-[10px]">(Parivahan Loan)</div>
        </div>
      </div>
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
            <Image src={paricom} className="h-16 w-16 " />
            <div className="text-center">Used Commercial Vehicle Loan</div>
          </Link>
          <Link
            href="/apply/parivahan/used-car-loan"
            className="h-36 w-40 hover:scale-110 duration-300 hover:rounded-none cursor-pointer flex flex-col justify-center items-center bg-gradient-to-r to-[#f68c28] from-[#722e3e] !text-white rounded-md"
          >
            <Image
              src={parivahan}
              style={{ filter: "invert(100%)" }}
              className="h-16 w-16 "
            />
            <div className="text-center">Used Car Loan</div>
          </Link>
        </div>
      </Modal>
      <NewsLetter />
    </div>
  );
};

export default ApplyNow;
