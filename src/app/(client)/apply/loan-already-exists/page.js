import React from "react";
import Image from "next/image";
import { FaPhone, FaArrowLeft } from "react-icons/fa";
import Link from "next/link";

export const metadata = {
  title: "Loan Application Already Exists | Ambit Finvest",
  description: "Your loan application already exists. For loan enquiries, please give us a missed call.",
};

const LoanAlreadyExists = () => {
  const phoneNumber = "+91-XXXXXXXXXX"; // Replace with actual phone number

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-white rounded-lg shadow-lg p-8 text-center">
        {/* Header */}
        <div className="mb-6">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg 
              className="w-8 h-8 text-red-600" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth={2} 
                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" 
              />
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            Loan Application Already Exists
          </h1>
          <p className="text-gray-600">
            We found an existing loan application with your mobile number.
          </p>
        </div>

        {/* Main Content */}
        <div className="mb-8">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
            <div className="flex items-center justify-center mb-3">
              <FaPhone className="text-blue-600 text-xl mr-2" />
              <span className="text-blue-800 font-semibold">For Loan Enquiry</span>
            </div>
            <p className="text-blue-700 text-sm mb-3">
              Please give us a missed call and our team will contact you shortly.
            </p>
            <a 
              href={`tel:${phoneNumber}`}
              className="inline-flex items-center justify-center bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200 w-full"
            >
              <FaPhone className="mr-2" />
              Give Missed Call
            </a>
          </div>

          <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
            <h3 className="font-semibold text-gray-800 mb-2">What happens next?</h3>
            <ul className="text-sm text-gray-600 space-y-1 text-left">
              <li className="flex items-start">
                <span className="text-red-500 mr-2">•</span>
                Our team will review your existing application
              </li>
              <li className="flex items-start">
                <span className="text-red-500 mr-2">•</span>
                We&#39;ll contact you within 24 hours
              </li>
              <li className="flex items-start">
                <span className="text-red-500 mr-2">•</span>
                You can discuss your loan requirements
              </li>
            </ul>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="space-y-3">
          <Link 
            href="/apply"
            className="inline-flex items-center justify-center bg-gray-600 hover:bg-gray-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200 w-full"
          >
            <FaArrowLeft className="mr-2" />
            Back to Apply
          </Link>
          
          <Link 
            href="/"
            className="inline-flex items-center justify-center bg-red-600 hover:bg-red-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200 w-full"
          >
            Go to Homepage
          </Link>
        </div>

        {/* Contact Info */}
        <div className="mt-6 pt-6 border-t border-gray-200">
          <p className="text-xs text-gray-500 mb-2">
            Need immediate assistance?
          </p>
          <p className="text-sm text-gray-700">
            Call us: <span className="font-semibold text-red-600">{phoneNumber}</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoanAlreadyExists; 