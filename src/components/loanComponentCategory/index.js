"use client";
import React, { useState } from "react";
import Line from "../line";
import Button from "../button";

const LoanSection = ({
  items = [
    {
      title: "button title",
      onClick: () => {},
    },
  ],
  selected,
}) => {
  return (
    <div className={`flex justify-center`}>
      <div className="my-10 flex flex-wrap  justify-center items-center gap-2 sm:gap-10">
        {items?.map((item, index) => (
          <Button
            key={index}
            onClick={item.onClick}
            title={item.title}
            containerStyle={{ color: "#434343" }}
            classNames={`${
              selected == item.title &&
              "bg-gradient-to-r to-[#f68c28] from-[#722e3e] !text-white"
            } !rounded-full text-black  bg-gray-300 !w-[12rem] flex justify-center !text-sm !px-0 ${
              item.classes
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default LoanSection;
