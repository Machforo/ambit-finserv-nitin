import React from "react";
import Image from "next/image";
import { IoIosStar } from "react-icons/io";

const TestimonialCard = ({
  image,
  information = "The whole loan process was very smooth. The ambit finvest was very understanding of our needs and quick to suggest solutions.",
  profile = "Delhi-based customer Industrial Equipment Sector",
}) => {
  return (
    // <div
    //   data-aos="fade-up"
    //   data-aos-duration="700"
    //   className=" bg-white md:flex h-[230px] rounded-lg overflow-hidden shadow-lg py-0.5 w-[350px]  md:w-[555px] mx-auto  "
    //   style={{ zIndex: 1000 }}
    // >
    //   <div className=" flex justify-center items-center ">
    //     {/* <Image
    //       src={image}
    //       className="w-24 h-24 rounded-full mx-auto"
    //       alt="Gmail Logo"
    //       style={{ border: '1px solid red ' }}
    //       width={24}
    //       height = {24}
    //     /> */}
    //     <img
    //       src={image}
    //       className="h-[150px] md:h-full w-full md:w-[190px] object-cover   mx-auto"
    //     />
    //   </div>
    //   <div className="flex flex-col w-[365px] h-full rounded-lg pt-8  mx-auto  ">
    //     <div className="flex space-x-1 mb-6 w-[295px] ml-[30px] mr-10">
    //       <IoIosStar color="#FFC804" height={12} width={13.5} />
    //       <IoIosStar color="#FFC804" height={12} width={13.5} />
    //       <IoIosStar color="#FFC804" height={12} width={13.5} />
    //       <IoIosStar color="#FFC804" height={12} width={13.5} />
    //       <IoIosStar color="#FFC804" height={12} width={13.5} />
    //     </div>
    //     <div className="w-[295px] mb-6 ml-[30px] mr-10">
    //       <p>{information}</p>
    //     </div>
    //     <div>
    //       <p className="font-bold w-[295px] ml-[30px] mr-10 mb-2 ">{profile}</p>
    //     </div>
    //     {/* <div className="">
    //       <p className="text-gray-700  text-2xl sm:text-xl lg:text-[14px] leading-none  text-justify">
    //         {information}
    //       </p>
    //     </div>
    //     <div className="  ">
    //       <p className="inline-block  rounded-full py-1 text-md sm:text-sm font-bold text-gray-700 mr-2 mb-2">
    //         {profile}
    //       </p>
    //     </div> */}
    //   </div>
    // </div>
    <div
      data-aos="fade-up"
      data-aos-duration="700"
      className=" bg-white mx-auto max-w-[370px] h-[250px] md:py-5 md:min-h-[500px] rounded-3xl overflow-hidden shadow-lg mb-4 py-5"
      style={{ zIndex: 1000 }}
    >
      <div className=" flex justify-center items-center ">
        {/* <Image
          src={image}
          className="w-24 h-24 rounded-full mx-auto"
          alt="Gmail Logo"
          style={{ border: '1px solid red ' }}
          width={24}
          height = {24}
        /> */}
        <img
          src={image}
          className="w-24 h-24 rounded-full mx-auto object-cover"
          alt=""
        />
      </div>
      <div className="flex flex-col justify-between h-[80%]">
        <div className="px-10 pb-2 pt-8">
          <p className="text-gray-700  text-2xl sm:text-xl lg:text-[14px] leading-none  text-left">
            {information}
          </p>
        </div>
        <div className="px-10  pb-8  ">
          <p className="inline-block  rounded-full py-1 text-md sm:text-sm font-bold text-gray-700 mr-2 mb-2">
            {profile}
          </p>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              width: "40%",
            }}
          >
            <IoIosStar color="#FFC804" size={20} />
            <IoIosStar color="#FFC804" size={20} />
            <IoIosStar color="#FFC804" size={20} />
            <IoIosStar color="#FFC804" size={20} />
            <IoIosStar color="#FFC804" size={20} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default TestimonialCard;
