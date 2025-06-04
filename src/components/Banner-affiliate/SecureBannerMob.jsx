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
        <div className="w-full md:w-1/2  md:pr-6 md:mt-0 text-center ml-[6.4rem] mt-24">
          <p className="text-lg text-gray-700 mb-1">
            <span className="inline-block text-orange-600 font-semibold">
              🏅 Ambit Finvest
            </span>{" "}
            is an RBI registered NBFC
          </p>

          <h2 className="text-4xl font-bold text-red-700 leading-tight mt-2">
            Get Business Loan
            <br />
            up to ₹ 3 Crore
          </h2>

          <p className="text-black mt-4 text-[15px] font-normal">
            Trusted by 68000+ Customers
          </p>

          <div className="flex flex-col items-center gap-4 mt-6 max-w-2xl">
            <button className="bg-[#AF1D30] text-white py-3 text-[14px] tracking-wide border-2 w-[175px] border-white hover:bg-red-700">
              Quick Disbursal
            </button>
            <button className="bg-[#AF1D30] text-white w-[175px] text-[14px] tracking-wide py-3 border-2 border-white hover:bg-red-700">
              Minimal Documentation
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
