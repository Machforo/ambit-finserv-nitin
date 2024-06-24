import React from "react";
import Card from "./card";
import { PiHandshakeLight } from "react-icons/pi";
import { CiStopwatch } from "react-icons/ci";
import { GiChocolateBar } from "react-icons/gi";
import { FaHandsHoldingCircle } from "react-icons/fa6";
import { GrUserManager } from "react-icons/gr";
import { FaTrophy } from "react-icons/fa6";
import { FaCheck } from "react-icons/fa";
import { SlBadge } from "react-icons/sl";
const Values = () => {
  const obj = [
    {
      icon: function (props) {
        return (
          <PiHandshakeLight
            {...props}
          />
        );
      },
      name: "Accountability",
      information:
        "Holding oneself accountable for delivering results first. Holding others accountable second. Taking ownership and responsiility for all results, good or bad. ",
    },
    {
      icon: function (props) {
        return (
          <CiStopwatch
            {...props}
          />
        );
      },
      name: "Client Centricity",
      information:
        'Active listening with empathy for understanding "super needs" of clients and creating unparalleled with speed and agility. Continously surpassing the bar set by clients. Innovating through better products, solutions and services that attract the best clients and delight them by surpassing expectations.',
    },
    {
      icon: function (props) {
        return (
          <GiChocolateBar
            {...props}
          />
        );
      },
      name: "Collaboration",
      information:
        'All businesses work seamlessly with each other. Trust , responsiveness and reliability is the plank on which cooperation is built. Ideas are respected and valued and everyone is respected to with grace.Clients ,peers and the outside world see us as "One Ambit".',
    },
    {
      icon: function (props) {
        return (
          <FaHandsHoldingCircle
            {...props}
          />
        );
      },
      name: "Compassion",
      information:
        "Inspiring a culture wherein prime importance is placed on respect and dignity of every individual. Generousity and sharing our intrinsic to our actions. Being fair and considerate and providing a chance to be heard to every employee.",
    },
    {
      icon: function (props) {
        return <GrUserManager {...props} />;
      },
      name: "Entrepreneurial",
      information:
        "Strong sense of ownership and drive. Consistently identifying new opportunities. We have the curosity and courage to make choices with the ability to take calculated risks,innovate and take charge-to run with tasks and activities independently with little or no supervision.",
    },
    {
      icon: function (props) {
        return <FaTrophy {...props} />;
      },
      name: "Excellence",
      information:
        "Continous learning is the foundation for excellence. Flawless quality is all its form content, presentation and execution for both internal and external purposes.Being a game changer. ",
    },
    {
      icon: function (props) {
        return (
          <FaCheck
           
            {...props}
          />
        );
      },
      name: "Integrity",
      information:
        "Truthfullness and owner are foundations. Doing what you say and Uncompromising levels of integrity and transparency are critical. Aligning individual goals to those of the firms to avoid any conflict of interest. ",
    },
    {
      icon: function (props) {
        return (
          <SlBadge
            {...props}
          />
        );
      },
      name: "Meritocracy",
      information:
        "Rewards, Growth and Development opportunities are clearly differentiated basis performance. Comprehensive and fair evaluation of performance, potential and living company values,forming the ",
    },
  ];
  return (
    <>
      <div
        data-aos="fade-up"
        data-aos-duration="700"
        id="values"
        className="heading text-center"
        style={{ marginTop: "10px" }}
      >
        <p className="font-semibold text-4xl uppercase">
          <span className="font-normal ">Our</span> Values
        </p>
      </div>

      <div className=" text-center mt-[10px] pb-[50px] flex justify-evenly p-[20px] ml-[10px] flex-wrap gap-5">
        {obj?.map((item,index) => {
          return (
            <Card
              key={index}
              name={item.name}
              information={item.information}
              Icon={item.icon}
            />
          );
        })}
      </div>
    </>
  );
};

export default Values;
