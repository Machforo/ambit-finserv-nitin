"use client";
import { useState } from "react";
import Button from "../button";

import { useRouter } from "next/navigation";
const OfferCard = ({
  navigate,
  content,
  onloadIcons,
  onloadHover,
  title = "Vyapar Loan",
  subTitle = "Secured Business Loan",
  onApplyClick = () => {},
  onLearnClick = () => {},
  containerStyle = {},
  onCardClick = () => {},
}) => {
  const [hover, setHover] = useState(false);
  const router = useRouter();
  const card = [
    {
      title: "Vyapar Loan",
      subTitle: "Secured Business Loan",
      onApplyClick: () => {},
      onLearnClick: () => {},
    },
    {
      title: "Udayam Loan",
      subTitle: "Unsecured Business Loan",
      onApplyClick: () => {},
      onLearnClick: () => {},
    },
    {
      title: "Parivahan Loan",
      subTitle: "User Commercial Loan",
      onApplyClick: () => {},
      onLearnClick: () => {},
    },
  ];

  return (
    <div className="w-full h-full flex justify-center items-center">
      <div
        onClick={() => {
          router.push(navigate);
        }}
        // data-aos="fade-up"
        // data-aos-duration="700"
        style={{
          transform: hover ? "scale(1.05)" : "scale(1)",
          transition: "transform 0.2s ease-in-out",
        }}
        onMouseOver={() => setHover(true)}
        onMouseOut={() => setHover(false)}
        className={`bg-cover bg-no-repeat h-80 md:h-80 w-[250px] md:w-[340px] bg-white transition-all duration-200  text-[#5c5c5c]  rounded-xl  p-3 pt-0 flex flex-col justify-between shadow-lg shadow-[#81818199] cursor-pointer relative mx-auto md:mx-0 `}
      >
        <div className="flex flex-col items-center  ">
          <div className=" h-24 w-24 flex justify-center items-center ">
            {onloadIcons}
          </div>

          <p className="absolute md:top-[30%] md:-translate-y-[30%] top-[40%] -translate-y-[40%]  text-base font-semibold text-center uppercase -mt-4 sm:-mt-2 lg:mt-2 ">
            {title}
          </p>
          <div className="flex flex-col w-[290px]">
            <p className="text-md w-full font-medium left-[50%] -translate-x-[50%] absolute top-[44%] -translate-y-[50%]  ">
              ({subTitle})
            </p>
            <p className="text-md md:text-md font-normal text-center w-[200px] absolute top-[50%] left-[50%] -translate-x-[50%] ">
              {content}
            </p>
          </div>
        </div>
        <div className="flex justify-center items-center mb-4 gap-3">
          <Button
            title="Know More"
            onClick={(e) => {
              e.stopPropagation();
              router.push(navigate);
            }}
            containerStyle={{
              backgroundColor: " #f30402",
              color: "#fff",
              paddingTop: 5,
              paddingBottom: 5,
            }}
          />
          <Button
            title="Apply Now"
            onClick={(e) => {
              e.stopPropagation();
              onApplyClick();
            }}
            containerStyle={{
              backgroundColor: " #f30402",
              color: "#fff",
              paddingTop: 5,
              paddingBottom: 5,
            }}
          />
          {/* <Button
          title="Learn More"
          onClick={onLearnClick}
          renderIcon={() => <MdPlayArrow />}
          containerStyle={{
            backgroundColor: 'transparent',
            color: hover ? '#fbfbfb' : '#615f60',
            padding: 0,
          }} */}
          {/* /> */}
        </div>
      </div>
    </div>
  );
};

export default OfferCard;
