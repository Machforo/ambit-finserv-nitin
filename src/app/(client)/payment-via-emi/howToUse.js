// pages/how-to-use.js
import NewsLetter from "@/src/components/newsLetter";
import React from "react";

const HowToUse = () => {
  return (
    <section className="w-full">
      <div className="lg:w-[80%] md:w-[90%] w-full mx-auto py-5 lg:px-0 px-2">
        <h2 className="text-xl font-bold mb-4">Steps to Use:</h2>
        <ol className=" ml-6 mb-6">
          <li>
            <span>Step 1.</span> Access the Ambit Finvest website.{" "}
            <a
              href=" https://finvest.ambit.co/payment-qr"
              className="text-pink-600 underline"
            >
              https://finvest.ambit.co/payment-qr
            </a>
          </li>
          <li>
            <span>Step 2.</span> Enter your loan account number.
          </li>
          <li>
            <span>Step 3.</span> Review and accept the terms and conditions.
          </li>
          <li>
            <span>Step 4.</span> Click Proceed to view your loan details.
          </li>
          <li>
            <span>Step 5.</span> Confirm the details and generate your QR code.
          </li>
          <li>
            <span>Step 6.</span> Download or print the QR code.
          </li>
          <li>
            <span>Step 7.</span> Use any UPI app to scan the QR code.
          </li>
          <li>
            <span>Step 8.</span> Double-check the loan account number and name.
          </li>
          <li>
            <span>Step 9.</span> Please complete the payment by entering your
            UPI PIN.
          </li>
        </ol>

        <div className="mt-4">
          <a href="/payment-qr" className="bg-darkred text-white px-6 py-2 rounded-md">
            Repay loan
          </a>
        </div>
      </div>
      <NewsLetter/>
    </section>
  );
};

export default HowToUse;
