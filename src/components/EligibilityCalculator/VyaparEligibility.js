"use client";
import React, { useEffect, useState } from "react";
import data from "./data.json";
import { format, parse, differenceInYears } from "date-fns";
import { numberToIndianFormat } from "@/src/utils/commaFormate";

export default function VyaparEligibility() {
  const [formData, setFormData] = useState({
    dob: "",
    businessVintage: "",
    annualTurnover: 0,
    natureOfBusiness: "",
    averageMonthlyBankBalance: 0,
    existingmonthlyEMIObligations: 0,
    propertyType: "",
    propertyValue: 0,
  });

  const [errors, setErrors] = useState({});
  const [age, setAge] = useState(null);
  const [eligibilityIncome, setEligibilityIncome] = useState(null);
  const [eligibilityProperty, setEligibilityProperty] = useState(null);
  const [finalEligibility, setFinalEligibility] = useState(0);
  useEffect(() => {
    console.log(finalEligibility, "eli");
    console.log(formData);
  }, [finalEligibility, formData]);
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

    // Add more validations if required
    if (!formData.annualTurnover) {
      newErrors.annualTurnover = "Annual Turnover is required";
    }

    if (!formData.natureOfBusiness) {
      newErrors.natureOfBusiness = "Nature of Business is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const calculateEligibility = () => {
    if (!validateForm()) {
      return;
    }

    const { annualTurnover, natureOfBusiness } = formData;

    const businessProfitMargins = {
      servicing: 0.15,
      manufacturing: 0.1,
      retailing: 0.08,
      trading: 0.05,
    };

    const profitMargin =
      businessProfitMargins[natureOfBusiness.toLowerCase()] || 0;
    console.log(profitMargin, "profit");
    const FOIR = 0.7;

    // Calculate Income based eligibility
    const eligibleEMIIncomeBased = (annualTurnover * profitMargin * FOIR) / 12;
    console.log(eligibleEMIIncomeBased, "income");
    // Reverse calculate the Principal amount from Eligible EMI for 180 months and 12% interest
    const monthlyInterestRate12 = 0.12 / 12; // 12% annual interest rate
    const numberOfMonths180 = 180; // 180 months

    const principalIncomeBased =
      (eligibleEMIIncomeBased *
        (Math.pow(1 + monthlyInterestRate12, numberOfMonths180) - 1)) /
      (monthlyInterestRate12 *
        Math.pow(1 + monthlyInterestRate12, numberOfMonths180));

    console.log(principalIncomeBased, "pric");
    // Banking based eligibility
    let loanAmountBanking = 0;

    loanAmountBanking = eligibleEMIIncomeBased / 3;

    console.log(loanAmountBanking, "loan");
    const principalBankingBased =
      (loanAmountBanking *
        (Math.pow(1 + monthlyInterestRate12, numberOfMonths180) - 1)) /
      (monthlyInterestRate12 *
        Math.pow(1 + monthlyInterestRate12, numberOfMonths180));

    // Calculate the loan eligibility based on property valuation
    const LTV = 0.75; // Assuming Loan to Value ratio of 75%
    const propertyEligibility = LTV * Math.floor(10000 + Math.random() * 90000);

    // Final eligibility
    const incomeEligibility = Math.max(
      principalIncomeBased,
      principalBankingBased
    );
    const finalEligibilityAmount = Math.min(
      incomeEligibility,
      propertyEligibility
    );
    console.log(finalEligibilityAmount, "amount");

    setEligibilityIncome(incomeEligibility);
    setEligibilityProperty(propertyEligibility);
    setFinalEligibility(
      finalEligibilityAmount < 0 ? 0 : finalEligibilityAmount
    );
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
            Date of Birth:<span style={{ color: "red" }}>*</span>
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
            Business Vintage:<span style={{ color: "red" }}>*</span>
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
            Annual Turnover:<span style={{ color: "red" }}>*</span>
            <input
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              name="annualTurnover"
              value={numberToIndianFormat(formData.annualTurnover)}
              onChange={(e) => {
                const value = Number(e.target.value.replace(/,/g, ""));
                if (!isNaN(value)) {
                  setFormData({
                    ...formData,
                    annualTurnover: value,
                  });
                }
              }}
            />
          </label>
        </div>

        <div className="mb-4">
          <label className="block text-gray-700 text-sm font-bold mb-2">
            Nature of Business:<span style={{ color: "red" }}>*</span>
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
          {errors.natureOfBusiness && (
            <p className="text-red-500 text-xs italic">
              {errors.natureOfBusiness}
            </p>
          )}
        </div>

        {/* <div className="mb-4">
          <label className="block text-gray-700 text-sm font-bold mb-2">
            Average Monthly Bank Balance:<span style={{ color: "red" }}>*</span>
            <input
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              name="averageMonthlyBankBalance"
              value={numberToIndianFormat(formData.averageMonthlyBankBalance)}
              onChange={(e) => {
                const value = Number(e.target.value.replace(/,/g, ""));
                if (!isNaN(value)) {
                  setFormData({
                    ...formData,
                    averageMonthlyBankBalance: value,
                  });
                }
              }}
            />
          </label>
        </div> */}
        <div className="mb-4">
          <label className="block text-gray-700 text-sm font-bold mb-2">
            Existing monthly EMI Obligations:
            <span style={{ color: "red" }}>*</span>
            <input
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              name="existingmonthlyEMIObligations"
              value={numberToIndianFormat(
                formData.existingmonthlyEMIObligations
              )}
              onChange={(e) => {
                const value = Number(e.target.value.replace(/,/g, ""));
                if (!isNaN(value)) {
                  setFormData({
                    ...formData,
                    existingmonthlyEMIObligations: value,
                  });
                }
              }}
            />
          </label>
        </div>
        <div className="mb-4">
          <label className="block text-gray-700 text-sm font-bold mb-2">
            Property Type:<span style={{ color: "red" }}>*</span>
            <select
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              name="propertyType"
              value={formData.propertyType}
              onChange={handleChange}
            >
              <option value="">Select</option>
              <option value="servicing">Residential</option>
              <option value="manufacturing">Commercial</option>
              <option value="retailing">Industrial</option>
            </select>
          </label>
          {errors.propertyType && (
            <p className="text-red-500 text-xs italic">{errors.propertyType}</p>
          )}
        </div>
        <div className="mb-4">
          <label className="block text-gray-700 text-sm font-bold mb-2">
            Property Value:<span style={{ color: "red" }}>*</span>
            <input
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              name="propertyValue"
              value={numberToIndianFormat(formData.propertyValue)}
              onChange={(e) => {
                const value = Number(e.target.value.replace(/,/g, ""));
                if (!isNaN(value)) {
                  setFormData({
                    ...formData,
                    propertyValue: value,
                  });
                }
              }}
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
            ₹ {numberToIndianFormat(finalEligibility?.toFixed(2) || 0)}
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
