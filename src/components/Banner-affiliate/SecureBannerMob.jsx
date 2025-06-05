"use client";
import Image from "next/image";
import VyaparLoanApply2 from "@/src/assets/images/document-upload/secure-bussiness-loan.jpg";

export default function SecureBusinessLoanBannerMob() {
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
      <div className="relative z-20 flex flex-col md:flex-row justify-between h-full text-white pt-10 max-w-6xl mx-auto">
        {/* Left side can be an image or empty if not needed */}
        <div className="hidden md:block w-1/2"></div>

        {/* Right Side - Text Content */}
        <div className="w-full  md:pr-6 text-center ml-[7rem] md:ml-[4rem] mt-24">
          <p className="text-lg md:text-[24px] text-gray-700 mb-1">
            <span className="inline-block text-orange-600 font-semibold">
              🏅 Ambit Finvest
            </span>{" "}
            is an RBI registered NBFC
          </p>

          <h2 className="text-4xl md:text-5xl font-bold text-red-700 leading-tight mt-2">
            Get Business Loan
            <br />
            up to ₹ 3 Crore
          </h2>

          <p className="text-black mt-4 text-[15px] md:text-[28px] font-normal">
            Trusted by 68000+ Customers
          </p>

          <div className="flex flex-col items-center gap-4 mt-6 max-w-2xl">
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
