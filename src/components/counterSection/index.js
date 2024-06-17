"use client";
import React, { useEffect, useState } from "react";
import { IoPeopleSharp } from "react-icons/io5";
import { FaMapMarkerAlt } from "react-icons/fa";
import { MdMapsHomeWork } from "react-icons/md";
import { FaUsersGear } from "react-icons/fa6";
const CounterSection = ({ data }) => {
  const [customerCount, setCustomerCount] = useState(0);
  const [stateCount, setStateCount] = useState(0);
  const [branchCount, setBranchCount] = useState(0);
  const [employeeCount, setEmployeeCount] = useState(0);

  useEffect(() => {
    if (data) {
      const animateNumbers = () => {
        const targetCustomerCount = data?.[0]?.statistics?.[0]?.count;
        const targetStateCount = data?.[0]?.statistics?.[1]?.count;
        const targetBranchCount = data?.[0]?.statistics?.[2]?.count;
        const targetEmployeeCount = data?.[0]?.statistics?.[3]?.count;

        const durationCustomer = 4000;
        const durationState = 4000;
        const durationBranch = 4000;
        const durationEmployee = 4000;

        const incrementCustomer = Math.ceil(
          targetCustomerCount / (durationCustomer / 100)
        );
        const incrementState = Math.ceil(
          targetStateCount / (durationState / 100)
        );
        const incrementBranch = Math.ceil(
          targetBranchCount / (durationBranch / 100)
        );
        const incrementEmployee = Math.ceil(
          targetEmployeeCount / (durationEmployee / 100)
        );

        const timerCustomer = setInterval(() => {
          setCustomerCount((prevCount) => {
            if (prevCount + incrementCustomer >= targetCustomerCount) {
              clearInterval(timerCustomer);
              return targetCustomerCount;
            } else {
              return prevCount + incrementCustomer;
            }
          });
        }, 100);

        const timerState = setInterval(() => {
          setStateCount((prevCount) => {
            if (prevCount + incrementState >= targetStateCount) {
              clearInterval(timerState);
              return targetStateCount;
            } else {
              return prevCount + incrementState;
            }
          });
        }, 100);

        const timerBranch = setInterval(() => {
          setBranchCount((prevCount) => {
            if (prevCount + incrementBranch >= targetBranchCount) {
              clearInterval(timerBranch);
              return targetBranchCount;
            } else {
              return prevCount + incrementBranch;
            }
          });
        }, 100);

        const timerEmployee = setInterval(() => {
          setEmployeeCount((prevCount) => {
            if (prevCount + incrementEmployee >= targetEmployeeCount) {
              clearInterval(timerEmployee);
              return targetEmployeeCount;
            } else {
              return prevCount + incrementEmployee;
            }
          });
        }, 100);
      };

      animateNumbers();

      return () => clearInterval();
    }
  }, [data]);
  return (
    <div className="mt-4 relative uppercase  rounded-md md:space-x-4 space-x-1  flex flex-wrap justify-center items-center z-[1]">
      <div className=" w-[75px] h-14  md:w-72   md:h-32  shadow-2xl flex  justify-center space-x-0.5 md:space-x-4  bg-white rounded-2xl items-center border   ">
        <div className="md:p-4 sm:p-3 p-2 border rounded-full bg-gradient-to-t to-[#f68c28] from-[#722e3e]">
          <IoPeopleSharp fill="white" className="h-4 w-4 md:h-8 md:w-8" />
        </div>
        <div className="flex flex-col">
          <p className="text-[#f30402] font-bold text-base md:text-3xl tracking-wide mb-1">
            {customerCount}+
          </p>

          <p className="text-[#434343] font-semibold text-xs md:text-2xl whitespace-nowrap">
            {data?.[0]?.statistics?.[0]?.title}
          </p>
        </div>
      </div>
      <div className=" flex justify-center shadow-2xl space-x-0.5  md:space-x-8 bg-white rounded-2xl items-center border w-[75px] h-14  md:w-72   md:h-32  ">
        <div className="md:p-4 sm:p-3 p-2 border rounded-full bg-gradient-to-t to-[#f68c28] from-[#722e3e]">
          <FaMapMarkerAlt fill="white" className="h-4 w-4 md:h-8 md:w-8" />
        </div>
        <div className="flex flex-col">
          <p className="text-[#f30402] font-bold text-base md:text-3xl tracking-wide mb-1">
            {stateCount}
          </p>

          <p className="text-[#434343] font-semibold text-xs md:text-2xl whitespace-nowrap">
            {data?.[0]?.statistics?.[1]?.title}
          </p>
        </div>
      </div>
      <div className=" flex justify-center shadow-2xl space-x-0.5 md:space-x-4  bg-white rounded-2xl items-center border  w-[75px] h-14   md:w-72   md:h-32 ">
        <div className="md:p-4 sm:p-3 p-2 border rounded-full bg-gradient-to-t to-[#f68c28] from-[#722e3e]">
          <MdMapsHomeWork fill="white" className="h-4 w-4 md:h-8 md:w-8" />
        </div>
        <div className="flex flex-col">
          <p className="text-[#f30402] font-bold text-base md:text-3xl tracking-wide mb-1">
            {branchCount}+
          </p>

          <p className="text-[#434343] font-semibold text-xs md:text-2xl whitespace-nowrap">
            {data?.[0]?.statistics?.[2]?.title}
          </p>
        </div>
      </div>
      <div className=" md:mt-0 md:ml-0 flex justify-center shadow-2xl space-x-0.5 md:space-x-4  bg-white rounded-2xl items-center border  w-[75px] h-14   md:w-72   md:h-32">
        <div className="md:p-4 sm:p-3 p-2 border rounded-full bg-gradient-to-t to-[#f68c28] from-[#722e3e]">
          <FaUsersGear fill="white" className="h-4 w-4 md:h-8 md:w-8" />
        </div>
        <div className="flex flex-col">
          <p className="text-[#f30402] font-bold text-base md:text-3xl tracking-wide mb-1">
            {employeeCount}+
          </p>

          <p className="text-[#434343] font-semibold text-xs md:text-2xl whitespace-nowrap">
            {data?.[0]?.statistics?.[3]?.title}
          </p>
        </div>
      </div>

      {/* <div className="md:px-5 px-2 flex justify-center flex-col items-center md:mx-8">
        <p className="text-[#f30402] font-bold text-xl sm:text-3xl tracking-wide mb-1 ">
          {stateCount}
        </p>
        <p className="text-[#434343] font-semibold text-md sm:text-2xl uppercase">
          States
        </p>
      </div>

      <div className="md:px-5 px-2 flex justify-center flex-col items-center md:mx-8">
        <p className="text-[#f30402] font-bold text-xl sm:text-3xl tracking-wide mb-1">
          {branchCount}+
        </p>
        <p className="text-[#434343] font-semibold text-md sm:text-2xl uppercase">
          Branches
        </p>
      </div>

      <div className="md:px-5 px-2 flex justify-center flex-col items-center md:mx-8">
        <p className="text-[#f30402] font-bold text-xl sm:text-3xl tracking-wide mb-1 ">
          {employeeCount}+
        </p>
        <p className="text-[#434343] font-semibold text-md sm:text-2xl uppercase">
          Employees
        </p>
      </div>*/}
    </div>
  );
};

export default CounterSection;
