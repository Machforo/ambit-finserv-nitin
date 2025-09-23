"use client";
import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import BackToTop from "@/src/components/BackToTop";
import NewsLetter from "@/src/components/newsLetter";
import EligibilityCalculator from "@/src/components/EligibilityCalculator/EligibilityCalculator";
import { MdOutlineVerified, MdOutlineTrendingUp, MdOutlineAccountBalance, MdOutlineSchedule, MdOutlineCheckCircle } from "react-icons/md";
import { CiUser, CiMail, CiPhone, CiLocationOn } from "react-icons/ci";
import { Button } from "antd";

const EligibilityCalculatorResults = () => {
  const router = useRouter();
  const [formData, setFormData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Get data from sessionStorage
    const storedFormData = sessionStorage.getItem('eligibilityFormData');

    if (storedFormData) {
      setFormData(JSON.parse(storedFormData));
    } else {
      // If no data found, redirect back to form
      router.push('/eligibility-calculator-form');
    }
    setIsLoading(false);
  }, [router]);

  const handleApplyNow = () => {
    // Redirect to application form
    router.push('/apply/secured-business-loan');
  };

  const handleRecalculate = () => {
    // Clear stored data and go back to form
    sessionStorage.removeItem('eligibilityFormData');
    router.push('/eligibility-calculator-form');
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading your eligibility results...</p>
        </div>
      </div>
    );
  }

  if (!formData) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">No Data Found</h2>
          <p className="text-gray-600 mb-6">Please fill out the eligibility form first.</p>
          <Button 
            type="primary" 
            size="large"
            className="bg-red-600 hover:bg-red-700"
            onClick={() => router.push('/eligibility-calculator-form')}
          >
            Go to Eligibility Form
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <BackToTop />
      
      {/* Header Section */}
      <div className="bg-gradient-to-r from-red-600 to-red-700 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8">
            <div className="flex items-center justify-center mb-4">
              <MdOutlineCheckCircle className="w-12 h-12 text-green-300 mr-3" />
              <h1 className="text-3xl md:text-4xl font-bold">
                Eligibility Check Complete!
              </h1>
            </div>
            <p className="text-lg md:text-xl">
              Thank you for your interest. Now explore your loan options with our advanced calculator
            </p>
          </div>

          {/* User Info Card */}
          <div className="bg-white rounded-lg shadow-lg p-6 max-w-4xl mx-auto">
            <h3 className="text-xl font-semibold text-gray-800 mb-4 text-center">
              Your Information
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-center gap-3">
                <CiUser className="w-5 h-5 text-red-600" />
                <div>
                  <p className="text-sm text-gray-500">Name</p>
                  <p className="font-medium text-gray-800">{formData.first_name}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <CiPhone className="w-5 h-5 text-red-600" />
                <div>
                  <p className="text-sm text-gray-500">Phone</p>
                  <p className="font-medium text-gray-800">+91 {formData.mobile_number}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <CiMail className="w-5 h-5 text-red-600" />
                <div>
                  <p className="text-sm text-gray-500">Email</p>
                  <p className="font-medium text-gray-800">{formData.email}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <CiLocationOn className="w-5 h-5 text-red-600" />
                <div>
                  <p className="text-sm text-gray-500">Location</p>
                  <p className="font-medium text-gray-800">{formData.city_name}, {formData.state_name}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Eligibility Calculator Showcase */}
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          {/* Introduction Section */}
          <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">
                Advanced Loan Eligibility Calculator
              </h2>
              <p className="text-gray-600 max-w-3xl mx-auto">
                Now that we have your basic information, use our comprehensive eligibility calculator 
                to explore different loan scenarios, adjust your requirements, and see how various 
                factors affect your eligibility and monthly payments.
              </p>
            </div>

            {/* Key Features */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="text-center p-4 bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg">
                <MdOutlineAccountBalance className="w-8 h-8 text-blue-600 mx-auto mb-3" />
                <h3 className="font-semibold text-gray-800 mb-2">Loan Amount Calculator</h3>
                <p className="text-sm text-gray-600">Calculate maximum loan amount based on your income and expenses</p>
              </div>
              <div className="text-center p-4 bg-gradient-to-br from-green-50 to-green-100 rounded-lg">
                <MdOutlineTrendingUp className="w-8 h-8 text-green-600 mx-auto mb-3" />
                <h3 className="font-semibold text-gray-800 mb-2">Interest Rate Analysis</h3>
                <p className="text-sm text-gray-600">Compare different interest rates and their impact on payments</p>
              </div>
              <div className="text-center p-4 bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg">
                <MdOutlineSchedule className="w-8 h-8 text-purple-600 mx-auto mb-3" />
                <h3 className="font-semibold text-gray-800 mb-2">Tenure Options</h3>
                <p className="text-sm text-gray-600">Explore flexible repayment options that suit your budget</p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <Button
                type="primary"
                size="large"
                className="bg-red-600 hover:bg-red-700 h-12 px-8 text-lg font-semibold"
                onClick={handleApplyNow}
              >
                Apply for Loan Now
              </Button>
              <Button
                size="large"
                className="h-12 px-8 text-lg font-semibold border-red-600 text-red-600 hover:bg-red-50"
                onClick={handleRecalculate}
              >
                Recalculate Eligibility
              </Button>
            </div>
          </div>

          {/* Eligibility Calculator Component */}
          <div className="bg-white rounded-lg shadow-lg p-8">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">
                Interactive Eligibility Calculator
              </h2>
              <p className="text-gray-600 max-w-3xl mx-auto">
                Use our advanced calculator to explore different loan scenarios, adjust your requirements, 
                and see how various factors affect your eligibility and monthly payments.
              </p>
            </div>

            <EligibilityCalculator
              selectedItem="business-loan"
              eligibilityHeading="Business Loan Eligibility Calculator"
              description="Calculate your business loan eligibility with our advanced calculator. Adjust your income, expenses, and requirements to see how they impact your loan amount and monthly payments."
              eligibilitySubHeading="Get personalized loan calculations based on your financial profile"
            />
          </div>

          {/* Benefits Section */}
          <div className="mt-8 bg-gradient-to-r from-gray-50 to-gray-100 rounded-lg p-8">
            <h3 className="text-xl font-bold text-center text-gray-800 mb-6">
              Why Choose Ambit Finvest?
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center mx-auto mb-3">
                  <MdOutlineVerified className="w-6 h-6 text-white" />
                </div>
                <h4 className="font-semibold text-gray-800 mb-2">Quick Approval</h4>
                <p className="text-sm text-gray-600">Get approved in 24-48 hours with minimal documentation</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center mx-auto mb-3">
                  <MdOutlineTrendingUp className="w-6 h-6 text-white" />
                </div>
                <h4 className="font-semibold text-gray-800 mb-2">Competitive Rates</h4>
                <p className="text-sm text-gray-600">Enjoy competitive interest rates starting from 12% per annum</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center mx-auto mb-3">
                  <MdOutlineSchedule className="w-6 h-6 text-white" />
                </div>
                <h4 className="font-semibold text-gray-800 mb-2">Flexible Tenure</h4>
                <p className="text-sm text-gray-600">Choose repayment tenure from 12 to 60 months</p>
              </div>
            </div>
          </div>

          {/* Additional Information */}
          <div className="mt-8 bg-white rounded-lg shadow-lg p-8">
            <h3 className="text-xl font-bold text-center text-gray-800 mb-6">
              Next Steps
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-6 border border-gray-200 rounded-lg">
                <h4 className="font-semibold text-gray-800 mb-3">1. Review Your Results</h4>
                <p className="text-sm text-gray-600 mb-4">
                  Use the calculator above to explore different loan scenarios and find the best option for your business needs.
                </p>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Adjust loan amount and tenure</li>
                  <li>• Compare different interest rates</li>
                  <li>• See monthly payment calculations</li>
                </ul>
              </div>
              <div className="p-6 border border-gray-200 rounded-lg">
                <h4 className="font-semibold text-gray-800 mb-3">2. Apply for Your Loan</h4>
                <p className="text-sm text-gray-600 mb-4">
                  Once you&#39;re satisfied with your calculations, proceed to apply for your business loan.
                </p>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Complete the application form</li>
                  <li>• Upload required documents</li>
                  <li>• Get quick approval</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      <NewsLetter />
    </div>
  );
};

export default EligibilityCalculatorResults;
