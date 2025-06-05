"use client";
import Image from "next/image";
import VyaparLoanApply2 from "@/src/assets/images/document-upload/unsecure-bussiness-loan.jpg";

export default function UnSecureBusinessLoanBannerMob() {
  return (
    <div className="relative w-full h-full">
      {/* Background Image */}
      <Image
        src={VyaparLoanApply2}
        alt="Business Loan Banner"
        layout="fill"
        // objectFit="cover"
        quality={100}
        className="absolute inset-0 z-0 object-cover"
      />

      {/* Content */}
      <div className="relative z-20 flex flex-col justify-start h-full text-white max-w-6xl mx-auto">
        {/* Left side can be an image or empty if not needed */}
        {/* <div className="hidden md:block w-1/2"></div> */}

        {/* Right Side - Text Content */}
        <div className="w-full md:pl-20  md:pr-6 mt-16 pl-10">
          <p className="text-lg md:text-[24px] text-gray-700 mb-1">
            <span className="inline-block text-orange-600 font-semibold">
              🏅 Ambit Finvest
            </span>{" "}
            is an RBI registered NBFC
          </p>

          <h2 className="text-4xl md:text-6xl font-bold text-red-700 leading-tight mt-2 md:mt-6">
            Get Business Loan
            <br />
            up to ₹ 50 Lakhs
          </h2>

          <p className="text-black mt-4 text-[15px] md:text-[28px] font-normal">
            Trusted by 68000+ Customers
          </p>

          <div className="flex flex-col gap-4 mt-6 max-w-2xl">
            <button className="bg-[#AF1D30] text-white p-[5px] w-[175px] md:w-[300px] hover:bg-red-700">
              <div className="bg-[#AF1D30] border border-gray-200 text-[14px] md:text-[22px] py-3 text-white tracking-wide text-center">
                Quick Disbursal
              </div>
            </button>
            <button className="bg-[#AF1D30] text-white p-[5px] w-[175px] md:w-[300px] hover:bg-red-700">
              <div className="bg-[#AF1D30] border border-gray-200 text-[14px] md:text-[22px] py-3 text-white tracking-wide text-center">
                Minimal Documentation
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
