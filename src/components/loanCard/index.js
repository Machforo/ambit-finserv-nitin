"use client";
import React, { useEffect, useRef, useState } from "react";
import RangeInput from "../rangeInput";
import ButtonGroup from "../buttonGroup";
import Button from "../button";
import { RiArrowDownSFill } from "react-icons/ri";
import { useRouter } from "next/navigation";
import PieChart from "../pieChart";
import EligibilityCalculator from "../EligibilityCalculator/EligibilityCalculator";
import { numberToIndianFormat } from "@/src/utils/commaFormate";
import useDebounce from "@/src/utils/useDebounce";
const LoanCard = () => {
  const [loanAmount, setLoanAmount] = useState(100000); // Default value
  const [loanDuration, setLoanDuration] = useState(1); // Default value
  const [interestRate, setInterestRate] = useState(12); // Default value
  const [monthlyEmi, setMonthlyEmi] = useState(0);
  const [interestAmount, setInterestAmount] = useState(0);
  const [payableAmount, setPayableAmount] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState("Loan Type");
  const [selectedCal, setSelectedCal] = useState("EMI");
  const [active, setActive] = useState("year");
  const [showSubMenu, setShowSubMenu] = useState(false);
  const isLoanTypeSelected = selectedItem !== "Loan Type";
  const [error, setError] = useState({
    loanAmount: "",
    loanDuration: "",
    interestRate: "",
  });
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
        setShowSubMenu(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [dropdownRef]);

  const loanAmountDebounce = useDebounce(loanAmount, 500);
  useEffect(() => {
    if (loanAmountDebounce < minLoanAmount && loanAmountDebounce !== 0) {
      setError((prev) => ({
        ...prev,
        loanAmount: `Loan Amount must be between ${numberToIndianFormat(
          minLoanAmount
        )} and ${numberToIndianFormat(maxLoanAmount)} `,
      })); // Set error if below min after debounce
    } else if (loanAmountDebounce >= minLoanAmount) {
      setError((prev) => ({ ...prev, loanAmount: "" })); // Clear error if within range after debounce
    }
  }, [loanAmountDebounce]);

  const loanDurationDebounce = useDebounce(loanDuration, 500);
  useEffect(() => {
    if (loanDurationDebounce <= 0 && loanDurationDebounce !== 0) {
      setError((prev) => ({
        ...prev,
        loanDuration: `Loan Tenure must be between ${minLoanTenure} and ${maxLoanTenure} `,
      })); // Set error if below min after debounce
    } else if (loanDurationDebounce > 0) {
      setError((prev) => ({ ...prev, loanDuration: "" })); // Clear error if within range after debounce
    }
  }, [loanDurationDebounce]);

  const interestRateDebounce = useDebounce(interestRate, 500);
  useEffect(() => {
    if (interestRateDebounce < minLoanRate && interestRateDebounce !== 0) {
      setError((prev) => ({
        ...prev,
        interestRate: `Interest Rate must be between ${minLoanRate} and ${maxLoanRate}`,
      })); // Set error if below min after debounce
    } else if (interestRateDebounce >= minLoanRate) {
      setError((prev) => ({ ...prev, interestRate: "" })); // Clear error if within range after debounce
    }
  }, [interestRateDebounce]);

  const changeError = (name) => {
    if (name === "loanAmount") {
      setError((prev) => ({ ...prev, loanAmount: "" }));
    }
    if (name === "duration") {
      setError((prev) => ({ ...prev, loanDuration: "" }));
    }
    if (name === "rate") {
      setError((prev) => ({ ...prev, interestRate: "" }));
    }
  };
  useEffect(() => {
    setLoanDuration(1);
    setError((prev) => ({ ...prev, loanDuration: "" }));
  }, [active]);

  useEffect(() => {
    if (selectedItem === "Vyapar Loan") {
      setInterestRate(12);
    } else if (selectedItem === "Udyam Loan") {
      setInterestRate(16);
    } else setInterestRate(12);
  }, []);

  const minLoanAmount =
    selectedItem === "Vyapar Loan"
      ? 100000
      : selectedItem === "Udyam Loan"
        ? 100000
        : 100000;
  const maxLoanAmount =
    selectedItem === "Used Commercial Vehicle Loan"
      ? 3500000
      : selectedItem === "Used Car Loan"
        ? 3500000
        : selectedItem === "Udyam Loan"
          ? 5000000
          : 30000000;
  const minLoanTenure =
    selectedItem === "Vyapar Loan" ? 1 : selectedItem === "Udyam Loan" ? 1 : 1;
  const maxLoanTenure =
    selectedItem === "Used Commercial Vehicle Loan"
      ? 6
      : selectedItem === "Used Car Loan"
        ? 6
        : selectedItem === "Udyam Loan"
          ? 3
          : 15;
  const minMonLoanTenure =
    selectedItem === "Vyapar Loan" ? 1 : selectedItem === "Udyam Loan" ? 1 : 1;
  const maxMonLoanTenure =
    selectedItem === "Used Commercial Vehicle Loan"
      ? 72
      : selectedItem === "Used Car Loan"
        ? 72
        : selectedItem === "Udyam Loan"
          ? 36
          : 180;
  const minLoanRate =
    selectedItem === "Vyapar Loan"
      ? 12
      : selectedItem === "Udyam Loan"
        ? 16
        : 12;
  const maxLoanRate =
    selectedItem === "Used Commercial Vehicle Loan"
      ? 19
      : selectedItem === "Used Car Loan"
        ? 19
        : selectedItem === "Udyam Loan"
          ? 35
          : 28;

  const handleItemClick = (item) => {
    if (item === "Vyapar Loan") {
      setLoanAmount(100000);
      setLoanDuration(1);
      setInterestRate(12);
    }
    if (item === "Udyam Loan") {
      setLoanAmount(100000);
      setLoanDuration(1);
      setInterestRate(16);
    }
    if (item === "Used Commercial Vehicle Loan" || "Used Car Loan") {
      setLoanAmount(100000);
      setLoanDuration(1);
      setInterestRate(12);
    }
    setSelectedItem(item);
    setIsOpen(false);
    setShowSubMenu(false);
  };

  const router = useRouter();
  const calculate = () => {
    const amount = parseFloat(loanAmount);
    const duration = parseInt(loanDuration);
    const rate = parseFloat(interestRate);

    if (
      isNaN(amount) ||
      isNaN(duration) ||
      isNaN(rate) ||
      amount < minLoanAmount ||
      amount > maxLoanAmount ||
      duration < minLoanTenure ||
      (active === "year" && duration > maxLoanTenure) ||
      (active === "month" && duration > maxMonLoanTenure) ||
      rate < minLoanRate ||
      rate > maxLoanRate
    ) {
      setMonthlyEmi(0);
      setInterestAmount(0);
      setPayableAmount(0);
      return;
    }

    const monthlyInterestRate = rate / 100 / 12;
    let numberOfPayments = duration;
    if (active === "year") {
      numberOfPayments = duration * 12;
    }

    const emi =
      (amount *
        monthlyInterestRate *
        Math.pow(1 + monthlyInterestRate, numberOfPayments)) /
      (Math.pow(1 + monthlyInterestRate, numberOfPayments) - 1);
    const totalAmountPayable = emi * numberOfPayments;
    const totalInterestAmount = totalAmountPayable - amount;

    setMonthlyEmi(emi.toFixed(2));
    setInterestAmount(totalInterestAmount.toFixed(2));
    setPayableAmount(totalAmountPayable.toFixed(2));
  };

  useEffect(() => {
    calculate();
  }, [loanAmount, loanDuration, interestRate, active]);

  const onClickSubmit = () => {
    const applyUrlByLoanType = {
      "Vyapar Loan": "https://finvest.ambit.co/apply/secured-business-loan",
      "Udyam Loan": "https://finvest.ambit.co/apply/unsecured-business-loan",
      "Used Car Loan": "https://finvest.ambit.co/apply/parivahan/used-car-loan",
      "Used Commercial Vehicle Loan":
        "https://finvest.ambit.co/apply/parivahan/used-commercial-vehicle-loan",
    };

    const targetUrl = applyUrlByLoanType[selectedItem];
    if (targetUrl) {
      window.location.href = targetUrl;
      return;
    }

    router.push("/apply");
  };

  return (
    <div
      id="loancalculator" // Updated ID to match the URL hash exactly
      className="relative   bg-cover bg-no-repeat my-4 md:my-0 md:mt-2 "
    >
      <h1 className="font-medium text-2xl text-center mb-1 ">
        Discover Your Financial Fit
      </h1>
      <h2 className="uppercase text-5xl font-bold text-center text-[rgb(0,0,0)]">
        <span className="text-[rgb(0,0,0)] font-bold">LOAN</span> CALCULATOR
      </h2>
      <h1 className="text-2xl font-medium text-center mb-3">
        At Your Service!
      </h1>
      <div className="flex sm:flex-row flex-col space-y-4 sm:space-y-0  justify-center gap-x-5 md:gap-x-32 md:mb-4">
        <div
          ref={dropdownRef}
          className="relative cursor-pointer w-fit mx-auto sm:mx-0"
        >
          <p className="absolute -top-4 left-0 text-xs text-[#e72831] font-semibold whitespace-nowrap">
            Note: Need to Select
          </p>
          <input
            type="text"
            value={selectedItem}
            readOnly
            className="flex  cursor-pointer mx-auto sm:mx-0 items-center justify-between px-4 pr-10 py-2 text-gray-700 bg-[#f1f3f2] rounded-md focus:outline-none focus:bg-gray-300 font-semibold"
            onClick={() => setIsOpen(!isOpen)}
          />
          <RiArrowDownSFill
            onClick={() => setIsOpen(!isOpen)}
            size={24}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-700"
          />
          {isOpen && (
            <div className="absolute  z-10 right-0  mt-2 w-full !bg-[#f1f3f2] border border-gray-200 rounded-md shadow-lg font-semibold">
              <button
                className="block px-4 py-2 text-gray-800 hover:bg-gray-100 w-full text-left font-semibold"
                onClick={() => handleItemClick("Vyapar Loan")}
              >
                Vyapar Loan
              </button>
              <button
                className="block px-4 py-2 text-gray-800 hover:bg-gray-100 w-full text-left font-semibold"
                onClick={() => handleItemClick("Udyam Loan")}
              >
                Udyam Loan
              </button>
              <button
                className="relative block px-4 py-2 text-gray-800 hover:bg-gray-100 w-full text-left font-semibold"
                onClick={() => setShowSubMenu(!showSubMenu)}
              >
                Parivahan Loan
                <RiArrowDownSFill
                  onClick={(e) => {
                    setShowSubMenu(!showSubMenu);
                  }}
                  size={24}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-700"
                />
              </button>
              {showSubMenu && (
                <div className="absolute left-0 mt-2  bg-[#f1f3f2] border border-gray-200 rounded-md shadow-lg">
                  <button
                    className="block px-4 pr-8 py-2 text-gray-800 hover:bg-gray-100 w-full text-left font-semibold"
                    onClick={() => {
                      handleItemClick("Used Car Loan");
                      setSelectedCal("EMI");
                    }}
                  >
                    Used Car Loan
                  </button>
                  <button
                    className="block px-4 pr-8 py-2 text-gray-800 hover:bg-gray-100 w-full text-left font-semibold"
                    onClick={() => {
                      handleItemClick("Used Commercial Vehicle Loan");
                      setSelectedCal("EMI");
                    }}
                  >
                    Used Commercial Vehicle Loan
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
        <Button
          onClick={() => setSelectedCal("EMI")}
          title="EMI Calculator"
          containerStyle={{ color: "#434343" }}
          classNames={`!bg-[#f1f3f2] mx-auto sm:mx-0   duration-150 ${selectedCal == "EMI" && "!bg-black !text-white"
            }`}
        />
        <Button
          onClick={() => {
            if (selectedItem === "Loan Type") {
              alert("Please select loan type");
            } else if (selectedItem === "Used Car Loan") {
              alert(
                "Eligibility Calculator for selected type is not available"
              );
            } else if (selectedItem === "Used Commercial Vehicle Loan") {
              alert(
                "Eligibility Calculator for selected type is not available"
              );
            } else setSelectedCal("Eligibility");
          }}
          title="Eligibility Calculator"
          containerStyle={{ color: "#434343" }}
          classNames={`!bg-[#f1f3f2] mx-auto sm:mx-0   duration-150 ${selectedCal == "Eligibility" && "!bg-black !text-white"
            }`}
        />
      </div>
      {selectedCal == "EMI" ? (
        <div className="md:mb-8 w-[80%] lg:w-[70%] mx-auto bg-white lg:h-[385px] shadow-inner border rounded-3xl  flex flex-col space-y-4 md:space-y-0 md:flex-row ">
          <div className="w-full md:w-[50%] px-5 pt-8   bg-[#ffffff] shadow-inner border rounded-3xl  ">
            <div>
              <div className="flex justify-between items-center mb-2 relative">
                <p className=" text-base sm:text-xl font-semibold text-[#e72831]">
                  Loan Amount
                </p>
                <input
                  className="w-[200px] px-2 py-1 rounded-xl border-[#e9e9e9] border-2 text-[#9e9e9e] font-semibold flex justify-center"
                  style={{ cursor: !isLoanTypeSelected ? 'not-allowed' : 'text' }}
                  value={
                    loanAmount === 0 ? "" : numberToIndianFormat(loanAmount)
                  }
                  placeholder="Enter Amount" // Placeholder added
                  disabled={!isLoanTypeSelected}
                  onChange={(e) => {
                    let value = e.target.value.replace(/,/g, "");
                    if (value === "") {
                      setLoanAmount(0);
                      setError((prev) => ({
                        ...prev,
                        loanAmount: "Loan Amount is required",
                      })); // Error for empty input
                      return;
                    }
                    const numValue = Number(value);
                    if (!isNaN(numValue)) {
                      setLoanAmount(numValue); // Update state immediately with typed value
                      if (
                        numValue >= minLoanAmount &&
                        numValue <= maxLoanAmount
                      ) {
                        setError((prev) => ({ ...prev, loanAmount: "" })); // Clear error if in range
                      } else if (numValue < minLoanAmount) {
                        setError((prev) => ({
                          ...prev,
                          loanAmount: `Loan Amount must be between ${numberToIndianFormat(
                            minLoanAmount
                          )} and ${numberToIndianFormat(maxLoanAmount)} `,
                        })); // Error if below min
                      } else if (numValue > maxLoanAmount) {
                        setError((prev) => ({
                          ...prev,
                          loanAmount: `Loan Amount must be between ${numberToIndianFormat(
                            minLoanAmount
                          )} and ${numberToIndianFormat(maxLoanAmount)} `,
                        })); // Error if above max
                      }
                    }
                  }}
                  min={minLoanAmount}
                  max={maxLoanAmount}
                />
                <p className="text-xs text-red-500 absolute right-0 -bottom-4 ">
                  {error.loanAmount}
                </p>
              </div>
              <RangeInput
                min={minLoanAmount}
                max={maxLoanAmount}
                value={loanAmount}
                error={changeError}
                name="loanAmount"
                onChange={setLoanAmount}
                minTitle={<span>₹{numberToIndianFormat(minLoanAmount)}</span>}
                maxTitle={<span>₹{numberToIndianFormat(maxLoanAmount)}</span>}
                disabled={!isLoanTypeSelected}
                style={{ background: "#f68c28" }}
              />
            </div>
            <div className="mt-[15px]">
              <div className="flex justify-between items-center mb-2 relative">
                <p className="text-base sm:text-xl font-semibold text-[#e72831]">
                  Loan Tenure
                </p>
                {active === "year" && (
                  <input
                    className="w-[120px] px-2 py-1 rounded-xl border-[#e9e9e9] border-2 text-[#9e9e9e] font-semibold flex justify-center"
                    style={{ cursor: !isLoanTypeSelected ? 'not-allowed' : 'text' }}
                    value={loanDuration === 0 ? "" : loanDuration}
                    placeholder="Enter Tenure" // Placeholder added
                    disabled={!isLoanTypeSelected}
                    onChange={(e) => {
                      const value = e.target.value.replace(/,/g, "");
                      if (value === "") {
                        setLoanDuration(0);
                        setError((prev) => ({
                          ...prev,
                          loanDuration: "Loan Tenure is required",
                        })); // Error for empty input
                        return;
                      }
                      const numValue = Number(value);
                      if (!isNaN(numValue)) {
                        setLoanDuration(numValue); // Update state immediately
                        if (active === "year") {
                          if (
                            numValue >= minLoanTenure &&
                            numValue <= maxLoanTenure
                          ) {
                            setError((prev) => ({ ...prev, loanDuration: "" }));
                          } else if (numValue < minLoanTenure) {
                            setError((prev) => ({
                              ...prev,
                              loanDuration: `Loan Tenure must be between ${minLoanTenure} and ${maxLoanTenure} `,
                            }));
                          } else if (numValue > maxLoanTenure) {
                            setError((prev) => ({
                              ...prev,
                              loanDuration: `Loan Tenure must be between ${minLoanTenure} and ${maxLoanTenure} `,
                            }));
                          }
                        } else if (active === "month") {
                          if (
                            numValue >= minMonLoanTenure &&
                            numValue <= maxMonLoanTenure
                          ) {
                            setError((prev) => ({ ...prev, loanDuration: "" }));
                          } else if (numValue < minMonLoanTenure) {
                            setError((prev) => ({
                              ...prev,
                              loanDuration: `Loan Tenure must be between ${minMonLoanTenure} and ${maxMonLoanTenure} `,
                            }));
                          } else if (numValue > maxMonLoanTenure) {
                            setError((prev) => ({
                              ...prev,
                              loanDuration: `Loan Tenure must be between ${minMonLoanTenure} and ${maxMonLoanTenure} `,
                            }));
                          }
                        }
                      }
                    }}
                    type="number"
                    min={active === "year" ? minLoanTenure : minMonLoanTenure}
                    max={active === "year" ? maxLoanTenure : maxMonLoanTenure}
                  />
                )}
                {active === "month" && (
                  <input
                    className="w-[100px] px-2 py-1 rounded-xl border-[#e9e9e9] border-2 text-[#9e9e9e] font-semibold flex justify-center"
                    style={{ cursor: !isLoanTypeSelected ? 'not-allowed' : 'text' }}
                    value={loanDuration === 0 ? "" : loanDuration}
                    placeholder="Enter Tenure" // Placeholder added
                    disabled={!isLoanTypeSelected}
                    onChange={(e) => {
                      const value = e.target.value.replace(/,/g, "");
                      if (value === "") {
                        setLoanDuration(0);
                        setError((prev) => ({
                          ...prev,
                          loanDuration: "Loan Tenure is required",
                        })); // Error for empty input
                        return;
                      }
                      const numValue = Number(value);
                      if (!isNaN(numValue)) {
                        setLoanDuration(numValue); // Update state immediately
                        if (
                          numValue >= minMonLoanTenure &&
                          numValue <= maxMonLoanTenure
                        ) {
                          setError((prev) => ({ ...prev, loanDuration: "" }));
                        } else if (numValue < minMonLoanTenure) {
                          setError((prev) => ({
                            ...prev,
                            loanDuration: `Loan Tenure must be between ${minMonLoanTenure} and ${maxMonLoanTenure} `,
                          }));
                        } else if (numValue > maxMonLoanTenure) {
                          setError((prev) => ({
                            ...prev,
                            loanDuration: `Loan Tenure must be between ${minMonLoanTenure} and ${maxMonLoanTenure} `,
                          }));
                        }
                      }
                    }}
                    type="number"
                    min={minMonLoanTenure}
                    max={maxMonLoanTenure}
                  />
                )}

                <p className="text-xs text-red-500 absolute right-0 -bottom-4 ">
                  {error.loanDuration}
                </p>
                <ButtonGroup
                  active={active}
                  setActive={setActive}
                  disabled={!isLoanTypeSelected}
                />
              </div>
              {active === "year" ? (
                <RangeInput
                  min={minLoanTenure}
                  max={maxLoanTenure}
                  value={loanDuration}
                  error={changeError}
                  name="duration"
                  onChange={setLoanDuration}
                  minTitle={`${minLoanTenure} Year`}
                  maxTitle={`${maxLoanTenure} Years`}
                  disabled={!isLoanTypeSelected}
                />
              ) : (
                <RangeInput
                  min={minMonLoanTenure}
                  max={maxMonLoanTenure}
                  value={loanDuration}
                  error={changeError}
                  name="duration"
                  onChange={setLoanDuration}
                  minTitle={`${minMonLoanTenure} month`}
                  maxTitle={`${maxMonLoanTenure} month`}
                  disabled={!isLoanTypeSelected}
                />
              )}
            </div>
            <div className="mt-[15px]">
              <div className="flex justify-between items-center mb-2 relative">
                <p className="text-base sm:text-xl font-semibold text-[#e72831]">
                  Interest Rate
                </p>
                <input
                  className="w-[200px] px-2 py-1 rounded-xl border-[#e9e9e9] border-2 text-[#9e9e9e] font-semibold flex justify-between items-center"
                  style={{ cursor: !isLoanTypeSelected ? 'not-allowed' : 'text' }}
                  value={interestRate === 0 ? "" : interestRate}
                  placeholder="Enter Rate" // Placeholder added
                  disabled={!isLoanTypeSelected}
                  onChange={(e) => {
                    let value = e.target.value.replace(/,/g, "");
                    if (value === "") {
                      setInterestRate(0);
                      setError((prev) => ({
                        ...prev,
                        interestRate: "Interest Rate is required",
                      })); // Error for empty input
                      return;
                    }
                    let numValue = parseFloat(value);
                    if (!isNaN(numValue)) {
                      setInterestRate(numValue); // Update state immediately
                      if (numValue >= minLoanRate && numValue <= maxLoanRate) {
                        setError((prev) => ({ ...prev, interestRate: "" }));
                      } else if (numValue < minLoanRate) {
                        setError((prev) => ({
                          ...prev,
                          interestRate: `Interest Rate must be between ${minLoanRate} and ${maxLoanRate}`,
                        }));
                      } else if (numValue > maxLoanRate) {
                        setError((prev) => ({
                          ...prev,
                          interestRate: `Interest Rate must be between ${minLoanRate} and ${maxLoanRate}`,
                        }));
                      }
                    }
                  }}
                  min={minLoanRate}
                  max={maxLoanRate}
                  step={0.1}
                  type="number"
                />
                <p className="text-xs text-red-500 absolute right-0 -bottom-4 ">
                  {error.interestRate}
                </p>
              </div>
              <RangeInput
                min={minLoanRate}
                max={maxLoanRate}
                value={interestRate}
                error={changeError}
                name="rate"
                step={0.1}
                onChange={setInterestRate}
                minTitle={`${minLoanRate}% p.a.`}
                maxTitle={`${maxLoanRate}% p.a.`}
                disabled={!isLoanTypeSelected}
              />
            </div>
          </div>
          <div className="w-full   md:w-[50%] flex flex-col space-y-1 pb-2 md:pb-0 items-center  ">
            <div className="bg-[#e8eced] w-[250px] py-3 rounded-2xl mt-3  flex justify-center items-center flex-col">
              <p className="text-[#2d292d] font-medium text-xl ">Monthly EMI</p>
              <p className="text-[#e72831] font-medium text-xl mt-1">
                ₹{numberToIndianFormat(Math.round(monthlyEmi))}*
              </p>
            </div>
            <div className=" hidden md:inline-flex  ">
              <PieChart interest={interestAmount} payable={payableAmount} />
            </div>
            <div className="flex flex-row-reverse w-full justify-center gap-5 px-10">
              <div className=" flex items-baseline gap-2">
                <div className="w-[10px] h-[10px] rounded-full bg-[#9E9E9E]"></div>
                <div>
                  <p className="text-md 2xl:xl:text-md  text-black font-semibold">
                    Total Interest Payable
                  </p>
                  <p className="text-lg 2xl:text-lg font-semibold !text-[#e31e22]">
                    ₹{numberToIndianFormat(Math.round(interestAmount))}*
                  </p>
                </div>
              </div>
              <div className=" flex items-baseline gap-2">
                <div className="w-[10px] h-[10px] rounded-full bg-black"></div>
                <div>
                  <p className="text-md 2xl:text-md text-black font-semibold">
                    Total Amount Payable
                  </p>
                  <p className="text-lg 2xl:text-lg font-semibold !text-[#e31e22]">
                    ₹{numberToIndianFormat(Math.round(payableAmount))}*
                  </p>
                </div>
              </div>
            </div>
            <Button onClick={onClickSubmit} disabled={!isLoanTypeSelected} />
          </div>
        </div>
      ) : (
        <EligibilityCalculator selectedItem={selectedItem} />
      )}
    </div>
  );
};

export default LoanCard;
