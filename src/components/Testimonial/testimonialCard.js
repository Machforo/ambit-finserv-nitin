import React from "react";
import Image from "next/image";
import { IoIosStar } from "react-icons/io";

const TestimonialCard = ({
  image,
  information = "The whole loan process was very smooth. The ambit finvest was very understanding of our needs and quick to suggest solutions.",
  profile = "Delhi-based customer Industrial Equipment Sector",
}) => {
  const regex = /(\d+)\.jpeg$/;
  const match = image.match(regex);
  let alt = "";
  if (match) {
    const lastNumber = match[1];
    if (lastNumber === "1719658442958") {
      alt =
        "Customer testimonial with a photo of a Jaipur-based customer from the Paints and Varnishes sector praising Ambit Finvest for their professional and customer-focused team, highlighting business growth and increased turnover due to unsecured business loans.";
    } else if (lastNumber === "1719658481721") {
      alt =
        "Customer testimonial with a photo of a Mumbai-based customer from the Advertising and Marketing sector praising Ambit Finvest for their professional and customer-focused team, highlighting business growth and increased turnover due to unsecured business loans.";
    } else if (lastNumber === "1719658511686") {
      alt =
        "Customer testimonial with a photo of a Delhi-based customer from the Education sector praising Ambit Finvest for their clear communication and detailed explanation of loan documents, highlighting the benefits of business loans.";
    }
  } else {
    console.log("No match found");
  }

  return (
    <div
      className="relative bg-white mx-auto max-w-[370px] h-[320px] md:py-5 md:h-[420px] rounded-3xl overflow-hidden shadow-lg mb-4 py-5"
      style={{ zIndex: 1000 }}
    >
      <div className=" flex justify-center items-center ">
        <img
          src={image}
          alt={alt}
          className="w-24 h-24 rounded-full mx-auto object-cover"
        />
      </div>
      <div className="relative flex flex-col justify-between  h-[80%]">
        <div className="px-6  pt-4 h-[95%]">
          <p className="text-gray-700  text-xl sm:text-xl lg:text-base   text-justify">
            {information}
          </p>
        </div>
      </div>
      <div className="px-4  pb-4 absolute bottom-0 ">
        <p className="inline-block   py-1 text-[12px] font-bold text-gray-700  mb-2">
          {profile}
        </p>
        <div
          style={{
            display: "flex",
          }}
          className=""
        >
          <IoIosStar color="#FFC804" size={20} />
          <IoIosStar color="#FFC804" size={20} />
          <IoIosStar color="#FFC804" size={20} />
          <IoIosStar color="#FFC804" size={20} />
          <IoIosStar color="#FFC804" size={20} />
        </div>
      </div>
    </div>
  );
};

export default TestimonialCard;
