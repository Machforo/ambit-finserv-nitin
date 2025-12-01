"use client";
import React, { useState, useRef, useEffect } from "react";
import data from "./data.json";
import { format, parse, differenceInYears } from "date-fns";
import commaNumber from "comma-number";
import VyaparEligibility from "./VyaparEligibility";
import { numberToIndianFormat } from "@/src/utils/commaFormate";
import { RiArrowDropDownLine } from "react-icons/ri";
import { useRouter } from "next/navigation";
const EligibilityCalculator = ({
  selectedItem,
  eligibilityHeading,
  description ="Ambit Finvest offers you the maximum business loan against your property. Simply enter your details, and our secured business loan eligibility calculator will quickly estimate the loan amount you're eligible for, allowing you to plan more effectively and compare loan options with ease.",
  eligibilitySubHeading,
  onDataUpdate,
  onEligibilityResult,
  prefilledDob,
  onEligibilitySubmission,
  loading,
  hideApplyNowButton=false
}) => {
  const router = useRouter();
  const [isOpenDropDown, setIsOpenDropDown] = useState(false);
  const [isOpenDropDown2, setIsOpenDropDown2] = useState(false);
  const [value, setValue] = useState(60);
  const [value2, setValue2] = useState("Others");
  const dropdownRef = useRef(null);
  const [selectedSalary, setSelectedSalary] = useState(
    data.netSalary.buttonText
  );
  const [selectedEmi, setSelectedEmi] = useState(data.monthlyEMIsRange.num);

  const calculateLoanAmount = () => {
    const emi = Number(selectedEmi) === 0 ? 100 : Number(selectedEmi);

    console.log(emi, selectedEmi, "setEMMI");
    const values = (value * Number(selectedSalary) * 100) / emi;
    return values?.toFixed(2);
  };

  console.log(calculateLoanAmount());

  const handleSalaryChange = (event) => {
    setSelectedSalary(event.target.value);
  };

  const handleEmiChange = (event) => {
    setSelectedEmi(event.target.value);
  };
  const useOutsideClick = (ref, callback) => {
    useEffect(() => {
      const handleClickOutside = (event) => {
        if (ref.current && !ref.current.contains(event.target)) {
          callback();
        }
      };

      document.addEventListener("click", handleClickOutside);

      return () => {
        document.removeEventListener("click", handleClickOutside);
      };
    }, [ref, callback]);
  };

  const closeDropdown = () => {
    return setIsOpenDropDown2(false), setIsOpenDropDown(false);
  };

  useOutsideClick(dropdownRef, closeDropdown);
  const dropdownHandler = () => {
    setIsOpenDropDown(!isOpenDropDown);
  };
  const dropdownHandler2 = () => {
    setIsOpenDropDown2(!isOpenDropDown2);
  };
  const [formData, setFormData] = useState({
    dob: prefilledDob || "",
    businessVintage: 0,
    annualTurnover: 0,
    natureOfBusiness: "",
    avgMonthlyBankBalance: 0,
    existingEmiObligations: 0,
  });

  const [errors, setErrors] = useState({});
  const [age, setAge] = useState(null);
  const [eligibility, setEligibility] = useState(0);
  useEffect(() => {
    setErrors((prev) => ({ ...prev, dob: "" }));
  }, [formData.dob]);

  // Update DOB when prefilledDob changes
  useEffect(() => {
    if (prefilledDob) {
      setFormData(prev => ({
        ...prev,
        dob: prefilledDob
      }));
    }
  }, [prefilledDob]);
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

  // Update parent component when eligibility is calculated
  useEffect(() => {
    if (onEligibilityResult && eligibility > 0) {
      onEligibilityResult({
        amount: eligibility,
        type: "income-based"
      });
    }
  }, [eligibility]); // Removed onEligibilityResult from dependencies to prevent infinite loop
  console.log(errors, "errors");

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
    } = formData;
    const businessProfitMargins = {
      servicing: 0.15,
      manufacturing: 0.1,
      retailing: 0.08,
      trading: 0.05,
    };
    const profitMargin = businessProfitMargins[natureOfBusiness.toLowerCase()];
    const FOIR = 0.8;

    const eligibleEMIIncomeBased =
      (annualTurnover * profitMargin * FOIR) / 12 - existingEmiObligations;

    // Check if eligibleEMIIncomeBased is less than 0, set eligibility to 0
    if (eligibleEMIIncomeBased <= 0) {
      setEligibility(0);
      return;
    }

    const monthlyInterestRate = 0.18 / 12; // 18% annual interest rate
    const numberOfMonths = 36;

    const principalIncomeBased =
      (eligibleEMIIncomeBased *
        ((1 + monthlyInterestRate) ** numberOfMonths - 1)) /
      (monthlyInterestRate * (1 + monthlyInterestRate) ** numberOfMonths);

    // Banking based eligibility
    let loanAmount = 0;
    if (eligibleEMIIncomeBased <= avgMonthlyBankBalance * 1.5) {
      loanAmount = eligibleEMIIncomeBased / 1.5;
    } else if (eligibleEMIIncomeBased <= avgMonthlyBankBalance * 2) {
      loanAmount = eligibleEMIIncomeBased / 2;
    } else if (eligibleEMIIncomeBased <= avgMonthlyBankBalance * 2.5) {
      loanAmount = eligibleEMIIncomeBased / 2.5;
    } else {
      loanAmount = eligibleEMIIncomeBased / 3;
    }

    const principalBankingBased =
      (loanAmount * ((1 + monthlyInterestRate) ** numberOfMonths - 1)) /
      (monthlyInterestRate * (1 + monthlyInterestRate) ** numberOfMonths);
    const ans = Math.max(principalIncomeBased, principalBankingBased);
    setEligibility(isNaN(ans) ? 0 : ans);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    calculateEligibility();
  };
  return (
    <div className=" mt-0 mb-16 mx-auto w-full max-w-7xl shadow-lg rounded-3xl shadow-[rgba(0,0,0,0.3)] px-4">
      <div className=" border-2 border-solid rounded-2xl mt-5 border-slate-200 p-5 md:p-8 ">
        <h2 className=" font-bold text-3xl lg:text-4xl mb-5 text-gray-800">
          {/* {data.header.title} */}
          {eligibilityHeading}
          {/* {console.log(data.header.title)} */}
        </h2>
        <div className="">
          <h3 className="font-medium text-xl lg:text-2xl  mb-4 text-gray-700">
            {eligibilitySubHeading}
          </h3>
          <p className="mb-8 w-[95%] text-start text-md  lg:text-md text-gray-500">
            {description}
          </p>
        </div>
        {selectedItem === "Udyam Loan" ? (
          <div className="flex justify-between flex-col lg:flex-row">
            <form
              className="max-w-lg mx-auto p-8 bg-[#f5f5f5] shadow-lg rounded-lg"
              onSubmit={handleSubmit}
            >
              <div className="mb-4">
                <label className="block text-gray-700 text-sm font-bold mb-2">
                  Date of Birth (DD/MM/YYYY):
                  <span style={{ color: "red" }}>*</span>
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
                  Business Vintage (Years):
                  <span style={{ color: "red" }}>*</span>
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
                  Annual Turnover (₹):<span style={{ color: "red" }}>*</span>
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
              </div>

              {/* <div className="mb-4">
                <label className="block text-gray-700 text-sm font-bold mb-2">
                  Average Monthly Bank Balance:
                  <span style={{ color: "red" }}>*</span>
                  <input
                    className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                    name="avgMonthlyBankBalance"
                    value={numberToIndianFormat(formData.avgMonthlyBankBalance)}
                    onChange={(e) => {
                      const value = Number(e.target.value.replace(/,/g, ""));
                      if (!isNaN(value)) {
                        setFormData({
                          ...formData,
                          avgMonthlyBankBalance: value,
                        });
                      }
                    }}
                  />
                </label>
              </div> */}

              <div className="mb-4">
                <label className="block text-gray-700 text-sm font-bold mb-2">
                  Existing Monthly EMI Obligations:
                  <span style={{ color: "red" }}>*</span>
                  <input
                    className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                    name="existingEmiObligations"
                    value={numberToIndianFormat(
                      formData.existingEmiObligations
                    )}
                    onChange={(e) => {
                      const value = Number(e.target.value.replace(/,/g, ""));
                      if (!isNaN(value)) {
                        setFormData({
                          ...formData,
                          existingEmiObligations: value,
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
                      existingEmiObligations,
                      avgMonthlyBankBalance,
                    } = formData;

                    const businessProfitMargins = {
                      servicing: 0.15,
                      manufacturing: 0.1,
                      retailing: 0.08,
                      trading: 0.05,
                    };
                    const profitMargin = businessProfitMargins[natureOfBusiness.toLowerCase()];
                    const FOIR = 0.8;

                    const eligibleEMIIncomeBased =
                      (annualTurnover * profitMargin * FOIR) / 12 - existingEmiObligations;

                    let calculatedEligibilityAmount = 0;

                    // Check if eligibleEMIIncomeBased is less than 0, set eligibility to 0
                    if (eligibleEMIIncomeBased > 0) {
                      const monthlyInterestRate = 0.18 / 12; // 18% annual interest rate
                      const numberOfMonths = 36;

                      const principalIncomeBased =
                        (eligibleEMIIncomeBased *
                          ((1 + monthlyInterestRate) ** numberOfMonths - 1)) /
                        (monthlyInterestRate * (1 + monthlyInterestRate) ** numberOfMonths);

                      // Banking based eligibility
                      let loanAmount = 0;
                      if (eligibleEMIIncomeBased <= avgMonthlyBankBalance * 1.5) {
                        loanAmount = eligibleEMIIncomeBased / 1.5;
                      } else if (eligibleEMIIncomeBased <= avgMonthlyBankBalance * 2) {
                        loanAmount = eligibleEMIIncomeBased / 2;
                      } else if (eligibleEMIIncomeBased <= avgMonthlyBankBalance * 2.5) {
                        loanAmount = eligibleEMIIncomeBased / 2.5;
                      } else {
                        loanAmount = eligibleEMIIncomeBased / 3;
                      }

                      const principalBankingBased =
                        (loanAmount * ((1 + monthlyInterestRate) ** numberOfMonths - 1)) /
                        (monthlyInterestRate * (1 + monthlyInterestRate) ** numberOfMonths);
                      
                      calculatedEligibilityAmount = Math.max(principalIncomeBased, principalBankingBased);
                      calculatedEligibilityAmount = isNaN(calculatedEligibilityAmount) ? 0 : calculatedEligibilityAmount;
                    }

                    // Also call the original function to update the UI
                    calculateEligibility();

                    console.log("EligibilityCalculator - Sending form data:", formData);
                    console.log("EligibilityCalculator - Calculated eligibility amount:", calculatedEligibilityAmount);

                    if (onEligibilitySubmission) {
                      // Include the calculated eligibility amount in the submission data
                      const submissionData = {
                        ...formData,
                        eligibilityAmount: calculatedEligibilityAmount,
                        eligibilityType: "income-based",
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
                <p className="text-xl text-center">
                  {data.eligibleAmount.title}
                </p>
                <p className="text-xl text-center">
                  {data.eligibleAmount.amountText}
                </p>
                <p className="text-2xl font-bold text-center">
                  ₹{" "}
                  {numberToIndianFormat(Math.abs(eligibility?.toFixed(0))) || 0}
                </p>
              </div>
              <button
                type="button"
                onClick={() => router.push('/apply/unsecured-business-loan')}
                className="text-[22px] font-bold text-center bg-[#f30402] text-white px-8 py-1 mb-6 mt-2 rounded-md shadow-md"
              >
                {data.button.applyNow}
              </button>
            </div>
          </div>
        ) : selectedItem === "Vyapar Loan" ? (
          <VyaparEligibility 
            onDataUpdate={onDataUpdate}
            onEligibilityResult={onEligibilityResult}
            prefilledDob={prefilledDob}
            onEligibilitySubmission={onEligibilitySubmission}
            loading={loading}
          />
        ) : (
          <div className="flex justify-between flex-col lg:flex-row">
            <div
              ref={dropdownRef}
              className="flex w-[100%] lg:w-[49%] justify-between mb-8 flex-col gap-8 items-center bg-[#f5f5f5] px-4 py-8"
            >
              <div className="flex justify-between flex-col lg:flex-row w-[100%] relative">
                <div className="">
                  <p className="text-[20px]">{data.dropdown.tenure.label}</p>
                  <p className="text-[10px]">{data.dropdown.tenure.range}</p>
                </div>
                <button
                  onClick={dropdownHandler}
                  className={`shadow-lg bg-white lg:w-[267px] w-[100%] py-2 my-1 rounded-lg text-[16px] ${
                    isOpenDropDown ? "border-2 border-blue-500" : ""
                  }`}
                >
                  {value} Months
                </button>

                {isOpenDropDown !== false && (
                  <ul className="shadow-lg lg:w-[269px] w-[100%] absolute right-0 lg:bottom-[-145px] md:bottom-[-139px] sm:bottom-[-135px] bottom-[-132px] z-30 rounded-lg border-[1px] border-gray-500">
                    {data.dropdown.tenure.options.map((item, index) => {
                      return (
                        <li
                          key={index}
                          className={`lg:w-[267px] w-[100%] border-gray-200 border-b-[1px] ${
                            index === 4 && "border-b-[0px]"
                          }`}
                        >
                          <button
                            className={`items-center bg-white py-1 border1 hover:bg-[#f30402] hover:text-white ${
                              index === 0 && "rounded-t-lg"
                            } ${
                              index === 4 && "rounded-b-lg"
                            }  lg:w-[267px] text-[14px] w-[100%] `}
                            onClick={() => {
                              setIsOpenDropDown(false);
                              setValue(item);
                            }}
                          >
                            {item}
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
              <div className="flex justify-between flex-col lg:flex-row w-[100%] relative">
                <div className="">
                  <p className=" text-[20px]">
                    {data.dropdown.qualification.label}
                  </p>
                </div>
                <button
                  onClick={dropdownHandler2}
                  className={`shadow-lg bg-white lg:w-[267px] text-[16px] w-[100%] py-2 my-1 rounded-lg ${
                    isOpenDropDown2 ? "border-2 border-blue-500" : ""
                  }`}
                >
                  {value2}
                </button>
                {isOpenDropDown2 !== false && (
                  <ul className=" shadow-lg lg:w-[269px] w-[100%] absolute right-0 lg:bottom-[-55px] md:bottom-[-54px] sm:bottom-[-53px] bottom-[-51px] z-30 rounded-lg border-[1px] border-gray-500">
                    {data.dropdown.qualification.options.map((item, index) => {
                      return (
                        <li
                          key={`a${index}`}
                          className={`lg:w-[267px] w-[100%] border-gray-200 border-b-[1px] ${
                            index === 1 && "border-b-[0px]"
                          }`}
                        >
                          <button
                            className={`items-center bg-white py-1 border1 hover:bg-[#f30402] hover:text-white ${
                              index === 0 && "rounded-t-lg"
                            } ${
                              index === 1 && "rounded-b-lg"
                            }  lg:w-[267px] text-[14px] w-[100%] `}
                            onClick={() => {
                              setIsOpenDropDown2(false);
                              setValue2(item);
                            }}
                          >
                            {item}
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
              <div className="flex justify-between flex-col lg:flex-row w-[100%]">
                <div className="">
                  <p className=" text-[20px]">{data.netSalary.title}</p>
                </div>
                <input
                  type={data.netSalaryRange.type1}
                  value={selectedSalary}
                  onChange={handleSalaryChange}
                  className="shadow-lg bg-white lg:w-[267px] text-[16px] w-[100%] py-2 my-1 rounded-lg text-center"
                />
              </div>
              <div className="w-[100%]">
                <input
                  type={data.netSalaryRange.type2}
                  name="salaryRange"
                  id="salaryRange"
                  min={data.netSalaryRange.min}
                  max={data.netSalaryRange.max}
                  defaultValue={100000}
                  onChange={handleSalaryChange}
                  step="1"
                />

                <div className="flex justify-between ">
                  <p className="text-[16px]">₹ {data.netSalaryRange.min}</p>
                  <p className="text-[16px]">₹ {data.netSalaryRange.max}</p>
                </div>
              </div>
              <div className="flex justify-between flex-col lg:flex-row w-[100%]">
                <div className="">
                  <p className="text-[20px]">{data.monthlyEMIs.title}</p>
                </div>
                <input
                  type={data.netSalaryRange.type1}
                  value={selectedEmi}
                  onChange={handleEmiChange}
                  className="shadow-lg bg-white lg:w-[267px] text-[16px] w-[100%] py-2 my-1 rounded-lg text-center"
                />
              </div>
              <div className="w-[100%]">
                <input
                  type={data.netSalaryRange.type2}
                  name="monthlyEMI"
                  id="monthlyEMI"
                  min={data.monthlyEMIsRange.min}
                  max={data.monthlyEMIsRange.max}
                  defaultValue={100000}
                  onChange={handleEmiChange}
                />
                <div className="flex justify-between ">
                  <p className="text-[16px]">₹ {data.monthlyEMIsRange.min}</p>
                  <p className="text-[16px]">₹ {data.monthlyEMIsRange.max}</p>
                </div>
              </div>
              <div className="w-[100%] flex justify-center items-center">
                <button
                  className="bg-[#f30402] text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
                  onClick={calculateEligibility}
                >
                  Calculate Eligibility
                </button>
              </div>
            </div>
            <div className="border-r-2 border-black border-dashed h-[auto] w-[10px]"></div>
            <div className="mb-2 w-[100%] lg:w-[49%] flex flex-col gap-4 justify-center items-center mt-8 lg:mt-0">
              <div className="bg-[#efefef] max-w-max py-4 px-6 rounded-lg ">
                <p className="text-xl text-center">
                  {data.eligibleAmount.title}
                </p>
                <p className="text-xl text-center">
                  {data.eligibleAmount.amountText}
                </p>
                <p className="text-2xl font-bold text-center">
                  ₹ {Math.floor(10000 + Math.random() * 90000)}
                </p>
              </div>
              {hideApplyNowButton && (
              <button
                type="button"
                onClick={() => router.push('/apply/unsecured-business-loan')}
                className="text-[22px] font-bold text-center bg-[#f30402] text-white px-8 py-1 mb-6 mt-2 rounded-md shadow-md"
                >
                  {data.button.applyNow}
                </button>
              )}
            </div>
          </div>
        )}

        <div className="my-3">
          <p className="text-md ">
            <span className="font-bold">Disclaimer: </span>
            The calculator provides indicative results only. Actual loan
            interest rates will depend on the prevailing rates at the time of
            loan booking. The results are not certified by Ambit Finvest Private
            Limited (AFPL) and do not constitute an obligation, assurance,
            warranty, or financial advice from AFPL. The calculator is a tool to
            help users explore different scenarios based on their input. Use of
            the calculator is entirely at the risk of the user; AFPL is not
            responsible for any errors in the results.
          </p>
        </div>
      </div>
    </div>
  );
};

export default EligibilityCalculator;
