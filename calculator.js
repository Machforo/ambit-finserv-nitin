"use client";
import React, { useState, useEffect } from "react";
import RangeInput from "@/src/components/rangeInput";
import ButtonGroup from "@/src/components/buttonGroup";
import Button from "@/src/components/button";
import { useRouter } from "next/navigation";
import PieChart from "@/src/components/pieChart";
import EligibilityCalculator from "@/src/components/EligibilityCalculator/EligibilityCalculator";
import { numberToIndianFormat } from "@/src/utils/commaFormate";
import useDebounce from "@/src/utils/useDebounce";

const ToolCalculator = ({
  selectedItem = "Udyam Loan",
  category = "EMI",
  eligibilityHeading,
  eligibilitySubHeading,
  description,
}) => {
  const [loanAmount, setLoanAmount] = useState(numberToIndianFormat(100000));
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

  const minLoanAmount = 100000;
  const maxLoanAmount = 30000000;
  const minLoanTenure = 1;
  const maxLoanTenure = 15;
  const minMonLoanTenure = 12;
  const maxMonLoanTenure = 180;
  const minLoanRate = 12;
  const maxLoanRate = 35;
  const router = useRouter();

  const validateInputs = () => {
    let isValid = true;
    const newErrors = { loanAmount: "", loanDuration: "", interestRate: "" };

    const parsedLoanAmount = parseInt(loanAmount.replace(/,/g, "")); // Remove commas for validation
    const parsedLoanDuration = parseInt(loanDuration);
    const parsedInterestRate = parseFloat(interestRate);

    if (
      !parsedLoanAmount ||
      isNaN(parsedLoanAmount) ||
      parsedLoanAmount < minLoanAmount ||
      parsedLoanAmount > maxLoanAmount
    ) {
      isValid = false;
      newErrors.loanAmount = `Enter a loan amount between ${numberToIndianFormat(
        minLoanAmount
      )} and ${numberToIndianFormat(maxLoanAmount)}.`;
    }

    if (
      !parsedLoanDuration ||
      isNaN(parsedLoanDuration) ||
      parsedLoanDuration <= 0 ||
      (active === "year" && parsedLoanDuration > maxLoanTenure) ||
      (active === "month" && parsedLoanDuration > maxMonLoanTenure)
    ) {
      isValid = false;
      newErrors.loanDuration = `Enter a valid tenure between ${
        active === "year"
          ? `${minLoanTenure} and ${maxLoanTenure} years`
          : `${minMonLoanTenure} and ${maxMonLoanTenure} months`
      }.`;
    }

    if (
      !parsedInterestRate ||
      isNaN(parsedInterestRate) ||
      parsedInterestRate < minLoanRate ||
      parsedInterestRate > maxLoanRate
    ) {
      isValid = false;
      newErrors.interestRate = `Enter an interest rate between ${minLoanRate}% and ${maxLoanRate}%.`;
    }

    setError(newErrors);
    return isValid;
  };

  const calculate = () => {
    if (!validateInputs()) return;

    const parsedLoanAmount = parseFloat(loanAmount.replace(/,/g, ""));
    const duration = parseInt(loanDuration);
    const rate = parseFloat(interestRate);

    const monthlyInterestRate = rate / 100 / 12;
    let numberOfPayments = duration;
    if (active === "year") {
      numberOfPayments = duration * 12;
    }
    const emi =
      (parsedLoanAmount *
        monthlyInterestRate *
        Math.pow(1 + monthlyInterestRate, numberOfPayments)) /
      (Math.pow(1 + monthlyInterestRate, numberOfPayments) - 1);
    const totalAmountPayable = emi * numberOfPayments;
    const totalInterestAmount = totalAmountPayable - parsedLoanAmount;

    setMonthlyEmi(emi.toFixed(0));
    setInterestAmount(totalInterestAmount.toFixed(0));
    setPayableAmount(totalAmountPayable.toFixed(0));
  };

  const onClickSubmit = () => {
    if (validateInputs()) {
      router.push("/apply");
    }
  };

  const handleLoanAmountChange = (e) => {
    const formattedValue = e.target.value.replace(/[^\d]/g, ""); // Remove non-numeric characters
    setLoanAmount(numberToIndianFormat(formattedValue));
  };

  useEffect(() => {
    calculate();
  }, [loanAmount, loanDuration, interestRate]);

  return (
<div id="emiCalculator" className="relative mb-8 mt-4">
  {selectedCal == "EMI" ? (
    <div className="md:mb-8 mx-auto bg-white lg:h-[385px] shadow-inner border rounded-3xl flex flex-col space-y-4 md:space-y-0 md:flex-row">
      <div className="w-full md:w-[50%] px-5 pt-8 bg-[#ffffff] shadow-inner border rounded-3xl">
        <div>
          <div className="flex justify-between items-center mb-2 relative">
            <p className="text-xl font-semibold text-[#e72831]">Loan Amount</p>
            <input
              className="w-[200px] px-2 py-1 rounded-xl border-[#e9e9e9] border-2 text-[#9e9e9e] font-semibold text-[16px]"
              value={loanAmount}
              onChange={handleLoanAmountChange}
              placeholder="Enter amount"
            />
            <p className="text-xs text-red-500 absolute right-0 -bottom-4">
              {error.loanAmount}
            </p>
          </div>
          <RangeInput
            min={minLoanAmount}
            max={maxLoanAmount}
            value={loanAmount || minLoanAmount}
            onChange={(value) => {
              const formattedValue = numberToIndianFormat(value);
              setLoanAmount(formattedValue);
            }}
            minTitle={`₹${numberToIndianFormat(minLoanAmount)}`}
            maxTitle={`₹${numberToIndianFormat(maxLoanAmount)}`}
            style={{ background: "#f68c28" }}
          />
        </div>
        <div className="mt-[15px]">
          <div className="flex justify-between items-center mb-2 relative">
            <p className="text-xl font-semibold text-[#e72831]">Loan Tenure</p>
            <input
              className="w-[100px] px-2 py-1 rounded-xl border-[#e9e9e9] border-2 text-[#9e9e9e] font-semibold text-[16px]"
              value={loanDuration}
              onChange={(e) => setLoanDuration(e.target.value)}
              placeholder="Enter tenure"
            />
            <p className="text-xs text-red-500 absolute right-0 -bottom-4">
              {error.loanDuration}
            </p>
            <ButtonGroup active={active} setActive={setActive} />
          </div>
          <RangeInput
            min={active === "year" ? minLoanTenure : minMonLoanTenure}
            max={active === "year" ? maxLoanTenure : maxMonLoanTenure}
            value={loanDuration || minLoanTenure}
            onChange={(value) => setLoanDuration(value)}
            minTitle={`${
              active === "year" ? minLoanTenure : minMonLoanTenure
            } ${active === "year" ? "Year" : "Month"}`}
            maxTitle={`${
              active === "year" ? maxLoanTenure : maxMonLoanTenure
            } ${active === "year" ? "Years" : "Months"}`}
          />
        </div>
        <div className="mt-[15px]">
          <div className="flex justify-between items-center mb-2 relative">
            <p className="text-xl font-semibold text-[#e72831]">Interest Rate</p>
            <input
              className="w-[200px] px-2 py-1 rounded-xl border-[#e9e9e9] border-2 text-[#9e9e9e] font-semibold text-[16px]"
              value={interestRate}
              onChange={(e) => setInterestRate(e.target.value)}
              placeholder="Enter rate"
            />
            <p className="text-xs text-red-500 absolute right-0 -bottom-4">
              {error.interestRate}
            </p>
          </div>
          <RangeInput
            min={minLoanRate}
            max={maxLoanRate}
            value={interestRate || minLoanRate}
            onChange={(value) => setInterestRate(value)}
            minTitle={`${minLoanRate}% p.a.`}
            maxTitle={`${maxLoanRate}% p.a.`}
          />
        </div>
      </div>
      <div className="w-full md:w-[50%] flex flex-col space-y-1 pb-2 md:pb-0 items-center">
        <div className="bg-[#e8eced] w-[250px] py-3 rounded-2xl mt-3 flex justify-center items-center flex-col">
          <p className="text-[#2d292d] font-medium text-xl">Monthly EMI</p>
          <p className="text-[#e72831] font-medium text-xl mt-1">
            ₹{numberToIndianFormat(monthlyEmi)}*
          </p>
        </div>

        <div className="hidden md:inline-flex">
          <PieChart interest={interestAmount} payable={payableAmount} />
        </div>
        <div className="flex flex-row-reverse w-full justify-center gap-5 px-10">
          <div className="flex items-baseline gap-2">
            <div className="w-[10px] h-[10px] rounded-full bg-[#9E9E9E]"></div>
            <div>
              <p className="text-md text-black font-semibold">
                Total Interest Payable
              </p>
              <p className="text-lg font-semibold text-[#e31e22]">
                ₹{numberToIndianFormat(interestAmount)}*
              </p>
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <div className="w-[10px] h-[10px] rounded-full bg-black"></div>
            <div>
              <p className="text-md text-black font-semibold">
                Total Amount Payable
              </p>
              <p className="text-lg font-semibold text-[#e31e22]">
                ₹{numberToIndianFormat(payableAmount)}*
              </p>
            </div>
          </div>
        </div>
        <Button title="Apply Now" onClick={onClickSubmit} />
      </div>
    </div>
  ) : (
    <EligibilityCalculator
      heading={eligibilityHeading}
      subHeading={eligibilitySubHeading}
      description={description}
    />
  )}
</div>  );
};

export default ToolCalculator;
