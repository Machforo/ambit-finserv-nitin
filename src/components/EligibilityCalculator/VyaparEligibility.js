"use client";
import React, { useState } from "react";
import data from "./data.json";

import { format, parse, differenceInYears } from "date-fns";
export default function VyaparEligibility() {
  const [formData, setFormData] = useState({
    dob: "",
    businessVintage: "",
    annualTurnover: "",
    natureOfBusiness: "",
    avgMonthlyBankBalance: "",
    existingEmiObligations: "",
    propertyType: "",
    propertyValue: "",
  });

  const [errors, setErrors] = useState({});
  const [age, setAge] = useState(null);
  const [eligibilityIncome, setEligibilityIncome] = useState(null);
  const [eligibilityProperty, setEligibilityProperty] = useState(null);
  const [finalEligibility, setFinalEligibility] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const validateForm = () => {
    const newErrors = {};

    // Validate Date of Birth and compute age
    if (formData.dob) {
      const dob = parse(formData.dob, "dd/MM/yyyy", new Date());
      const currentAge = differenceInYears(new Date(), dob);
      setAge(currentAge);

      if (currentAge < 23) {
        newErrors.dob = "The age should not be less than 23 years";
      }
    } else {
      newErrors.dob = "Date of Birth is required";
    }

    // Validate Business Vintage
    if (formData.businessVintage < 3) {
      newErrors.businessVintage =
        "Business Vintage should not be less than 3 years";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const calculateEligibility = () => {
    if (!validateForm()) {
      return;
    }

    const {
      annualTurnover,
      natureOfBusiness,
      existingEmiObligations,
      avgMonthlyBankBalance,
      propertyValue,
    } = formData;
    const businessProfitMargins = {
      servicing: 0.15,
      manufacturing: 0.1,
      retailing: 0.08,
      trading: 0.05,
    };
    const profitMargin = businessProfitMargins[natureOfBusiness.toLowerCase()];
    const FOIR = 0.7;

    // Calculate Income based eligibility
    const eligibleEMIIncomeBased =
      (annualTurnover * profitMargin * FOIR) / 12 - existingEmiObligations;

    // Reverse calculate the Principal amount from Eligible EMI for 180 months and 12% interest
    const monthlyInterestRate12 = 0.12 / 12; // 12% annual interest rate
    const numberOfMonths180 = 180; // 180 months

    const principalIncomeBased =
      (eligibleEMIIncomeBased *
        ((1 + monthlyInterestRate12) ** numberOfMonths180 - 1)) /
      (monthlyInterestRate12 *
        (1 + monthlyInterestRate12) ** numberOfMonths180);

    // Banking based eligibility
    let loanAmountBanking = 0;
    if (eligibleEMIIncomeBased <= avgMonthlyBankBalance * 1.5) {
      loanAmountBanking = eligibleEMIIncomeBased / 1.5;
    } else if (eligibleEMIIncomeBased <= avgMonthlyBankBalance * 2) {
      loanAmountBanking = eligibleEMIIncomeBased / 2;
    } else if (eligibleEMIIncomeBased <= avgMonthlyBankBalance * 2.5) {
      loanAmountBanking = eligibleEMIIncomeBased / 2.5;
    } else {
      loanAmountBanking = eligibleEMIIncomeBased / 3;
    }

    const principalBankingBased =
      (loanAmountBanking *
        ((1 + monthlyInterestRate12) ** numberOfMonths180 - 1)) /
      (monthlyInterestRate12 *
        (1 + monthlyInterestRate12) ** numberOfMonths180);

    // Calculate the loan eligibility based on property valuation
    const LTV = 0.75; // Assuming Loan to Value ratio of 75%
    const propertyEligibility = propertyValue * LTV;

    // Final eligibility
    const incomeEligibility = Math.max(
      principalIncomeBased,
      principalBankingBased
    );
    const finalEligibilityAmount = Math.min(
      incomeEligibility,
      propertyEligibility
    );

    setEligibilityIncome(incomeEligibility);
    setEligibilityProperty(propertyEligibility);
    setFinalEligibility(finalEligibilityAmount);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    calculateEligibility();
  };
  return (
    <div className="flex justify-between flex-col lg:flex-row">
      <form
        className="max-w-lg mx-auto p-8 bg-[#f5f5f5] shadow-lg rounded-lg"
        onSubmit={handleSubmit}
      >
        <div className="mb-4">
          <label className="block text-gray-700 text-sm font-bold mb-2">
            Date of Birth (DD/MM/YYYY):
            <input
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              type="text"
              name="dob"
              value={formData.dob}
              onChange={handleChange}
              placeholder="DD/MM/YYYY"
            />
          </label>
          {errors.dob && (
            <p className="text-red-500 text-xs italic">{errors.dob}</p>
          )}
        </div>

        <div className="mb-4">
          <label className="block text-gray-700 text-sm font-bold mb-2">
            Business Vintage (Years):
            <input
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              type="number"
              name="businessVintage"
              value={formData.businessVintage}
              onChange={handleChange}
              placeholder="Enter no. of years in the current business"
            />
          </label>
          {errors.businessVintage && (
            <p className="text-red-500 text-xs italic">
              {errors.businessVintage}
            </p>
          )}
        </div>

        <div className="mb-4">
          <label className="block text-gray-700 text-sm font-bold mb-2">
            Annual Turnover (Rs.):
            <input
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              type="number"
              name="annualTurnover"
              value={formData.annualTurnover}
              onChange={handleChange}
            />
          </label>
        </div>

        <div className="mb-4">
          <label className="block text-gray-700 text-sm font-bold mb-2">
            Nature of Business:
            <select
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              name="natureOfBusiness"
              value={formData.natureOfBusiness}
              onChange={handleChange}
            >
              <option value="">Select</option>
              <option value="servicing">Servicing</option>
              <option value="manufacturing">Manufacturing</option>
              <option value="retailing">Retailing</option>
              <option value="trading">Trading</option>
            </select>
          </label>
        </div>

        <div className="mb-4">
          <label className="block text-gray-700 text-sm font-bold mb-2">
            Average Monthly Bank Balance:
            <input
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              type="number"
              name="avgMonthlyBankBalance"
              value={formData.avgMonthlyBankBalance}
              onChange={handleChange}
            />
          </label>
        </div>

        <div className="mb-4">
          <label className="block text-gray-700 text-sm font-bold mb-2">
            Existing monthly EMI Obligations:
            <input
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              type="number"
              name="existingEmiObligations"
              value={formData.existingEmiObligations}
              onChange={handleChange}
            />
          </label>
        </div>

        <div className="mb-4">
          <label className="block text-gray-700 text-sm font-bold mb-2">
            Property Type:
            <select
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              name="propertyType"
              value={formData.propertyType}
              onChange={handleChange}
            >
              <option value="">Select</option>
              <option value="residential">Residential</option>
              <option value="commercial">Commercial</option>
              <option value="industrial">Industrial</option>
            </select>
          </label>
        </div>

        <div className="mb-4">
          <label className="block text-gray-700 text-sm font-bold mb-2">
            Property Value (Rs.):
            <input
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              type="number"
              name="propertyValue"
              value={formData.propertyValue}
              onChange={handleChange}
            />
          </label>
        </div>

        <button
          className="bg-[#f30402]  text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
          type="submit"
        >
          Calculate Eligibility
        </button>
      </form>
      <div className="border-r-2 border-black border-dashed h-[auto] w-[10px]"></div>
      <div className="mb-2 w-[100%] lg:w-[49%] flex flex-col gap-4 justify-center items-center">
        <div className="bg-[#efefef] max-w-max py-4 px-6 rounded-lg ">
          <p className="text-xl text-center">{data.eligibleAmount.title}</p>
          <p className="text-xl text-center">
            {data.eligibleAmount.amountText}
          </p>
          <p className="text-2xl font-bold text-center">
            ₹ {finalEligibility?.toFixed(2)}
          </p>
        </div>
        <button
          type="button"
          className="text-[22px] font-bold text-center bg-[#f30402] text-white px-8 py-1 mb-6 mt-2 rounded-md shadow-md"
        >
          {data.button.applyNow}
        </button>
      </div>
    </div>
  );
}
