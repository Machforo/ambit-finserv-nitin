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
  const [loanAmount, setLoanAmount] = useState(100000);
  const [loanDuration, setLoanDuration] = useState(1);
  const [interestRate, setInterestRate] = useState(12);
  const [monthlyEmi, setMonthlyEmi] = useState(0);
  const [interestAmount, setInterestAmount] = useState(0);
  const [payableAmount, setPayableAmount] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState("Loan Type");
  const [selectedCal, setSelectedCal] = useState("EMI");
  const [active, setActive] = useState("year");
  const [showSubMenu, setShowSubMenu] = useState(false);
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
    if (loanAmountDebounce < minLoanAmount) {
      setLoanAmount(minLoanAmount);
    }
  }, [loanAmountDebounce]);
  const loanDurationDebounce = useDebounce(loanDuration, 500);
  useEffect(() => {
    if (loanDurationDebounce <= 0) {
      setLoanDuration(1);
    }
  }, [loanDurationDebounce]);
  const interestRateDebounce = useDebounce(interestRate, 500);
  useEffect(() => {
    if (interestRateDebounce < minLoanRate) {
      setInterestRate(minLoanRate);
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
  // setLoanAmount(minLoanAmount);
  // setInterestRate(minLoanRate);
  // setLoanDuration(minLoanTenure);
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
      amount <= 0 ||
      duration <= 0 ||
      rate <= 0
    ) {
      alert(
        "Please enter valid values for Loan Amount, Loan Duration, and Interest Rate."
      );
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
  }, [loanAmount, loanDuration, interestRate]);

  const onClickSubmit = () => {
    router.push("/apply");
  };

  const triangleStyle = {
    width: 0,
    height: 0,
    borderTop: "30px solid transparent",
    borderRight: "90px solid #999999",
    borderBottom: "30px solid transparent",
  };
  const bg = "./loanBg.jpeg";
  return (
    <div
      id="loanCalculator"
      // data-aos="fade-up"
      // data-aos-duration="700"
      className="relative   bg-cover bg-no-repeat my-4 md:my-0 md:mt-2 "
      // style={{ backgroundImage: `url(${bg})` }}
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
          classNames={`!bg-[#f1f3f2] mx-auto sm:mx-0   duration-150 ${
            selectedCal == "EMI" && "!bg-black !text-white"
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
          classNames={`!bg-[#f1f3f2] mx-auto sm:mx-0   duration-150 ${
            selectedCal == "Eligibility" && "!bg-black !text-white"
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
                  value={numberToIndianFormat(loanAmount)}
                  onChange={(e) => {
                    const value = Number(e.target.value.replace(/,/g, ""));
                    if (!isNaN(value)) {
                      if (value <= maxLoanAmount) {
                        setError((prev) => ({ ...prev, loanAmount: "" }));
                        setLoanAmount(value);
                      } else if (value > maxLoanAmount) {
                        setError((prev) => ({
                          ...prev,
                          loanAmount: `LoanAmount must be between ${numberToIndianFormat(
                            minLoanAmount
                          )} and ${numberToIndianFormat(maxLoanAmount)} `,
                        }));

                        setLoanAmount(maxLoanAmount);
                      }
                    }
                  }}
                  // onBlur={() => {
                  //   if (loanAmount < minLoanAmount) {
                  //     setLoanAmount(minLoanAmount);
                  //   } else if (loanAmount > maxLoanAmount) {
                  //     setLoanAmount(maxLoanAmount);
                  //   }
                  // }}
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
                    className="w-[100px] px-2 py-1 rounded-xl border-[#e9e9e9] border-2 text-[#9e9e9e] font-semibold flex justify-center"
                    value={loanDuration === 0 ? "" : loanDuration}
                    onChange={(e) => {
                      const value = Number(e.target.value.replace(/,/g, ""));
                      if (!isNaN(value)) {
                        if (value <= maxLoanTenure) {
                          setError((prev) => ({ ...prev, loanDuration: "" }));
                          setLoanDuration(value);
                        } else if (value > maxLoanTenure) {
                          setError((prev) => ({
                            ...prev,
                            loanDuration: `LoanDuration must be between 0 and ${maxLoanTenure} `,
                          }));
                          setLoanDuration(maxLoanTenure);
                        }
                      }
                    }}
                    // onBlur={() => {
                    //   if (loanDuration === 0) {
                    //     setLoanDuration(""); // Handle clearing here
                    //   } else if (loanDuration < minLoanTenure) {
                    //     setLoanDuration(minLoanTenure);
                    //   } else if (loanDuration > maxLoanTenure) {
                    //     setLoanDuration(maxLoanTenure);
                    //   }
                    // }}
                    type="number"
                    min={0}
                    max={maxLoanTenure}
                  />
                )}
                {active === "month" && (
                  <input
                    className="w-[100px] px-2 py-1 rounded-xl border-[#e9e9e9] border-2 text-[#9e9e9e] font-semibold flex justify-center"
                    value={loanDuration === 0 ? "" : loanDuration}
                    onChange={(e) => {
                      const value = Number(e.target.value.replace(/,/g, ""));
                      if (!isNaN(value)) {
                        if (value <= maxMonLoanTenure) {
                          setError((prev) => ({ ...prev, loanDuration: "" }));
                          setLoanDuration(value);
                        } else if (value > maxMonLoanTenure) {
                          setError((prev) => ({
                            ...prev,
                            loanDuration: `LoanDuration must be between 0 and ${maxMonLoanTenure} `,
                          }));
                          setLoanDuration(maxMonLoanTenure);
                        }
                      }
                    }}
                    onBlur={() => {
                      if (loanDuration === 0) {
                        setLoanDuration(""); // Handle clearing here
                      } else if (loanDuration < minMonLoanTenure) {
                        setLoanDuration(minMonLoanTenure);
                      } else if (loanDuration > maxMonLoanTenure) {
                        setLoanDuration(maxMonLoanTenure);
                      }
                    }}
                    type="number"
                    min={0}
                    max={maxMonLoanTenure}
                  />
                )}

                <p className="text-xs text-red-500 absolute right-0 -bottom-4 ">
                  {error.loanDuration}
                </p>
                <ButtonGroup active={active} setActive={setActive} />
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
                  value={interestRate === 0 ? "" : interestRate}
                  onChange={(e) => {
                    let value = e.target.value.replace(/,/g, "");
                    if (value.includes(".")) {
                      const [integerPart, decimalPart] = value.split(".");
                      if (decimalPart.length > 1) {
                        value = `${integerPart}.${decimalPart.slice(0, 1)}`;
                      }
                    }
                    value = parseFloat(value);
                    if (!isNaN(value)) {
                      if (value <= maxLoanRate) {
                        setError((prev) => ({ ...prev, interestRate: "" }));
                        setInterestRate(value);
                      } else if (value > maxLoanRate) {
                        setError((prev) => ({
                          ...prev,
                          interestRate: `LoanDuration must be between ${minLoanRate} and ${maxLoanRate}`,
                        }));
                        setInterestRate(maxLoanRate);
                      }
                    }
                  }}
                  // onBlur={() => {
                  //   if (interestRate === "" || interestRate < minLoanRate) {
                  //     setInterestRate(minLoanRate);
                  //   } else if (interestRate > maxLoanRate) {
                  //     setInterestRate(maxLoanRate);
                  //   }
                  // }}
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
              />
            </div>
            {/* <Button
              classNames="!mx-auto mb-2"
              title="Calculate"
              onClick={calculate}
            ></Button> */}
          </div>
          <div className="w-full   md:w-[50%] flex flex-col space-y-1 pb-2 md:pb-0 items-center  ">
            <div className="bg-[#e8eced] w-[250px] py-3 rounded-2xl mt-3  flex justify-center items-center flex-col">
              <p className="text-[#2d292d] font-medium text-xl ">Monthly EMI</p>
              <p className="text-[#e72831] font-medium text-xl mt-1">
                ₹{numberToIndianFormat(Math.round(monthlyEmi))}*
              </p>
            </div>
            {/* <div className="h-[180px] w-[180px]  rounded-full my-10 flex justify-center items-center overflow-hidden ">
            <div className="h-[150px] w-[150px] bg-[#2d292d] rounded-full relative -rotate-[30deg]">
              <div className="absolute top-1/2 -translate-y-1/2 left-1/2 border-t-[33px] border-t-transparent border-b-[33px] border-b-transparent border-r-[90px]">
                <div
                  style={triangleStyle}
                  className="absolute top-1/2 -translate-y-1/2 left-[55%]"
                ></div>
              </div>
            </div>
          </div> */}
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
            <Button onClick={onClickSubmit} />
          </div>
        </div>
      ) : (
        <EligibilityCalculator selectedItem={selectedItem} />
      )}
    </div>
  );
};

export default LoanCard;
