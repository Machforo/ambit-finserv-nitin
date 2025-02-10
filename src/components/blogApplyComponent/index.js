"use client";
import React from "react";
import udayam from "@/src/assets/images/OfferIcons/Offers/udyamu.png";
import { useRouter } from "next/navigation";

const LoanApplyBanner = () => {
  const router = useRouter();
  return (
    <div className="bg-[#722e3e]  text-white p-3 flex items-center justify-between rounded-lg flex-col sm:flex-row my-4">
      <div className="flex items-center flex-col sm:flex-row md:ml-4 md:gap-5">
        {/* Replace with your currency icon */}

        <img
          src={udayam.src}
          style={{ filter: "invert(100%)" }}
          className="h-12 w-12 "
        />

        <span className="text-lg font-semibold">
          Apply for Business Loan @ low interest rate
        </span>
      </div>
      <button
        onClick={() => router.push("/apply")}
        className="bg-[#F30402] text-white font-bold py-2 px-4 rounded mt-4 sm:mt-0"
      >
        Apply Now
      </button>
    </div>
  );
};

export default LoanApplyBanner;
