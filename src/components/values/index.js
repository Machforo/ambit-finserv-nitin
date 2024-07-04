import React from "react";
import Card from "./card";
import accountablity from "../../assets/images/ambitvalueicons/Accountability.png"
import ClientCentricity from "../../assets/images/ambitvalueicons/Client centricity.png"
import collaboration from "../../assets/images/ambitvalueicons/Collaboration.png"
import compassion from "../../assets/images/ambitvalueicons/Compassion.png"
import entrepreneurial from "../../assets/images/ambitvalueicons/Entrepreneurial.png"
import excellence from "../../assets/images/ambitvalueicons/Excellence.png"
import integrity from "../../assets/images/ambitvalueicons/Integrity.png"
import meritocracy from "../../assets/images/ambitvalueicons/Meritocracy.png"
const Values = () => {
  const obj = [
    {
      icon: accountablity,
      name: "Accountability",
      information:
        "Holding oneself accountable for delivering results first. Holding others accountable second. Taking ownership and responsiility for all results, good or bad. ",
    },
    {
      icon: ClientCentricity,
      name: "Client Centricity",
      information:
        'Active listening with empathy for understanding "super needs" of clients and creating unparalleled with speed and agility. Continously surpassing the bar set by clients. Innovating through better products, solutions and services that attract the best clients and delight them by surpassing expectations.',
    },
    {
      icon: collaboration,
      name: "Collaboration",
      information:
        'All businesses work seamlessly with each other. Trust , responsiveness and reliability is the plank on which cooperation is built. Ideas are respected and valued and everyone is respected to with grace.Clients ,peers and the outside world see us as "One Ambit".',
    },
    {
      icon: compassion,
      name: "Compassion",
      information:
        "Inspiring a culture wherein prime importance is placed on respect and dignity of every individual. Generosity and sharing our intrinsic to our actions. Being fair and considerate and providing a chance to be heard to every employee.",
    },
    {
      icon: entrepreneurial,
      name: "Entrepreneurial",
      information:
        "Strong sense of ownership and drive. Consistently identifying new opportunities. We have the curosity and courage to make choices with the ability to take calculated risks,innovate and take charge-to run with tasks and activities independently with little or no supervision.",
    },
    {
      icon: excellence,
      name: "Excellence",
      information:
        "Continous learning is the foundation for excellence. Flawless quality is all its form content, presentation and execution for both internal and external purposes.Being a game changer. ",
    },
    {
      icon: integrity,
      name: "Integrity",
      information:
        "Truthfulness and Honour are foundations. Doing what you say and Uncompromising levels of integrity and transparency are critical. Aligning individual goals to those of the firms to avoid any conflict of interest. ",
    },
    {
      icon: meritocracy,
      name: "Meritocracy",
      information:
        "Rewards, Growth and Development opportunities are clearly differentiated basis performance. Comprehensive and fair evaluation of performance, potential and living company values,forming the basis for rewards, employee career development and growth. ",
    },
  ];
  return (
    <>
      <div
        // data-aos="fade-up"
        // data-aos-duration="700"
        id="values"
        className="heading text-center"
        style={{ marginTop: "10px" }}
      >
        <p className="font-semibold text-4xl uppercase">
         Values
        </p>
      </div>

      <div className=" text-center mt-[10px] pb-[50px] flex justify-evenly p-[20px] ml-[10px] flex-wrap gap-5">
        {obj?.map((item, index) => {
          return (
            <Card
              key={index}
              name={item.name}
              information={item.information}
              icon={item.icon}
            />
          );
        })}
      </div>
    </>
  );
};

export default Values;
