"use client";
import React, { useState } from "react";
import { BsEnvelope } from "react-icons/bs";
import { MdOutlineLocationOn, MdOutlinePerson } from "react-icons/md";
import { RiArrowDropDownLine } from "react-icons/ri";
import Link from "next/link";
import { SlPhone } from "react-icons/sl";
import { CiGlobe } from "react-icons/ci";
import { FaGooglePlay } from "react-icons/fa6";
import { FaAppStoreIos } from "react-icons/fa6";
import { GoQuestion } from "react-icons/go";

export default function PartnershipCard({ props }) {
  const [isOpen, setIsOpen] = useState(false);

  console.log(props?.src?.src,"sdsdsd")
  return (
    <div className="mb-10">
      <div className="relative ml-[27px]">
        <div className="h-[75px] w-[236px] border rounded-md flex justify-center items-center ">
          <img
            className=" w-[100%] h-[100%] object-contain p-1"
            src={props?.src?.src}
            alt=""
          />
        </div>
        {!props?.hideContact && props?.contact && (
          <Link
          href={props?.contact}
          className="absolute -bottom-9 h-[39px] w-[236px] rounded-md bg-[#f30402] flex items-center justify-center text-white">
            Contact
          </Link>
        )}
      </div>
      {(props?.heading?.trim() || props?.subHeading?.trim() || props?.description || props?.privacyPolicy || props?.web || props?.playStore || props?.appStore || props?.grievance_redressal_officer || props?.email) && (
      <div className="w-[290px] border rounded-md pt-10 pb-3 text-sm">
        {props?.heading?.trim() && (
          <h1 className="text-center text-lg">{props?.heading}</h1>
        )}
        {props?.description && (
          <h1 className="text-center text-md text-gray-500">
            {props?.description}
          </h1>
        )}
        {props?.subHeading?.trim() && (
          <p className="text-regular pl-2 text-md text-left mt-1 text-gray-500 ">
            {props?.subHeading}
          </p>
        )}
        {props?.privacyPolicy && (
          <Link
            href={props?.privacyPolicy}
            className="pl-2 text-md text-[#f30402]"
          >
            Privacy Policy
          </Link>
        )}
        {props?.web && (
          <div className="flex items-center space-x-2">
            <CiGlobe fill="#f30402" className="h-5 w-5 pl-2" />
            <Link href={props?.web} className="pl-2 text-md text-[#f30402] ">
              Company Website
            </Link>
          </div>
        )}
        {props?.playStore && (
          <div className="flex items-center space-x-2">
            <FaGooglePlay fill="#f30402" className="h-5 w-5 pl-2" />
            <Link
              href={props?.playStore}
              className="pl-2 text-md text-[#f30402]"
            >
              Google Play Store
            </Link>
          </div>
        )}
        {props?.appStore && (
          <div className="flex items-center space-x-2">
            <FaAppStoreIos fill="#f30402" className="h-5 w-5 pl-2" />
            <Link
              href={props?.appStore}
              className="pl-2 text-md text-[#f30402]"
            >
              App Store
            </Link>
          </div>
        )}
        {props?.grievance_redressal_officer && (
          <div>
            <div className="text-lg pl-2 flex items-center text-gray-500">
              Grievance Redressal Officer
              <RiArrowDropDownLine
                onClick={() => setIsOpen((prev) => !prev)}
                className={`h-10 w-10 ${isOpen && "rotate-180"} cursor-pointer`}
                fill="#f30402"
              />
            </div>
            {isOpen && (
              <div className="space-y-2 mb-2 pl-1">
                {props?.grievance_redressal_officer && (
                  <div className="flex  space-x-2">
                    <MdOutlinePerson fill="#f30402" className="h-6 w-6" />
                    <p className="w-[240px] text-md text-gray-500">
                      {props?.grievance_redressal_officer}
                    </p>
                  </div>
                )}
                {props?.grievance_redressal_mobile && (
                  <div className="flex space-x-2">
                    <SlPhone fill="#f30402" className="h-4 w-4" />
                    <p className="w-[240px] text-md text-gray-500">
                      {props?.grievance_redressal_mobile}
                    </p>
                  </div>
                )}
                {props?.grievance_redressal_location && (
                  <div className="flex  space-x-2">
                    <MdOutlineLocationOn fill="#f30402" className="h-5 w-5" />
                    <p className="w-[240px] text-md text-gray-500">
                      {props?.grievance_redressal_location}
                    </p>
                  </div>
                )}
                {props?.grievance_redressal_query && (
                  <div className="flex  space-x-2">
                    <GoQuestion fill="#f30402" className="h-5 w-5" />
                    <p className="w-[240px] text-md text-gray-500">
                      {props?.grievance_redressal_query}
                    </p>
                  </div>
                )}
                {props?.grievance_redressal_query_link && (
                  <Link href="/" className="pl-4 text-[#f30402] text-md">
                    {props?.grievance_redressal_query_link}
                  </Link>
                )}
              </div>
            )}
          </div>
        )}
        {props?.email && (
          <p className="pl-2 flex items-center text-gray-500 text-md">
            <BsEnvelope fill="#f30402" className="mr-2" />
            {props?.email}
          </p>
        )}
      </div>
      )}
    </div>
  );
}
