// components/BusinessLoanBanner.tsx
"use client";
import Image from "next/image";
import VyaparLoanApply from "@/src/assets/images/document-upload/unsecure-bussiness-loan-web.jpg";
import { FaAward } from "react-icons/fa";

export default function UnSecureBusinessLoanBanner() {
  return (
    <div className="relative w-full h-full bg-black">
      {/* Background Image */}
      <Image
        src={VyaparLoanApply}
        alt="Business Loan Banner"
        layout="fill"
        // objectFit="cover"
        quality={100}
        className="absolute inset-0 z-0 object-cover object-left-top"
      />

      {/* Dark Overlay */}
      {/* <div className="absolute inset-0 bg-black bg-opacity-50 z-10" /> */}

      {/* Content */}
      <div className="relative z-20 flex flex-col justify-between h-full text-white pt-10 ">
        <div className="relative z-20 flex flex-col justify-end min-h-[600px] px-6 text-white max-w-7xl">
          <div className="flex justify-start mb-40">
            <div className="pl-10">
              <p className="text-[24px] tracking-wider font-medium mb-8 flex items-center gap-2">
                <FaAward size={33} /> Ambit Finvest is an RBI registered NBFC
              </p>
              <h1 className="text-[46px] font-bold leading-7 tracking-wider">
                Empowering Your
              </h1>
              <h1 className="text-[46px] font-bold tracking-wider">
                {" "}
                Business Growth
              </h1>
              <p className="text-[36px] font-normal tracking-wider leading-[44px] mt-5">
                Trusted by 68000 + <br /> Customers
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Info Bar */}
        {/* <div className="mt-10 bg-gradient-to-r from-[#30131b] to-[#540017] pl-4 h-[100px] flex items-center">
          <div className="flex flex-row items-center justify-start w-full max-w-6xl gap-x-8">
            <div className="text-white text-lg font-semibold tracking-wider">
              Business Loans up to ₹ 50 Lakhs
            </div>

            <div className="hidden md:block h-6 w-px bg-white" />

            <div className="text-white text-lg font-semibold tracking-wider">
              Quick Disbursal
            </div>

            <div className="hidden md:block h-6 w-px bg-white" />

            <div className="text-white text-lg font-semibold tracking-wider">
              Minimal Documentation
            </div>
          </div>
        </div> */}
      </div>
    </div>
  );
}
