"use client";
import React, { useState } from "react";
import logo from "../../assets/images/logo.png";
import Image from "next/image";
import { FaFacebook } from "react-icons/fa";
import { FaInstagramSquare } from "react-icons/fa";
import { FaPhone } from "react-icons/fa6";
import { CiMail } from "react-icons/ci";
import { IoLocationOutline } from "react-icons/io5";
import { FaLinkedin } from "react-icons/fa";
import FooterItem from "./FooterItem";
import Link from "next/link";
import Modal from "react-modal";
import { RxCross2 } from "react-icons/rx";

export default function Footer() {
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
      width: "700px",
      height: "350px",
      zIndex: 50,
      borderRadius: "16px",
    },
    overlay: {
      zIndex: 50,
    },
  };
  return (
    <div className="relative pt-16 md:pt-24 md:max-h-screen  md:max-w-screen bg-[#fdf2de] flex flex-col justify-center items-center">
      <div className="h-full md:h-[80%] w-full m-auto space-y-4 md:space-y-0 md:flex justify-center p-5 pt-10 pb-4">
        <div className="space-y-10 md:mr-28 md:mt-0 text-center md:text-left">
          <div>
            <Image className="w-48" src={logo} style={{ width: "" }} />
          </div>

          <div className="flex md:justify-start space-x-5 md:pl-8">
            <a target="_blank" href="https://www.facebook.com/ambitfinvest">
              <FaFacebook
                size={30}
                className="hover:scale-110 transition-all duration-150 cursor-pointer"
              />
            </a>
            <a
              target="_blank"
              href="https://www.instagram.com/ambitfinvestofficial?igshid=MzRlODBiNWFlZA%3D%3D"
            >
              <FaInstagramSquare
                size={30}
                className="hover:scale-110 transition-all duration-150 cursor-pointer"
              />
            </a>
            <a
              target="_blank"
              href="https://www.linkedin.com/company/ambit-private-limited/?originalSubdomain=in"
            >
              <FaLinkedin
                fill="black"
                size={30}
                className="hover:scale-110 transition-all duration-150 cursor-pointer"
              />
            </a>
          </div>
        </div>
        <div className="flex space-x-10 sm:space-x-0">
          <div className="space-y-2 md:px-4 text-center md:text-left">
            <div className="text-2xl text-left">Quick links</div>
            <div>
              <ul className="text-md ml-0 md:ml-5 space-y-2.5 md:list-disc">
                <FooterItem title={"About Us"} link="/about-us" />
                <FooterItem
                  title={"Regulatory Information"}
                  link="Investors Section"
                />
                <FooterItem title={"Teams"} link="/team" />
                <FooterItem title={"News"} />
                <FooterItem title={"Blogs"} link="/blog" />
                <FooterItem title={"Careers"} link="/career" />
                {/* <FooterItem title={"Awards"} link="/awards" /> */}
                <FooterItem title={"E-auction"} link="/e-auction" />
                <li
                  className="text-sm cursor-pointer"
                  onClick={() => setOpenModal((prev) => !prev)}
                >
                  NACH MANDATE
                </li>
              </ul>
            </div>
          </div>
          <div className="space-y-2 md:px-4 text-center md:text-left">
            <div className="text-2xl text-left">Services</div>
            <div>
              <ul className="text-md space-y-2">
                <FooterItem title={"Vyapar Loan"} link="/vyapar-loan" />
                <FooterItem title={"Udyam Loan"} link="/loan" />
                <FooterItem title={"Parivahan Loan"} link="/parivahan-loan" />
              </ul>
            </div>
          </div>
        </div>
        <div className="space-y-2 md:px-4 pb-12 md:pb-0 text-center md:text-left">
          <div className="text-2xl text-left">Contact Us</div>
          <div className="">
            <ul className="space-y-2 text-md">
              <li className="flex items-center space-x-2">
                <FaPhone fill="black" />
                <span className="hover:text-[#F30402] duration-600">
                  +91 9115998000
                </span>
              </li>
              <li className="flex items-center space-x-2">
                <CiMail fill="black" />
                <span className="hover:text-[#F30402] duration-600">
                  info.retail@ambit.com
                </span>
              </li>
              <li className="flex items-center space-x-2">
                <IoLocationOutline fill="black" />
                <span className="hover:text-[#F30402] text-left duration-600">
                  Kanakia Wall Street - 5th floor, A <br />
                  506-510, Andheri-Kurla Road, Andheri <br />
                  East, Mumbai-400093
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div className="w-full border-b border-b-black">
        <div className="font-semibold ml-5 md:ml-44">
          In partnership with Daiwa, over 120 years of excellence.
        </div>
        <div className="text-gray-500 text-[12px] ml-5 md:ml-44">
          Corporate Identification Number (CIN): U65999MH2006PTC163257
        </div>
      </div>
      <div
        className="bg-[#fdf2de] text-black py-6 pl-5 md:text-center"
        style={{ width: "100vw" }}
      >
        <p className="relative">
          <b>&copy; Copyright 2024 by AmbitFinvest</b>
          <Link
            className="font-semibold absolute right-28 md:right-32"
            href="/privacy-policy"
          >
            Privacy Policy
          </Link>
        </p>
      </div>
      <Modal
        isOpen={isOpenModal}
        onRequestClose={() => setOpenModal(false)}
        style={customStyles}
      >
        <div className="flex flex-col  ">
          <div class="relative flex justify-between items-center bg-[#F00402] text-white p-2 ">
            <h2 class="text-base font-bold">
              Nach Mandate - Please fill in your Details
            </h2>
            <button
              className="absolute top-1 z-50 right-0 w-[30px] h-[30px]"
              style={{ color: "white" }}
              onClick={() => setOpenModal(false)}
            >
              <RxCross2 size={24} />
            </button>
          </div>
          <div class="p-4 space-y-4 mt-10">
            <div class="flex items-center space-x-4">
              <label class="flex items-center space-x-2">
                <input type="radio" name="nach_mandate" value="cancel" />
                <span>Cancel NACH Mandate</span>
              </label>
              <label class="flex items-center space-x-2">
                <input type="radio" name="nach_mandate" value="stop" />
                <span>Stop NACH Mandate</span>
              </label>
            </div>
            <div class="flex items-center space-x-4 w-[400px]">
              <input
                type="text"
                placeholder="Your Loan Account Number(LAN)"
                class="flex-1 p-2 border rounded-full"
              />
              <button class="bg-[#F00402] text-white px-4 py-2 rounded-full">
                Validate
              </button>
            </div>
          </div>
          <div class="p-4 mt-16">
            <button class="bg-[#F00402] text-white w-[200px] py-2 rounded-full">
              Proceed with verification
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
