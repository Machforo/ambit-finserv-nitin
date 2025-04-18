"use client";
import React, { useState, useEffect } from "react";
import RangeInput from "../rangeInput";
import ButtonGroup from "../buttonGroup";
import Button from "../button";
import { useRouter } from "next/navigation";
import PieChart from "../pieChart";
import EligibilityCalculator from "../EligibilityCalculator/EligibilityCalculator";
import { numberToIndianFormat } from "@/src/utils/commaFormate";
import useDebounce from "@/src/utils/useDebounce";

const LoanCalculatorComponent = ({
  selectedItem = "Udyam Loan",
  category = "EMI",
  businessLoanHeading = "EMI Calculator",
  innerHeading = "Calculate your loan EMI with our business loan EMI calculator",
  eligibilityHeading,
  eligibilitySubHeading,
  description,
}) => {
  const [loanAmount, setLoanAmount] = useState(100000);
  const [loanDuration, setLoanDuration] = useState(1);
  const [interestRate, setInterestRate] = useState(12);
  const [monthlyEmi, setMonthlyEmi] = useState(0);
  const [interestAmount, setInterestAmount] = useState(0);
  const [payableAmount, setPayableAmount] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
  const [selectedCal, setSelectedCal] = useState(category);
  const [active, setActive] = useState("year");
  const [error, setError] = useState({
    loanAmount: "",
    loanDuration: "",
    interestRate: "",
  });
  const loanAmountDebounce = useDebounce(loanAmount, 500);
  useEffect(() => {
    if (loanAmountDebounce < minLoanAmount && loanAmountDebounce !== 0) {
      setError((prev) => ({
        ...prev,
        loanAmount: `Loan Amount must be between ${numberToIndianFormat(
          minLoanAmount
        )} and ${numberToIndianFormat(maxLoanAmount)} `,
      }));
    } else if (loanAmountDebounce >= minLoanAmount) {
      setError((prev) => ({ ...prev, loanAmount: "" }));
    }
  }, [loanAmountDebounce]);
  const loanDurationDebounce = useDebounce(loanDuration, 500);
  useEffect(() => {
    if (loanDurationDebounce <= 0 && loanDurationDebounce !== 0) {
      setError((prev) => ({
        ...prev,
        loanDuration: `Loan Tenure must be between ${minLoanTenure} and ${maxLoanTenure} `,
      }));
    } else if (loanDurationDebounce > 0) {
      setError((prev) => ({ ...prev, loanDuration: "" }));
    }
  }, [loanDurationDebounce]);
  const interestRateDebounce = useDebounce(interestRate, 500);
  useEffect(() => {
    if (interestRateDebounce < minLoanRate && interestRateDebounce !== 0) {
      setError((prev) => ({
        ...prev,
        interestRate: `Interest Rate must be between ${minLoanRate} and ${maxLoanRate}`,
      }));
    } else if (interestRateDebounce >= minLoanRate) {
      setError((prev) => ({ ...prev, interestRate: "" }));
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
    setSelectedCal(category);
  }, [category]);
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
    selectedItem === "Vyapar Loan"
      ? 30000000
      : selectedItem === "Udyam Loan"
      ? 5000000
      : 3500000;

  const minLoanTenure =
    selectedItem === "Vyapar Loan" ? 1 : selectedItem === "Udyam Loan" ? 1 : 1;
  const maxLoanTenure =
    selectedItem === "Vyapar Loan" ? 15 : selectedItem === "Udyam Loan" ? 3 : 6;
  const minMonLoanTenure =
    selectedItem === "Vyapar Loan" ? 1 : selectedItem === "Udyam Loan" ? 1 : 1;
  const maxMonLoanTenure =
    selectedItem === "Vyapar Loan"
      ? 180
      : selectedItem === "Udyam Loan"
      ? 36
      : 72;
  const minLoanRate =
    selectedItem === "Vyapar Loan"
      ? 12
      : selectedItem === "Udyam Loan"
      ? 16
      : 12;
  const maxLoanRate =
    selectedItem === "Vyapar Loan"
      ? 28
      : selectedItem === "Udyam Loan"
      ? 35
      : 19;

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

    setMonthlyEmi(emi.toFixed(0));
    setInterestAmount(totalInterestAmount.toFixed(0));
    setPayableAmount(totalAmountPayable.toFixed(0));
  };
  useEffect(() => {
    calculate();
  }, [loanAmount, loanDuration, interestRate, active]);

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

  return (
    <div id="emiCalculator" className="relative mb-8 mt-4">
      <h2 className="uppercase text-4xl md:text-4xl font-bold text-center text-[rgb(0,0,0)] mb-2">
        {businessLoanHeading}
      </h2>
      <h3 className="max-w-3xl mx-auto text-xl text-center px-8 mb-2">
        {innerHeading}
      </h3>
      <div className="flex justify-center gap-x-5 md:gap-x-32 mb-10">
        <Button
          onClick={() => setSelectedCal("EMI")}
          title="EMI Calculator"
          containerStyle={{ color: "#434343" }}
          classNames={`!bg-[#f1f3f2] mx-auto sm:mx-0   duration-150 ${
            selectedCal == "EMI" && "!bg-black !text-white"
          }`}
        />
        {(selectedItem === "Udyam Loan" || selectedItem === "Vyapar Loan") && (
          <Button
            onClick={() => setSelectedCal("Eligibility")}
            title="Eligibility Calculator"
            containerStyle={{ color: "#434343" }}
            classNames={`!bg-[#f1f3f2] mx-auto sm:mx-0   duration-150 ${
              selectedCal == "Eligibility" && "!bg-black !text-white"
            }`}
          />
        )}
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
                  value={
                    loanAmount === 0 ? "" : numberToIndianFormat(loanAmount)
                  }
                  placeholder="Enter Amount"
                  onChange={(e) => {
                    let value = e.target.value.replace(/,/g, "");
                    if (value === "") {
                      setLoanAmount(0);
                      setError((prev) => ({
                        ...prev,
                        loanAmount: "Loan Amount is required",
                      }));
                      return;
                    }
                    const numValue = Number(value);
                    if (!isNaN(numValue)) {
                      setLoanAmount(numValue);
                      if (
                        numValue >= minLoanAmount &&
                        numValue <= maxLoanAmount
                      ) {
                        setError((prev) => ({ ...prev, loanAmount: "" }));
                      } else if (numValue < minLoanAmount) {
                        setError((prev) => ({
                          ...prev,
                          loanAmount: `Loan Amount must be between ${numberToIndianFormat(
                            minLoanAmount
                          )} and ${numberToIndianFormat(maxLoanAmount)} `,
                        }));
                      } else if (numValue > maxLoanAmount) {
                        setError((prev) => ({
                          ...prev,
                          loanAmount: `Loan Amount must be between ${numberToIndianFormat(
                            minLoanAmount
                          )} and ${numberToIndianFormat(maxLoanAmount)} `,
                        }));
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
                    value={loanDuration === 0 ? "" : loanDuration}
                    placeholder="Enter Tenure"
                    onChange={(e) => {
                      const value = e.target.value.replace(/,/g, "");
                      if (value === "") {
                        setLoanDuration(0);
                        setError((prev) => ({
                          ...prev,
                          loanDuration: "Loan Tenure is required",
                        }));
                        return;
                      }
                      const numValue = Number(value);
                      if (!isNaN(numValue)) {
                        setLoanDuration(numValue);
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
                    value={loanDuration === 0 ? "" : loanDuration}
                    placeholder="Enter Tenure"
                    onChange={(e) => {
                      const value = e.target.value.replace(/,/g, "");
                      if (value === "") {
                        setLoanDuration(0);
                        setError((prev) => ({
                          ...prev,
                          loanDuration: "Loan Tenure is required",
                        }));
                        return;
                      }
                      const numValue = Number(value);
                      if (!isNaN(numValue)) {
                        setLoanDuration(numValue);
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
                  placeholder="Enter Rate"
                  onChange={(e) => {
                    let value = e.target.value.replace(/,/g, "");
                    if (value === "") {
                      setInterestRate(0);
                      setError((prev) => ({
                        ...prev,
                        interestRate: "Interest Rate is required",
                      }));
                      return;
                    }
                    let numValue = parseFloat(value);
                    if (!isNaN(numValue)) {
                      setInterestRate(numValue);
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
              />
            </div>
          </div>
          <div className="w-full   md:w-[50%] flex flex-col space-y-1 pb-2 md:pb-0 items-center  ">
            <div className="bg-[#e8eced] w-[250px] py-3 rounded-2xl mt-3  flex justify-center items-center flex-col">
              <p className="text-[#2d292d] font-medium text-xl ">Monthly EMI</p>
              <p className="text-[#e72831] font-medium text-xl mt-1">
                ₹{numberToIndianFormat(monthlyEmi)}*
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
                    ₹{numberToIndianFormat(interestAmount)}*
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
                    ₹{numberToIndianFormat(payableAmount)}*
                  </p>
                </div>
              </div>
            </div>
            <Button onClick={onClickSubmit} />
          </div>
        </div>
      ) : (
        <EligibilityCalculator
          eligibilitySubHeading={eligibilitySubHeading}
          eligibilityHeading={eligibilityHeading}
          subheading="Find out if you qualify for our collateral free business loan"
          description={description}
          heading="Unsecured Business Loan Eligibility Calculator"
          selectedItem={selectedItem}
        />
      )}
    </div>
  );
};

export default LoanCalculatorComponent;
