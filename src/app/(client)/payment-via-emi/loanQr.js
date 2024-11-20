// pages/service-benefits.js
import React from "react";
import bannerQr from "@/src/assets/images/qr_banner.png";
import HeroSection from "@/src/components/heroSection";

const LoanQr = () => {

  const sliderImages = [
    {
      image: bannerQr,
      heading1: " EMI Payments Made Easy",
      heading2: "Just Scan QR Code & Pay!",
    }
  ];

  return (
    <section className="w-full">
      <HeroSection
        link="/payment-qr"
        showButtonForEmi={true}
        nbfc={false}
        visible={false}
        sliderImages={sliderImages}
      />
      <div className="lg:w-[80%] md:w-[90%] w-full  mx-auto py-10 lg:px-0 px-5  ">
        <div className="py-2">
          <h1 className=" text-3xl font-medium pb-3">
            QR Code for Loan Repayment:
          </h1>
          <p className="lg:text-[20px] md:text-[18px] text-[15px] lg:leading-6 leading-8">
            Ambit Finvest offers a seamless and secure loan repayment option
            through its Unified Payment Interface (UPI) platform. This feature
            lets you make immediate payments directly to your loan account using
            any UPI-linked app, ensuring quick and hassle-free transactions.
          </p>
        </div>
        <h1 className="text-2xl font-bold mb-4">Features Benefits</h1>
        <div className="overflow-x-auto">
          <table className="min-w-full table-auto border-collapse">
            <thead>
              <tr className="bg-gray-100">
                <th className="px-4 py-2 border text-left font-semibold text-sm">
                  FEATURES
                </th>
                <th className="px-4 py-2 border text-left font-semibold text-sm">
                  BENEFITS
                </th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="px-4  border ">Convenient Process:</td>
                <td className="px-4 py-4 border ">
                  <ul className="list-disc px-4">
                    <li className="pb-2">
                      You can use any UPI-enabled app to transfer money and
                      repay your loan digitally.
                    </li>
                  </ul>
                </td>
              </tr>
              <tr>
                <td className="px-4  border lg:whitespace-nowrap overflow-hidden lg:text-ellipsis ">
                  Effortless QR Code Generation:
                </td>
                <td className="px-4 py-4 border">
                  <ul className="list-disc px-4">
                    <li>
                      Simply input your loan account number on the Ambit Finvest
                      website. A personalized QR code will be generated
                      automatically for your account, making loan repayments
                      easy to manage.
                    </li>
                  </ul>
                </td>
              </tr>
              <tr>
                <td className="px-4 border">Flexible Payment Options</td>
                <td className="px-4 py-4 border">
                  <ul className="list-disc px-4">
                    <li className="pb-2">
                      Enjoy round-the-clock access to UPI payments with no
                      minimum transfer limits, offering you the flexibility to
                      repay your loan any time that suits you.
                    </li>
                  </ul>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="pt-6  border-b-2 border-gray-400 pb-6">
          <h1 className=" font-semibold text-[1.1rem] pb-4">Eligibility</h1>
          <ul className="list-disc px-4  ml-5 ">
            <li className="pb-2">You need a smartphone with UPI capability.</li>
            <li>You must have a loan account with Ambit Finvest.</li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default LoanQr;
