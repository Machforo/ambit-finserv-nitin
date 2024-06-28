// "use client";
// import React, { useEffect, useState } from "react";
// import LoanCalculatorComponent from "../loanCalulatorComponent";
// import Image from "next/image";
// import { images } from "@/src/assets/images";
// import Button from "../button";
// import { useRouter } from "next/navigation";
// import { Loading } from "../shared/Loading";
// import useGetQuery from "@/src/hooks/getQuery.hook";
// import apiUrls from "@/src/apis/urls";
// import First from "../../assets/images/1.png";
// import Second from "../../assets/images/tenure.png";
// import Third from "../../assets/images/collateral-.png";
// import Fourth from "../../assets/images/2.png";
// import Fifth from "../../assets/images/minimum-documnetation.png";
// import Sixth from "../../assets/images/quick-processing-.png";
// const LoanCompontCard = () => {
//   const router = useRouter();
//   const { getQuery } = useGetQuery();
//   const [loading, setLoading] = useState(true);
//   const [data, setData] = useState({});

//   const onClickSubmit = () => {
//     router.push("/apply");
//   };

//   const getLoanType = async () => {
//     setLoading(true);
//     await getQuery({
//       url: apiUrls?.loanType?.getLoanType,
//       onSuccess: (result) => {
//         const data = result?.data?.filter((item) => item?.name === "UDYAM");
//         setData(data?.[0]);
//         setLoading(false);
//       },
//       onFail: (err) => {
//         console.log(err);
//         setLoading(false);
//       },
//     });
//   };

//   useEffect(() => {
//     getLoanType();
//   }, []);

//   if (loading) {
//     return <Loading />;
//   }

//   return (
//     <>
//       <div
//         style={{
//           backgroundImage: `url(${images.newBG.src})`,
//           backgroundSize: "cover",
//           backgroundPosition: "center",
//           marginTop: "",
//           backgroundRepeat: "no-repeat",
//           // backgroundImage: `url('${images.newBG.src}')`,
//           // marginTop: '-39px',
//         }}
//         className="bg-no-repeat bg-cover"
//       >
//         <div className="flex items-center justify-center  mb-10 px-5 pt-24">
//           <div className="w-full md:w-[70%] lg:w-[58%] p-5 bg-[#ffffff] shadow-lg rounded-3xl shadow-[rgba(0,0,0,0.3)] py-6 md:py-[50px]">
//             <h2 className="uppercase font-bold text-4xl mb-1 text-left text-[#2d292d] text-center">
//               {data?.title}
//             </h2>
//             <h4 className="uppercase text-2xl  text-left text-[#2d292d] mb-10 text-center">
//               ({data?.title2})
//             </h4>

//             <p className="text-[#434343] text-xl font-semimedium leading-8">
//               {data?.description}
//             </p>
//           </div>
//         </div>
//         <LoanCalculatorComponent />
//       </div>
//       <div
//         style={{
//           backgroundImage: `url(${images.bgForBenifits.src})`,
//           backgroundSize: "cover",
//           backgroundPosition: "center",
//           backgroundRepeat: "no-repeat",
//         }}
//         className="flex items-center justify-center pt-24 pb-10"
//       >
//         <div className="w-full md:w-4/5 lg:w-3/4 xl:w-2/3 2xl:w-1/2 p-5 md:p-8 text-center">
//           <h2 className="uppercase text-4xl font-bold text-[#d1cfcf] mb-10">
//             <span className="text-[#d1cfcf] font-normal">features & </span>
//             benefits
//           </h2>
//           <div className="flex justify-between items-center flex-wrap">
//             <div className="flex flex-col items-center sm:border-r pr-4 mb-4 z-10 sm:mb-0 w-full sm:w-[33.33%] p-5">
//               <Image width={100} src={First} alt="LoaImage" />
//               <p className="text-[#d1cfcf] text-xl font-semibold leading-8">
//                 Loans upto <br />₹ 50 Lakhs
//               </p>{" "}
//             </div>
//             <div className="flex flex-col items-center sm:border-r pr-4 mb-4 z-10 sm:mb-0 w-full sm:sm:w-[33.33%] p-5">
//               <Image width={100} src={Second} alt="tenureImage" />
//               <p className="text-[#d1cfcf] text-xl font-semibold leading-8">
//                 Tenure upto <br />
//                 36 months
//               </p>
//             </div>
//             <div className="flex flex-col items-center w-full sm:sm:w-[33.33%] p-5">
//               <Image width={100} src={Third} alt="ColabImage" />
//               <p className="text-[#d1cfcf] text-xl font-semibold leading-8 ">
//                 Collateral Free <br />
//                 Loan
//               </p>
//             </div>
//           </div>
//           <div className="hidden sm:block w-80% h-0.5 z-0 bg-[#4a4d4f5b]"></div>
//           <div className="flex justify-between items-center flex-wrap">
//             <div className="flex flex-col items-center sm:border-r pr-4 mb-4 sm:mb-0 w-full sm:w-[33.33%]">
//               <Image width={100} src={Fourth} alt="attractiveImage" />
//               <p className="text-[#d1cfcf] text-xl font-semibold leading-8">
//                 Attractive <br />
//                 Interest Rate
//               </p>
//             </div>
//             <div className="flex flex-col items-center sm:border-r pr-4 mb-4 sm:mb-0 w-full sm:w-[33.33%]">
//               <Image width={100} src={Fifth} alt="maxImage" />
//               <p className="text-[#d1cfcf] text-xl font-semibold leading-8">
//                 Minumum Documentation <br />
//                 Maximum Convenience
//               </p>{" "}
//             </div>
//             <div className="flex flex-col items-center w-full sm:w-[33.33%]">
//               <Image width={100} src={Sixth} alt="QuichImage" />
//               <p className="text-[#d1cfcf] text-xl font-semibold leading-8 ">
//                 Quick Loan <br />
//                 Processing
//               </p>
//             </div>
//           </div>
//         </div>
//       </div>

//       <div
//         style={{
//           backgroundImage: `url('${images.newBG.src}')`,
//         }}
//         className="bg-no-repeat bg-cover "
//       >
//         <div className="pt-16">
//           <h2 className="uppercase text-4xl font-bold text-center text-[#2d292d]">
//             <span className="text-[#434343] font-normal">
//               Easy Eligibility Criteria <br />
//             </span>{" "}
//             & Documentation
//           </h2>
//           <div className="flex items-center justify-center mb-10 p-8 mt-10">
//             <div className="w-full md:w-[70%] lg:w-[58%] p-5 bg-[#ffffff] shadow-lg rounded-3xl shadow-[rgba(0,0,0,0.3)] py-6 md:py-[50px]">
//               <div className="flex uppercase text-4xl font-semibold text-[#ea020a] justify-between items-center flex-wrap p-5">
//                 <div className="flex flex-col items-center mb-2 sm:mb-0 w-full sm:w-[45%] md:w-[30%] lg:w-[30%]">
//                   criteria
//                   <br />
//                 </div>
//                 <div className="flex flex-col items-center w-full sm:w-[50%] md:w-[50%] lg:w-[50%]">
//                   requirement
//                   <br />
//                 </div>
//               </div>

//               <div className="flex justify-between items-center flex-wrap">
//                 <div className="flex flex-col items-center mb-2 sm:mb-0 w-full sm:w-[45%] md:w-[30%] lg:w-[30%]">
//                   <p className="text-[#373535] text-xl font-medium leading-8">
//                     Age
//                   </p>
//                   <br />
//                 </div>
//                 <div className="flex flex-col items-center w-full sm:w-[50%] md:w-[50%] lg:w-[50%]">
//                   <p className="text-[#373535] text-xl font-medium leading-8 text-center">
//                     The applicant's business must have a vintage more than 3
//                     years.
//                   </p>
//                   <br />
//                 </div>
//               </div>

//               <div className="w-80% h-1 bg-[#ea020a]"></div>
//               <br />
//               <div className="flex justify-between items-center flex-wrap">
//                 <div className="flex flex-col items-center mb-4 sm:mb-0 w-full sm:w-[45%] md:w-[30%] lg:w-[30%]">
//                   <p className="text-[#373535] text-xl font-medium leading-8">
//                     Annual Turnover
//                   </p>
//                   <br />
//                 </div>
//                 <div className="flex flex-col items-center w-full sm:w-[50%] md:w-[50%] lg:w-[50%]">
//                   <p className="text-[#373535] text-xl font-medium leading-8 text-center">
//                     The applicant's business must have a minumum turnover of Rs.
//                     50 Lakhs
//                   </p>
//                   <br />
//                 </div>
//               </div>
//               <div className="w-80% h-1 bg-[#ea020a]"></div>
//               <br />
//               <div className="flex justify-between items-center flex-wrap">
//                 <div className="flex flex-col items-center mb-4 sm:mb-0 w-full sm:w-[45%] md:w-[30%] lg:w-[30%]">
//                   <p className="text-[#373535] text-xl font-medium leading-8">
//                     Business Vintage
//                   </p>
//                   <br />
//                 </div>
//                 <div className="flex flex-col items-center w-full sm:w-[50%] md:w-[50%] lg:w-[50%]">
//                   <p className="text-[#373535] text-xl font-medium leading-8 text-center">
//                     The applicant's business must have a vintage more than 3
//                     years.
//                   </p>
//                   <br />
//                 </div>
//               </div>
//               <div className="w-80% h-1 bg-[#ea020a]"></div>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* hjggcxvhvhvh hgvhvhggv */}
//       <div className="px-0 rounded-lg bg-white p-4 mt-0 w-full flex flex-col md:flex-row md:h-[650px]">
//         <div className="mb-4 md:mb-0 w-full md:w-[40%] h-[350px]  md:h-full ">
//           <img
//             className="w-full h-full"
//             src={images.penWriting.src}
//             alt="attractiveImage"
//           />
//         </div>

//         <div className="flex mx-auto flex-col items-right justify-center w-full md:w-[60%]  px-5 md:px-0">
//           <div className="md:ml-28 md:mb-5 my-5">
//             <h2 className="uppercase text-center md:text-left text-4xl font-bold text-[#000]  whitespace-nowrap">
//               <span className="text-[#000] font-normal">required </span>
//               documents
//             </h2>
//           </div>
//           <div
//             className="bg-white p-8 rounded-lg shadow-md w-full md:w-[120%] h-[450px] md:-ml-20 md:rounded-tl-3xl md:rounded-bl-3xl"
//             style={{
//               zIndex: "1",
//               boxShadow:
//                 "0px 8px 16px rgba(0, 0, 0, 0.1), 0px 8px 16px rgba(0, 0, 0, 0.3)",
//             }}
//           >
//             <div className="text-[#373535] text-xl font-medium leading-8 text-left mt-2 flex items-center">
//               <span className="mr-10">
//                 <Image width={60} src={images.kycImage} alt="rightIcon" />
//               </span>
//               <p className="pl-10 text-2xl">
//                 Basic KYC information of applicant and the business entity
//               </p>
//             </div>
//             <div className="text-[#373535] text-xl font-medium leading-8 text-left mt-5 flex items-center">
//               <span className="mr-10">
//                 <Image width={60} src={images.handIcon} alt="rightIcon" />
//               </span>
//               <p className="pl-10 text-2xl">
//                 Proof of ownership of the business
//               </p>
//             </div>
//             <div className="text-[#373535] text-xl font-medium leading-8 text-left mt-5 flex items-center">
//               <span className="mr-10">
//                 <Image width={60} src={images.statement} alt="rightIcon" />
//               </span>
//               <p className="pl-10 text-2xl">6 - 12 months bank statements</p>
//             </div>
//             <div className="text-[#373535] text-xl font-medium leading-8 text-left mt-5 flex items-center">
//               <span className="mr-10">
//                 <Image width={60} src={images.kycImage} alt="rightIcon" />
//               </span>
//               <p className="pl-10 text-2xl">Financial documents</p>
//             </div>
//             <div className="text-[#373535] text-xl font-medium leading-8 text-left mt-5 flex items-center">
//               <span className="mr-10">
//                 <Image width={60} src={images.statement} alt="rightIcon" />
//               </span>
//               <p className="pl-10 text-2xl">Property papers</p>
//             </div>
//           </div>
//           <br />
//         </div>
//       </div>

//       {/* jzxnkdskjkjdsbkdsckjdsc */}
//       <div className="flex mb-0 h-[275px] -mt-5 w-full relative">
//         <div
//           className=" bg-[#dbd9da] z-1 w-[50%] md:w-[70%]"
//           style={{
//             clipPath: "polygon(0 0, 100% 0, 75% 100%, 0 100%)",
//             zIndex: "10",
//           }}
//         >
//           <div className="flex flex-col items-center justify-center h-full relative">
//             <h2 className="text-2xl md:text-5xl font-bold py-5 text-[#000] mb-4">
//               Get a Udyam Loan
//             </h2>
//             <div className="flex items-center mb-4">
//               <Image
//                 src={images.curveArrow}
//                 alt="Arrow"
//                 className="mr-4 md:w-[50px] w-[30px]"
//               />
//               <Button
//                 containerStyle={{ marginTop: "1rem" }}
//                 onClick={onClickSubmit}
//               />
//             </div>
//           </div>
//         </div>
//         <div
//           className=" bg-cover bg-center  mt-[1px] absolute top-0 w-[70%] md:w-[50%] h-[273px] right-0 after:bg-red-400 after:w-full after:h-full after:absolute after:top-0 after:left-0 after:opacity-40"
//           style={{
//             backgroundImage: `url(${images.handShaking.src})`,
//           }}
//         ></div>
//       </div>
//     </>
//   );
// };

// export default LoanCompontCard;
"use client";
import Applicant from "@/src/assets/images/1.png";
import Financial from "@/src/assets/images/financial.png";
import Icon from "@/src/assets/images/ownership.png";
import Bank from "@/src/assets/images/statementss.png";
import useGetQuery from "@/src/hooks/getQuery.hook";
import Image from "next/image";
import Modal from "react-modal";

import parivahans from "@/src/assets/images/OfferIcons/Offers/privhn-loan1.png";
import paricom from "@/src/assets/images/paricom.png";
import Link from "next/link";
import { useState } from "react";
import First from "../../assets/images/loan.png";
import Fourth from "../../assets/images/rates.png";
import Second from "../../assets/images/tenure.png";
import Third from "../../assets/images/thirdd.png";
import LoanCalculatorComponent from "../loanCalulatorComponent";
import LoanSection from "../loanComponentCategory";
import { RxCross2 } from "react-icons/rx";

const ParivahanLoanComponent = () => {
  const [selected, setSelected] = useState("commercial");
  const [selectedE, setSelectedE] = useState("commercial");
  const [selectedR, setSelectedR] = useState("commercial");
  const [selecteds, setSelecteds] = useState("Overview");
  const [isOpenModal, setOpenModal] = useState(false);

  const onClickSubmit = () => {
    window.location.href = "/apply";
  };

  const { getQuery } = useGetQuery();

  const bg2 = "/OfferingsBg.jpeg";
  const penWriting = "/penWriting.webp";
  const customStyles = {
    content: {
      top: "50%",
      left: "50%",
      right: "auto",
      bottom: "auto",
      marginRight: "-50%",
      transform: "translate(-50%, -50%)",
      padding: 0,
      width: "500px",
      height: "300px",
      zIndex: 50,
    },
    overlay: {
      zIndex: 50,
    },
  };
  return (
    <>
      <div className="bg-no-repeat bg-cover ">
        <div
          style={{
            backgroundImage: `url(${bg2})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
          }}
          id="overview"
          className="flex flex-col items-center justify-center   px-5 pb-12"
        >
          <LoanSection
            selected={selecteds}
            items={[
              {
                title: "Overview",
                onClick: () => {
                  setSelecteds("Overview");
                  const Section = document.getElementById("overview");
                  if (Section) {
                    var headerOffset = 90;
                    var elementPosition = Section.getBoundingClientRect().top;
                    var offsetPosition =
                      elementPosition + window.pageYOffset - headerOffset;

                    window.scrollTo({
                      top: offsetPosition,
                      behavior: "smooth",
                    });
                  }
                },
              },
              {
                title: "Features",
                onClick: () => {
                  setSelecteds("Features");

                  const Section = document.getElementById("features");
                  if (Section) {
                    var headerOffset = 150;
                    var elementPosition = Section.getBoundingClientRect().top;
                    var offsetPosition =
                      elementPosition + window.pageYOffset - headerOffset;

                    window.scrollTo({
                      top: offsetPosition,
                      behavior: "smooth",
                    });
                  }
                },
              },
              {
                title: "EMI Calculator",
                onClick: () => {
                  setSelecteds("EMI Calculator");

                  const Section = document.getElementById("emiCalculator");
                  if (Section) {
                    var headerOffset = 220;
                    var elementPosition = Section.getBoundingClientRect().top;
                    var offsetPosition =
                      elementPosition + window.pageYOffset - headerOffset;

                    window.scrollTo({
                      top: offsetPosition,
                      behavior: "smooth",
                    });
                  }
                },
              },

              {
                title: "Eligibility & Documents",
                onClick: () => {
                  setSelecteds("Eligibility & Documents");

                  const Section = document.getElementById("documents");
                  if (Section) {
                    var headerOffset = 170;
                    var elementPosition = Section.getBoundingClientRect().top;
                    var offsetPosition =
                      elementPosition + window.pageYOffset - headerOffset;

                    window.scrollTo({
                      top: offsetPosition,
                      behavior: "smooth",
                    });
                  }
                },
              },
            ]}
          />
          <div
            data-aos="fade-up"
            data-aos-duration="700"
            className="w-full md:w-[70%] lg:w-[60%] p-5 py-6 md:py-[50px] border border-[#F30402] rounded-2xl"
          >
            <h2 className="uppercase font-bold text-4xl mb-1 text-[#2d292d] text-center ">
              {/* {data?.title} */}Used Vehicle Loan
            </h2>
            <h4 className="uppercase text-2xl text-[#2d292d] mb-10 text-center">
              (Parivahan Loan)
            </h4>
            <p className="text-[#434343] text-justify text-xl font-semimedium leading-8">
              {/* {data?.description} */}Whether it is starting a new transport
              business or expanding your fleet, Ambit Finvest&#39;s Parivahan
              Loans have a few equals. We not only offer customized loans for
              used commercial vehicles, but also back it up with excellent
              customer service. Like a true partner, we ensure that you get
              maximum value against your vehicles with minimum documentation.
            </p>
          </div>
        </div>
        <LoanCalculatorComponent
          selectedItem={"Parivahan Loan"}
          category={`${
            selecteds === "Eligibility Calculator" ? "Eligibility" : "EMI"
          }`}
        />
      </div>

      <div
        id="features"
        style={{
          backgroundImage: `url(${bg2})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
        className="flex items-center justify-center  py-4 text-black"
      >
        <div className="w-full md:w-4/5 lg:w-3/4 xl:w-2/3 2xl:w-1/2 p-4 md:p-6 text-center">
          <h2 className="uppercase text-5xl md:text-5xl font-bold text-center text-[rgb(0,0,0)] mb-4">
            <span className="">features & </span>
            benefits
          </h2>
          <div className="my-4 flex justify-center">
            <div className="md:flex md:flex-row justify-center md:w-[524.2px] md:h-[50px] md:border md:rounded-full md:bg-gray-300">
              <div
                onClick={() => setSelected("commercial")}
                className={`h-[50px] w-[262.1px] border md:border-none rounded-full md:rounded-none  flex justify-center text-lg items-center cursor-pointer ${
                  selected === "commercial" &&
                  "!rounded-full bg-[#F30402] text-white"
                } `}
              >
                Used Commercial Vehicle Loan
              </div>
              <div
                onClick={() => setSelected("car")}
                className={`h-[50px] w-[262.1px]  flex justify-center  border md:border-none rounded-full md:rounded-none  text-lg items-center cursor-pointer ${
                  selected === "car" && "!rounded-full bg-[#F30402] text-white"
                } `}
              >
                Used Car Loan
              </div>
              {/* <div
                onClick={() => setSelected("tractor")}
                className={`h-[50px] w-[262.1px]  border md:border-none rounded-full md:rounded-none  flex justify-center items-center text-lg cursor-pointer ${
                  selected === "tractor" &&
                  "!rounded-full bg-[#F30402] text-white"
                } `}
              >
                Used Tractor Loan
              </div> */}
            </div>
          </div>
          {selected == "commercial" && (
            <>
              <div className="grid grid-cols-2 place-items-center gap-8 md:gap-0">
                <div className="flex flex-col items-center md:border-r md:border-b md:border-black  pr-4 mb-4 z-10 sm:mb-0 w-full  p-5">
                  <Image
                    width={100}
                    src={First}
                    alt="LoaImage"
                    // style={{ filter: "invert(100%)" }}
                  />
                  <p className=" text-lg font-normal leading-8">
                    Loans upto <br />₹ 3 Crores.
                  </p>{" "}
                </div>
                <div className="flex flex-col items-center  md:border-b md:border-black    pr-4 mb-4 z-10 sm:mb-0 w-full  p-5">
                  <Image
                    width={100}
                    src={Second}
                    alt="tenureImage"
                    style={{ filter: "invert(100%)" }}
                  />
                  <p className=" text-lg font-normal leading-8">
                    Tenure Up to <br />
                    60 months.
                  </p>
                </div>

                <div className="flex flex-col items-center md:border-r md:border-black w-full  p-5">
                  <Image width={100} src={Third} alt="ColabImage" />
                  <p className=" text-lg font-normal leading-8 ">
                    Avail maximum loan amount against your vehicle.
                  </p>
                </div>
                <div className="flex flex-col items-center      pr-4 mb-4 sm:mb-0 w-full ">
                  <Image
                    width={100}
                    src={Fourth}
                    alt="attractiveImage"
                    // style={{ filter: "invert(100%)" }}
                  />
                  <p className=" text-lg font-normal leading-8">
                    Loans for vehicles up to 15 years of vintage.
                  </p>
                </div>
              </div>
            </>
          )}
          {selected == "car" && (
            <>
              <div className="grid grid-cols-2 place-items-center gap-8 md:gap-0">
                <div className="flex flex-col items-center pr-4 mb-4 z-10 md:border-r md:border-b md:border-black sm:mb-0 w-full  p-5">
                  <Image
                    width={100}
                    src={First}
                    alt="LoaImage"
                    // style={{ filter: "invert(100%)" }}
                  />
                  <p className=" text-lg font-normal leading-8">
                    Loans upto <br />₹ 25 Lakhs
                  </p>{" "}
                </div>
                <div className="flex flex-col items-center  md:border-b md:border-black     w-full  p-5">
                  <Image
                    width={100}
                    src={Second}
                    alt="tenureImage"
                    style={{ filter: "invert(100%)" }}
                  />
                  <p className=" text-lg font-normal leading-8">
                    Tenure Up to <br />
                    48 months.
                  </p>
                </div>

                <div className="flex flex-col items-center md:border-r md:border-black w-full  p-8">
                  <Image width={100} src={Third} alt="ColabImage" />
                  <p className=" text-lg font-normal leading-8 ">
                    Avail maximum loan amount against your vehicle.
                  </p>
                </div>
                <div className="flex flex-col items-center    pr-4 mb-4 sm:mb-0 w-full p-5 ">
                  <Image
                    width={100}
                    src={Fourth}
                    alt="attractiveImage"
                    // style={{ filter: "invert(100%)" }}
                  />
                  <p className=" text-lg font-normal leading-8">
                    Special program for the CIBIL score greater than 750.
                  </p>
                </div>
              </div>
            </>
          )}
          {selected == "tractor" && (
            <>
              <div className="grid grid-cols-2 place-items-center gap-8 md:gap-0">
                <div className="flex flex-col items-center md:border-r md:border-b md:border-black  pr-4 mb-4 z-10 sm:mb-0 w-full p-5">
                  <Image
                    width={100}
                    src={First}
                    alt="LoaImage"
                    // style={{ filter: "invert(100%)" }}
                  />
                  <p className=" text-lg font-normal leading-8">
                    Loans upto <br />₹ 10 Lakhs.
                  </p>{" "}
                </div>
                <div className="flex flex-col items-center  md:border-b md:border-black   pr-4 mb-4 z-10 sm:mb-0 w-full  p-5">
                  <Image
                    width={100}
                    src={Second}
                    alt="tenureImage"
                    style={{ filter: "invert(100%)" }}
                  />
                  <p className=" text-lg font-normal leading-8">
                    Tenure Up to <br />
                    48 months.
                  </p>
                </div>
                <div className="flex flex-col items-center w-full md:border-r  md:border-black   p-5">
                  <Image width={100} src={Third} alt="ColabImage" />
                  <p className=" text-lg font-normal leading-8 ">
                    Avail maximum loan amount against your vehicle.
                  </p>
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      <div id="documents" className="bg-no-repeat bg-cover">
        <div className="pt-8">
          <h2 className="uppercase text-4xl md:text-5xl font-bold text-center text-[rgb(0,0,0)] mb-2">
            <span>
              Easy Eligibility Criteria <br />
            </span>
            & Documentation
          </h2>
          <div className="my-4 flex justify-center">
            <div className="md:flex md:flex-row justify-center md:w-[786.3px] md:h-[50px] md:border md:rounded-full md:bg-gray-300">
              <div
                onClick={() => setSelectedE("commercial")}
                className={`h-[50px] w-[262.1px] border md:border-none rounded-full md:rounded-none  flex justify-center text-lg items-center cursor-pointer ${
                  selectedE === "commercial" &&
                  "!rounded-full bg-[#F30402] text-white"
                } `}
              >
                Used Commercial Vehicle Loan
              </div>
              <div
                onClick={() => setSelectedE("car")}
                className={`h-[50px] w-[262.1px]  flex justify-center  border md:border-none rounded-full md:rounded-none  text-lg items-center cursor-pointer ${
                  selectedE === "car" && "!rounded-full bg-[#F30402] text-white"
                } `}
              >
                Used Car Loan
              </div>
              <div
                onClick={() => setSelectedE("tractor")}
                className={`h-[50px] w-[262.1px]  border md:border-none rounded-full md:rounded-none  flex justify-center items-center text-lg cursor-pointer ${
                  selectedE === "tractor" &&
                  "!rounded-full bg-[#F30402] text-white"
                } `}
              >
                Used Tractor Loan
              </div>
            </div>
          </div>
          {selectedE === "commercial" && (
            <div className="flex items-center justify-center mb-2 p-6 mt-2">
              <div className="w-full md:w-[70%] lg:w-[58%] px-4 py-4 bg-[#ffffff] shadow-lg rounded-3xl shadow-[rgba(0,0,0,0.3)]">
                <div className="flex uppercase text-3xl font-semibold text-[#722e3e] justify-between items-center flex-wrap p-4 py-2">
                  <div className="flex flex-col items-center mb-2 sm:mb-0 w-full sm:w-[45%] md:w-[30%] lg:w-[30%]">
                    criteria
                    <br />
                  </div>
                  <div className="flex flex-col items-center w-full sm:w-[50%] md:w-[50%] lg:w-[50%]">
                    requirement
                    <br />
                  </div>
                </div>

                <div className="flex justify-between items-center flex-wrap">
                  <div className="flex flex-col items-center mb-2 sm:mb-0 w-full sm:w-[45%] md:w-[30%] lg:w-[30%]">
                    <p className="text-[#373535] text-lg font-medium leading-6">
                      Age
                    </p>
                    <br />
                  </div>
                  <div className="flex flex-col items-center w-full sm:w-[50%] md:w-[50%] lg:w-[50%]">
                    <p className="text-[#373535] text-lg font-medium leading-6 text-center">
                      18-65
                    </p>
                    <br />
                  </div>
                </div>

                <div className="w-80% h-1 bg-gradient-to-r from-[#722e3e] to-[#f68c28]"></div>
                <br />
                <div className="flex justify-between items-center flex-wrap">
                  <div className="flex flex-col items-center mb-2 sm:mb-0 w-full sm:w-[45%] md:w-[30%] lg:w-[30%]">
                    <p className="text-[#373535] text-lg font-medium leading-6">
                      Experience
                    </p>
                    <br />
                  </div>
                  <div className="flex flex-col items-center w-full sm:w-[50%] md:w-[50%] lg:w-[50%]">
                    <p className="text-[#373535] text-lg font-medium leading-6 text-center">
                      2 years of experience in transportation
                    </p>
                    <br />
                  </div>
                </div>
                <div className="w-80% h-1 bg-gradient-to-r from-[#722e3e] to-[#f68c28]"></div>
                <br />
                <div className="flex justify-between items-center flex-wrap">
                  <div className="flex flex-col items-center mb-2 sm:mb-0 w-full sm:w-[45%] md:w-[30%] lg:w-[30%]">
                    <p className="text-[#373535] text-lg font-medium leading-6">
                      Property Ownership
                    </p>
                    <br />
                  </div>
                  <div className="flex flex-col items-center w-full sm:w-[50%] md:w-[50%] lg:w-[50%]">
                    <p className="text-[#373535] text-lg font-medium leading-6 text-center">
                      The applicant or the guarantor must own a residential or
                      commercial property
                    </p>
                    <br />
                  </div>
                </div>
                <div className="w-80% h-1 bg-gradient-to-r from-[#722e3e] to-[#f68c28]"></div>

                <br />
                <div className="flex justify-between items-center flex-wrap">
                  <div className="flex flex-col items-center mb-2 sm:mb-0 w-full sm:w-[45%] md:w-[30%] lg:w-[30%]">
                    <p className="text-[#373535] text-lg font-medium leading-6">
                      CIBIL Score
                    </p>
                    <br />
                  </div>
                  <div className="flex flex-col items-center w-full sm:w-[50%] md:w-[50%] lg:w-[50%]">
                    <p className="text-[#373535] text-lg font-medium leading-6 text-center">
                    The CIBIL score must be greater than 650. Applicants with no prior credit history are also eligible.
                    </p>
                    <br />
                  </div>
                </div>
                <div className="w-80% h-1 bg-gradient-to-r from-[#722e3e] to-[#f68c28]"></div>
              </div>
            </div>
          )}
          {selectedE === "car" && (
            <div className="flex items-center justify-center mb-2 p-6 mt-2">
              <div className="w-full md:w-[70%] lg:w-[58%] px-4 py-4 bg-[#ffffff] shadow-lg rounded-3xl shadow-[rgba(0,0,0,0.3)]">
                <div className="flex uppercase text-3xl font-semibold text-[#722e3e] justify-between items-center flex-wrap p-4 py-2">
                  <div className="flex flex-col items-center mb-2 sm:mb-0 w-full sm:w-[45%] md:w-[30%] lg:w-[30%]">
                    criteria
                    <br />
                  </div>
                  <div className="flex flex-col items-center w-full sm:w-[50%] md:w-[50%] lg:w-[50%]">
                    requirement
                    <br />
                  </div>
                </div>

                <div className="flex justify-between items-center flex-wrap">
                  <div className="flex flex-col items-center mb-2 sm:mb-0 w-full sm:w-[45%] md:w-[30%] lg:w-[30%]">
                    <p className="text-[#373535] text-lg font-medium leading-6">
                      Age
                    </p>
                    <br />
                  </div>
                  <div className="flex flex-col items-center w-full sm:w-[50%] md:w-[50%] lg:w-[50%]">
                    <p className="text-[#373535] text-lg font-medium leading-6 text-center">
                      21-65
                    </p>
                    <br />
                  </div>
                </div>

                <div className="w-80% h-1 bg-gradient-to-r from-[#722e3e] to-[#f68c28]"></div>
                <br />
                <div className="flex justify-between items-center flex-wrap">
                  <div className="flex flex-col items-center mb-2 sm:mb-0 w-full sm:w-[45%] md:w-[30%] lg:w-[30%]">
                    <p className="text-[#373535] text-lg font-medium leading-6">
                      Employment Stability
                    </p>
                    <br />
                  </div>
                  <div className="flex flex-col items-center w-full sm:w-[50%] md:w-[50%] lg:w-[50%]">
                    <p className="text-[#373535] text-lg font-medium leading-6 text-center">
                      2 years of experience in business for self-employed
                      applicants.
                      <br />3 years of employment for salaried applicants
                    </p>
                    <br />
                  </div>
                </div>
                <div className="w-80% h-1 bg-gradient-to-r from-[#722e3e] to-[#f68c28]"></div>
                <br />
                <div className="flex justify-between items-center flex-wrap">
                  <div className="flex flex-col items-center mb-2 sm:mb-0 w-full sm:w-[45%] md:w-[30%] lg:w-[30%]">
                    <p className="text-[#373535] text-lg font-medium leading-6">
                      CIBIL Score
                    </p>
                    <br />
                  </div>
                  <div className="flex flex-col items-center w-full sm:w-[50%] md:w-[50%] lg:w-[50%]">
                    <p className="text-[#373535] text-lg font-medium leading-6 text-center">
                    The CIBIL score must be greater than 675+    
                    </p>
                    <br />
                  </div>
                </div>
                <div className="w-80% h-1 bg-gradient-to-r from-[#722e3e] to-[#f68c28]"></div>
              </div>
            </div>
          )}
          {selectedE === "tractor" && (
            <div className="flex items-center justify-center mb-2 p-6 mt-2">
              <div className="w-full md:w-[70%] lg:w-[58%] px-4 py-4 bg-[#ffffff] shadow-lg rounded-3xl shadow-[rgba(0,0,0,0.3)]">
                <div className="flex uppercase text-3xl font-semibold text-[#722e3e] justify-between items-center flex-wrap p-4 py-2">
                  <div className="flex flex-col items-center mb-2 sm:mb-0 w-full sm:w-[45%] md:w-[30%] lg:w-[30%]">
                    criteria
                    <br />
                  </div>
                  <div className="flex flex-col items-center w-full sm:w-[50%] md:w-[50%] lg:w-[50%]">
                    requirement
                    <br />
                  </div>
                </div>

                <div className="flex justify-between items-center flex-wrap">
                  <div className="flex flex-col items-center mb-2 sm:mb-0 w-full sm:w-[45%] md:w-[30%] lg:w-[30%]">
                    <p className="text-[#373535] text-lg font-medium leading-6">
                      Age
                    </p>
                    <br />
                  </div>
                  <div className="flex flex-col items-center w-full sm:w-[50%] md:w-[50%] lg:w-[50%]">
                    <p className="text-[#373535] text-lg font-medium leading-6 text-center">
                      The applicant&#39;s business must have a vintage more than
                      3 years.
                    </p>
                    <br />
                  </div>
                </div>

                <div className="w-80% h-1 bg-gradient-to-r from-[#722e3e] to-[#f68c28]"></div>
                <br />
                <div className="flex justify-between items-center flex-wrap">
                  <div className="flex flex-col items-center mb-2 sm:mb-0 w-full sm:w-[45%] md:w-[30%] lg:w-[30%]">
                    <p className="text-[#373535] text-lg font-medium leading-6">
                      Annual Turnover
                    </p>
                    <br />
                  </div>
                  <div className="flex flex-col items-center w-full sm:w-[50%] md:w-[50%] lg:w-[50%]">
                    <p className="text-[#373535] text-lg font-medium leading-6 text-center">
                      The applicant&#39;s business must have a minumum turnover
                      of Rs.50 Lakhs
                    </p>
                    <br />
                  </div>
                </div>
                <div className="w-80% h-1 bg-gradient-to-r from-[#722e3e] to-[#f68c28]"></div>
                <br />
                <div className="flex justify-between items-center flex-wrap">
                  <div className="flex flex-col items-center mb-2 sm:mb-0 w-full sm:w-[45%] md:w-[30%] lg:w-[30%]">
                    <p className="text-[#373535] text-lg font-medium leading-6">
                      Business Vintage
                    </p>
                    <br />
                  </div>
                  <div className="flex flex-col items-center w-full sm:w-[50%] md:w-[50%] lg:w-[50%]">
                    <p className="text-[#373535] text-lg font-medium leading-6 text-center">
                      The applicant&#39;s business must have a vintage more than
                      3 years.
                    </p>
                    <br />
                  </div>
                </div>
                <div className="w-80% h-1 bg-gradient-to-r from-[#722e3e] to-[#f68c28]"></div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* hjggcxvhvhvh hgvhvhggv */}
      <div className="px-0 relative bg-[#f68c28] overflow-hidden  p-4 mt-0 w-screen flex flex-col md:flex-row lg:h-[450px]">
        <div className="flex  flex-col pt-6 w-full   px-5 md:px-0">
          <div className="">
            <h2 className="uppercase text-5xl md:text-5xl font-bold text-center text-black ">
              <span className="">required </span>
              documents
            </h2>
          </div>
          <div className="my-4 flex justify-center">
            <div className="md:flex md:flex-row justify-center md:w-[524.2px] md:h-[50px] md:border md:rounded-full md:bg-gray-300">
              <div
                onClick={() => setSelectedR("commercial")}
                className={`h-[50px] w-[262.1px] border md:border-none rounded-full md:rounded-none  flex justify-center text-lg items-center cursor-pointer ${
                  selectedR === "commercial" &&
                  "!rounded-full bg-[#F30402] text-white"
                } `}
              >
                Used Commercial Vehicle Loan
              </div>
              <div
                onClick={() => setSelectedR("car")}
                className={`h-[50px] w-[262.1px]  flex justify-center  border md:border-none rounded-full md:rounded-none  text-lg items-center cursor-pointer ${
                  selectedR === "car" && "!rounded-full bg-[#F30402] text-white"
                } `}
              >
                Used Car Loan
              </div>
              {/* <div
                onClick={() => setSelected("tractor")}
                className={`h-[50px] w-[262.1px]  border md:border-none rounded-full md:rounded-none  flex justify-center items-center text-lg cursor-pointer ${
                  selected === "tractor" &&
                  "!rounded-full bg-[#F30402] text-white"
                } `}
              >
                Used Tractor Loan
              </div> */}
            </div>
          </div>
          {selectedR === "commercial" && (
            <div className="flex  flex-row flex-wrap justify-center  px-4 mx-auto mt-8 gap-16 lg:gap-8">
              <div className="text-black flex flex-col text-xl  items-center">
                <div className="bg-[#f30402]  rounded-full h-[120px] w-[120px] mb-1 flex justify-center items-center p-1  ">
                  <Image
                    width={100}
                    height={100}
                    src={Applicant.src}
                    alt="rightIcon"
                    className="scale-110"
                    // style={{ filter: "invert(100%)" }}
                  />
                </div>
                <p className="lg:text-[18px] text-lg w-40 md:w-60 text-center leading-5 mt-3">
                  KYC Documents
                </p>
              </div>
              <div className="text-black flex flex-col text-xl  items-center">
                <div className="bg-[#f30402]  rounded-full h-[120px] w-[120px] mb-1 flex justify-center items-center p-1  ">
                  <Image
                    width={90}
                    height={90}
                    src={Icon.src}
                    className="scale-110"
                    alt="rightIcon"
                    // style={{ filter: "invert(100%)" }}
                  />
                </div>
                <p className="lg:text-[18px] text-lg w-40 md:w-60 text-center leading-5 mt-3">
                  Property ownership proof
                </p>
              </div>
              <div className="text-black flex flex-col text-xl  items-center">
                <div className="bg-[#f30402]  rounded-full h-[120px] w-[120px] mb-1   flex justify-center items-center p-1  ">
                  <Image
                    width={70}
                    height={70}
                    src={Bank.src}
                    className="scale-125 mt-1"
                    alt="rightIcon"
                    // style={{ filter: "invert(100%)" }}
                  />
                </div>
                <p className="lg:text-[18px] text-lg w-40 md:w-60 text-center leading-5 mt-3">
                  Bank Account Statement of 6 months
                </p>
              </div>
              <div className="text-black flex flex-col text-xl  items-center">
                <div className="bg-[#f30402]  rounded-full h-[120px] w-[120px] mb-1 flex justify-center items-center p-1  ">
                  <Image
                    width={70}
                    height={70}
                    src={Financial.src}
                    alt="rightIcon"
                    // style={{ filter: "invert(100%)" }}
                  />
                </div>
                <p className="lg:text-[18px] text-lg w-40 md:w-60 text-center leading-5 mt-3">
                  Valid Driving License
                </p>
              </div>
            </div>
          )}
          {selectedR === "car" && (
            <div className="flex  flex-row flex-wrap justify-center  px-4 mx-auto mt-8 gap-16 lg:gap-8">
              <div className="text-black flex flex-col text-xl  items-center">
                <div className="bg-[#f30402]  rounded-full h-[120px] w-[120px] mb-1 flex justify-center items-center p-1  ">
                  <Image
                    width={100}
                    height={100}
                    src={Applicant.src}
                    alt="rightIcon"
                    className="scale-110"
                    // style={{ filter: "invert(100%)" }}
                  />
                </div>
                <p className="lg:text-[18px] text-lg w-40 md:w-60 text-center leading-5 mt-3">
                  KYC Documents
                </p>
              </div>
              <div className="text-black flex flex-col text-xl  items-center">
                <div className="bg-[#f30402]  rounded-full h-[120px] w-[120px] mb-1 flex justify-center items-center p-1  ">
                  <Image
                    width={90}
                    height={90}
                    src={Icon.src}
                    className="scale-110"
                    alt="rightIcon"
                    // style={{ filter: "invert(100%)" }}
                  />
                </div>
                <p className="lg:text-[18px] text-lg w-40 md:w-60 text-center leading-5 mt-3">
                  3 months’ salary slip for salaried applicants. 2 years of
                  Income Tax Returnsand Business ownership proof for
                  self-employed applicants
                </p>
              </div>
              <div className="text-black flex flex-col text-xl  items-center">
                <div className="bg-[#f30402]  rounded-full h-[120px] w-[120px] mb-1   flex justify-center items-center p-1  ">
                  <Image
                    width={70}
                    height={70}
                    src={Bank.src}
                    className="scale-125 mt-1"
                    alt="rightIcon"
                    // style={{ filter: "invert(100%)" }}
                  />
                </div>
                <p className="lg:text-[18px] text-lg w-40 md:w-60 text-center leading-5 mt-3">
                  Bank Account Statement of 6 months
                </p>
              </div>
            </div>
          )}

          <br />
        </div>
      </div>
      <div
        data-aos="fade-up"
        data-aos-duration="700"
        // style={{
        //   backgroundImage: `url("${bg}")`,
        // }}
        className="btn-4 w-[90%] md:w-[80%] bg-[#853047]/90 z-10  h-60 sm:h-52 mx-auto rounded-3xl  px-10 md:px-20  relative top-24"
      >
        <div className="flex h-full justify-center  gap-3  sm:justify-between items-center ">
          <div>
            <p className="text-white  text-4xl">Get a </p>
            <p className="text-white font-medium text-2xl">
              <span className="font-bold text-4xl capitalize">
                Used Vehicle Loan
              </span>
            </p>
          </div>
          <div className="relative flex h-16 w-[250px]  sm:w-[500px]">
            {/* <input
              type="email"
              className="w-full h-full px-4 py-4 rounded-lg focus:outline-none"
              placeholder="Email Address"
            /> */}
            <div className="absolute right-2 top-3 sm:top-1.5 px-2 sm:px-6 py-1 sm:py-3 space-x-2 rounded-lg   flex justify-center items-center bg-[#F00402] text-xl text-white">
              {/* <CiMail /> */}
              <div onClick={() => setOpenModal(true)}>
                <span>Apply Now</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* <div className="flex mb-0 h-[275px] -mt-5 w-full relative">
        <div
          className=" bg-[#dbd9da] z-1 w-[50%] md:w-[70%]"
          style={{
            clipPath: "polygon(0 0, 100% 0, 75% 100%, 0 100%)",
            zIndex: "10",
          }}
        >
          <div className="flex flex-col items-center justify-center h-full relative">
            <h2 className="text-2xl md:text-5xl font-bold py-5 text-[#000] mb-4">
              Get a Vyapar Loan
            </h2>
            <div className="flex items-center mb-4">
              <Image
                src={images.curveArrow}
                alt="Arrow"
                className="mr-4 md:w-[50px] w-[30px]"
              />
              <Button
                containerStyle={{ marginTop: "1rem" }}
                onClick={onClickSubmit}
              />
            </div>
          </div>
        </div>
        <div
          className=" bg-cover bg-center  mt-[1px] absolute top-0 w-[70%] md:w-[50%] h-[273px] right-0 after:bg-red-400 after:w-full after:h-full after:absolute after:top-0 after:left-0 after:opacity-40"
          style={{
            backgroundImage: `url(${images.handShaking.src})`,
          }}
        ></div>
      </div> */}
      <Modal
        isOpen={isOpenModal}
        onRequestClose={() => setOpenModal(false)}
        style={customStyles}
      >
        <button
          className=" absolute top-1 right-0 w-[30px] h-[30px]"
          style={{ color: "black" }}
          onClick={() => setOpenModal(false)}
        >
          <RxCross2 size={24} />
        </button>
        <div className="z-20 flex justify-center items-center space-x-16 w-full h-full">
          <Link
            href="/apply/parivahan/used-commercial-vehicle"
            className="h-36 w-40 hover:scale-110 duration-300 hover:rounded-none cursor-pointer flex flex-col justify-center items-center bg-gradient-to-r to-[#f68c28] from-[#722e3e] !text-white rounded-md"
          >
            <img src={paricom.src} className="h-16 w-16 " />
            <div className="text-center">Used Commercial Vehicle Loan</div>
          </Link>
          <Link
            href="/apply/parivahan/used-car-loan"
            className="h-36 w-40 hover:scale-110 duration-300 hover:rounded-none cursor-pointer flex flex-col justify-center items-center bg-gradient-to-r to-[#f68c28] from-[#722e3e] !text-white rounded-md"
          >
            <img
              src={parivahans.src}
              style={{ filter: "invert(100%)" }}
              className="h-16 w-16 "
            />
            <div className="text-center">Used Car Loan</div>
          </Link>
        </div>
      </Modal>
    </>
  );
};

export default ParivahanLoanComponent;
