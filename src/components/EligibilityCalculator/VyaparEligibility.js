"use client";
import React, { useEffect, useState } from "react";
import data from "./data.json";
import { format, parse, differenceInYears } from "date-fns";
import { numberToIndianFormat } from "@/src/utils/commaFormate";
import { RiArrowDropDownLine } from "react-icons/ri";
import { useRouter } from "next/navigation";

export default function VyaparEligibility({ onDataUpdate, onEligibilityResult, prefilledDob, onEligibilitySubmission, loading }) {
  const router = useRouter();
  const [formData, setFormData] = useState({
    dob: prefilledDob || "",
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

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  // Update parent component when form data changes
  useEffect(() => {
    if (onDataUpdate) {
      onDataUpdate(formData);
    }
  }, [formData]); // Removed onDataUpdate from dependencies to prevent infinite loop

  // Update DOB when prefilledDob changes
  useEffect(() => {
    if (prefilledDob) {
      setFormData(prev => ({
        ...prev,
        dob: prefilledDob
      }));
    }
  }, [prefilledDob]);

  // Update parent component when eligibility is calculated
  useEffect(() => {
    if (onEligibilityResult && finalEligibility > 0) {
      onEligibilityResult({
        amount: finalEligibility,
        type: eligibilityIncome > eligibilityProperty ? "income-based" : "property-based"
      });
    }
  }, [finalEligibility, eligibilityIncome, eligibilityProperty]); // Removed onEligibilityResult from dependencies to prevent infinite loop

  const validateForm = () => {
    const newErrors = {};

    // Validate Date of Birth and compute age
    if (formData.dob) {
      console.log(formData.dob, "dobs");
      const age = new Date(formData.dob);
      console.log(age.getFullYear());
      const currentyear = new Date();

      if (currentyear.getFullYear() - age.getFullYear() > 60) {
        newErrors.dob = "The age should not be more than 60 years";
      }
      if (currentyear.getFullYear() - age.getFullYear() < 21) {
        newErrors.dob = "The age should not be less than 21 years";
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

    const {
      annualTurnover,
      natureOfBusiness,
      propertyValue,
      existingmonthlyEMIObligations,
      propertyType,
    } = formData;

    const businessProfitMargins = {
      servicing: 0.15,
      manufacturing: 0.1,
      retailing: 0.08,
      trading: 0.05,
    };

    const profitMargin =
      businessProfitMargins[natureOfBusiness.toLowerCase()] || 0;
    const FOIR = 0.7;

    // Calculate Income based eligibility
    const eligibleEMIIncomeBased =
      (annualTurnover * profitMargin * FOIR) / 12 -
      existingmonthlyEMIObligations;

    // Check if eligibleEMIIncomeBased is less than 0, set eligibility to 0
    if (eligibleEMIIncomeBased <= 0) {
      setEligibilityIncome(0);
      setEligibilityProperty(0);
      setFinalEligibility(0);
      return;
    }

    // Reverse calculate the Principal amount from Eligible EMI for 180 months and 12% interest
    const monthlyInterestRate12 = 0.18 / 12; // 18% annual interest rate
    const numberOfMonths180 = 180; // 180 months

    const principalIncomeBased =
      (eligibleEMIIncomeBased *
        (Math.pow(1 + monthlyInterestRate12, numberOfMonths180) - 1)) /
      (monthlyInterestRate12 *
        Math.pow(1 + monthlyInterestRate12, numberOfMonths180));

    // Calculate the loan eligibility based on property valuation
    let LTV = 0;
    switch (propertyType) {
      case "residential":
        LTV = 0.7; // Residential - 70%
        break;
      case "commercial":
        LTV = 0.65; // Commercial - 65%
        break;
      case "industrial":
        LTV = 0.6; // Industrial - 60%
        break;
      default:
        LTV = 0.7; // Default to residential LTV
    }

    const propertyEligibility = LTV * propertyValue;

    // Set the calculated values
    setEligibilityIncome(principalIncomeBased);
    setEligibilityProperty(propertyEligibility);

    // Final eligibility is the minimum of income-based and property-based eligibility
    const finalEligibilityAmount = Math.min(
      principalIncomeBased,
      propertyEligibility
    );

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
              className={`shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline ${
                prefilledDob ? "bg-gray-100 cursor-not-allowed" : "bg-white"
              }`}
              type="date"
              name="dob"
              value={formData.dob}
              onChange={handleChange}
              readOnly={!!prefilledDob}
              disabled={!!prefilledDob}
            />
          </label>
          {errors.dob && (
            <p className="text-red-500 text-xs italic">{errors.dob}</p>
          )}
          {prefilledDob && (
            <p className="text-xs text-gray-500 mt-1">
              Date of birth is automatically filled from your profile
            </p>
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
            <div className="relative">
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
              <RiArrowDropDownLine className="absolute right-0 -top-0.5 h-10 w-10" />
            </div>
          </label>
          {errors.natureOfBusiness && (
            <p className="text-red-500 text-xs italic">
              {errors.natureOfBusiness}
            </p>
          )}
        </div>

        <div className="mb-4">
          <label className="block text-gray-700 text-sm font-bold mb-2">
            Existing Monthly EMI Obligations:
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
          </label>
          <div className="relative">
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
            <RiArrowDropDownLine className="absolute right-0 -top-0.5 h-10 w-10" />
          </div>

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
          className="bg-[#f30402] text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline disabled:opacity-50 disabled:cursor-not-allowed"
          type="button"
          onClick={() => {
            if (validateForm()) {
              // Calculate eligibility directly to get immediate result
              const {
                annualTurnover,
                natureOfBusiness,
                propertyValue,
                existingmonthlyEMIObligations,
                propertyType,
              } = formData;

              // Use the correct field name for calculation
              const existingEmiObligations = existingmonthlyEMIObligations;

              console.log("VyaparEligibility - Calculation inputs:", {
                annualTurnover,
                natureOfBusiness,
                existingmonthlyEMIObligations,
                existingEmiObligations,
                propertyValue,
                propertyType
              });

              const businessProfitMargins = {
                servicing: 0.15,
                manufacturing: 0.1,
                retailing: 0.08,
                trading: 0.05,
              };

              const profitMargin =
                businessProfitMargins[natureOfBusiness.toLowerCase()] || 0;
              const FOIR = 0.7;

              console.log("VyaparEligibility - Calculation parameters:", {
                profitMargin,
                FOIR,
                monthlyIncome: (annualTurnover * profitMargin * FOIR) / 12,
                existingEmiObligations
              });

              // Calculate Income based eligibility
              const eligibleEMIIncomeBased =
                (annualTurnover * profitMargin * FOIR) / 12 -
                existingEmiObligations;

              console.log("VyaparEligibility - Eligible EMI Income Based:", eligibleEMIIncomeBased);

              let calculatedEligibilityAmount = 0;
              let calculatedEligibilityType = "income-based";

              // Check if eligibleEMIIncomeBased is less than 0, set eligibility to 0
              if (eligibleEMIIncomeBased > 0) {
                // Reverse calculate the Principal amount from Eligible EMI for 180 months and 12% interest
                const monthlyInterestRate12 = 0.18 / 12; // 18% annual interest rate
                const numberOfMonths180 = 180; // 180 months

                const principalIncomeBased =
                  (eligibleEMIIncomeBased *
                    (Math.pow(1 + monthlyInterestRate12, numberOfMonths180) - 1)) /
                  (monthlyInterestRate12 *
                    Math.pow(1 + monthlyInterestRate12, numberOfMonths180));

                // Calculate the loan eligibility based on property valuation
                let LTV = 0;
                switch (propertyType) {
                  case "residential":
                    LTV = 0.7; // Residential - 70%
                    break;
                  case "commercial":
                    LTV = 0.65; // Commercial - 65%
                    break;
                  case "industrial":
                    LTV = 0.6; // Industrial - 60%
                    break;
                  default:
                    LTV = 0.7; // Default to residential LTV
                }

                const propertyEligibility = LTV * propertyValue;

                // Final eligibility is the minimum of income-based and property-based eligibility
                calculatedEligibilityAmount = Math.min(
                  principalIncomeBased,
                  propertyEligibility
                );

                calculatedEligibilityType = principalIncomeBased > propertyEligibility ? "property-based" : "income-based";
              }

              // Also call the original function to update the UI
              calculateEligibility();

              console.log("VyaparEligibility - Sending form data:", formData);
              console.log("VyaparEligibility - Calculated eligibility amount:", calculatedEligibilityAmount);
              console.log("VyaparEligibility - Calculated eligibility type:", calculatedEligibilityType);

              if (onEligibilitySubmission) {
                // Include the calculated eligibility amount in the submission data
                const submissionData = {
                  ...formData,
                  existingEmiObligations: existingEmiObligations, // Use consistent field name
                  eligibilityAmount: calculatedEligibilityAmount,
                  eligibilityType: calculatedEligibilityType,
                  calculationTimestamp: new Date().toISOString(),
                  userAge: age
                };
                onEligibilitySubmission(submissionData);
              }
            }
          }}
          disabled={loading}
        >
          {loading ? "Submitting..." : "Check Eligibility"}
        </button>
      </form>
      <div className="border-r-2 border-black border-dashed h-[auto] w-[10px]"></div>
      <div className="mb-2 w-[100%] lg:w-[49%] flex flex-col gap-4 justify-center items-center mt-8 lg:mt-0">
        <div className="bg-[#efefef] max-w-max py-4 px-6 rounded-lg ">
          <p className="text-xl text-center">{data.eligibleAmount.title}</p>
          <p className="text-xl text-center">
            {data.eligibleAmount.amountText}
          </p>
          <p className="text-2xl font-bold text-center">
            ₹ {numberToIndianFormat(finalEligibility?.toFixed(0) || 0)}
          </p>
        </div>
        <button
          type="button"
          onClick={() => router.push('/apply/secured-business-loan')}
          className="text-[22px] font-bold text-center bg-[#f30402] text-white px-8 py-1 mb-6 mt-2 rounded-md shadow-md"
        >
          {data.button.applyNow}
        </button>
      </div>
    </div>
  );
}
