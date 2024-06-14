"use client";
import React, { useEffect, useState } from "react";
import LoanCalculatorComponent from "../loanCalulatorComponent";
import Image from "next/image";
import useGetQuery from "@/src/hooks/getQuery.hook";
import apiUrls from "@/src/apis/urls";
import { Loading } from "../shared/Loading";
import First from "../../assets/images/loan.png";
import Second from "../../assets/images/tenure.png";
import Third from "../../assets/images/thirdd.png";
import Fourth from "../../assets/images/rates.png";
import Fifth from "../../assets/images/minimum-documnetation.png";
import Sixth from "../../assets/images/quick-processing-.png";
import Applicant from "@/src/assets/images/RDIcon/1.png";
import Bank from "@/src/assets/images/statementss.png";
import Financial from "@/src/assets/images/financial.png";
import Property from "@/src/assets/images/propertyyy.png";
import Icon from "@/src/assets/images/ownership.png";
import Link from "next/link";
import LoanSection from "../loanComponentCategory";

const VyaparLoanComponentCard = () => {
  const [selected, setSelected] = useState("Overview");

  const onClickSubmit = () => {
    window.location.href = "/apply";
  };

  const { getQuery } = useGetQuery();
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState({});

  const getLoanType = async () => {
    setLoading(true);
    await getQuery({
      url: apiUrls?.loanType?.getLoanType,
      onSuccess: (result) => {
        const data = result?.data?.filter((item) => item?.name === "Vyapar");
        setData(data?.[0]);
        setLoading(false);
      },
      onFail: (err) => {
        console.log(err);
        setLoading(false);
      },
    });
  };

  useEffect(() => {
    getLoanType();
  }, []);

  if (loading) {
    return <Loading />;
  }

  const bg2 = "/OfferingsBg.jpeg";
  const penWriting = "/penWriting.webp";

  return (
    <>
      <div
        // style={{
        //   backgroundImage: `url(${images.newBG.src})`,
        //   backgroundSize: "cover",
        //   marginTop: "",
        //   backgroundPosition: "center",
        //   backgroundRepeat: "no-repeat",
        // }}
        className="bg-no-repeat bg-cover "
      >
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
            selected={selected}
            items={[
              {
                title: "Overview",
                onClick: () => {
                  setSelected("Overview");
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
                  setSelected("Features");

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
                  setSelected("EMI Calculator");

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
                title: "Eligibility Calculator",
                onClick: () => {
                  setSelected("Eligibility Calculator");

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
                  setSelected("Eligibility & Documents");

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
            className="w-full md:w-[70%] lg:w-[60%] p-5  py-6 md:py-[50px]  border border-[#F30402] rounded-2xl"
          >
            <h2 className="uppercase font-bold text-4xl mb-1 text-[#2d292d] text-center">
              {/* {data?.title} */}Secured Business Loan
            </h2>
            <h4 className="uppercase text-2xl text-[#2d292d] mb-10 text-center">
              ({data?.title})
            </h4>
            {/* <p className="text-[#434343] text-xl font-semimedium leading-8">
            Vyapar loans are tailored for businesses, supporting their financial
            needs. Whether you're a small enterprise or a thriving startup,
            Vyapar loans offer flexible solutions to boost working capital,
            purchase inventory, and expand operations. Streamlined application
            processes and competitive interest rates make Vyapar loans a
            reliable choice for entrepreneurs seeking financial growth.
          </p>
          <br />
          <p className="text-[#434343] font-semimedium text-xl leading-8">
            Vyapar loans are tailored for businesses, supporting their financial
            needs. Whether you're a small enterprise or a thriving startup,
            Vyapar loans offer flexible solutions to boost working capital
          </p>
          <br />
          <p className="text-[#434343] font-semimedium text-xl leading-8">
            Streamlined application processes and competitive interest rates
            make Vyapar loans a reliable choice for entrepreneurs seeking
            financial growth.
          </p> */}
            <p className="text-[#434343] text-justify text-xl font-semimedium leading-8">
              Are you ready to elevate your business? Whether you&#39;re an
              established enterprise or a thriving startup, we recognize the
              importance of swift and high-value financial assistance. That&#39;s
              where Vyapar Loans comes in. Our secured business loans cater to
              your needs, from inventory purchases to working capital boosts and
              operational expansions, enabling you to achieve your business
              goals with ease. With simplified applications and competitive
              rates, Vyapar Loans is your pathway to accelerated growth and
              profitability.
            </p>
          </div>
        </div>
        <LoanCalculatorComponent selectedItem={"Vyapar Loan"} />
      </div>

      <div
        data-aos="fade-up"
        data-aos-duration="700"
        id="features"
        style={{
          backgroundImage: `url(${bg2})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
        className="flex items-center justify-center  py-10 text-black"
      >
        <div className="w-full md:w-4/5 lg:w-3/4 xl:w-2/3 2xl:w-1/2 p-5 md:p-8 text-center">
          <h2 className="uppercase text-5xl md:text-5xl font-bold text-center text-[rgb(0,0,0)] mb-8">
            <span className="">features & </span>
            benefits
          </h2>
          <div className="flex justify-between items-center flex-wrap -mb-5">
            <div className="flex flex-col items-center sm:border-r sm:border-[#4a4d4f5b] pr-4 mb-4 z-10 sm:mb-0 w-full sm:w-[33.33%] p-5">
              <Image
                width={100}
                src={First}
                alt="LoaImage"
                // style={{ filter: "invert(100%)" }}
              />
              <p className=" text-lg font-normal leading-8">
                Loans upto <br />₹ 3 Crores
              </p>{" "}
            </div>
            <div className="flex flex-col items-center sm:border-r sm:border-[#4a4d4f5b] pr-4 mb-4 z-10 sm:mb-0 w-full sm:sm:w-[33.33%] p-5">
              <Image
                width={100}
                src={Second}
                alt="tenureImage"
                style={{ filter: "invert(100%)" }}
              />
              <p className=" text-lg font-normal leading-8">
                Tenure upto <br />
                15 Years
              </p>
            </div>
            <div className="flex flex-col items-center w-full sm:sm:w-[33.33%] p-5">
              <Image width={100} src={Third} alt="ColabImage" />
              <p className=" text-lg font-normal leading-8 ">
                Maximum Loan Against Property
              </p>
            </div>
          </div>
          <div className="hidden sm:block w-80% h-0.5 z-0 bg-[#4a4d4f5b]"></div>
          <div className="flex justify-between items-center flex-wrap">
            <div className="flex flex-col items-center sm:border-r sm:border-[#4a4d4f5b]  pr-4 mb-4 sm:mb-0 w-full sm:w-[33.33%]">
              <Image
                width={100}
                src={Fourth}
                alt="attractiveImage"
                // style={{ filter: "invert(100%)" }}
              />
              <p className=" text-lg font-normal leading-8">
                Attractive Rate <br /> of Interest
              </p>
            </div>
            <div className="flex flex-col items-center sm:border-r sm:border-[#4a4d4f5b] pr-4 mb-4 sm:mb-0 w-full sm:w-[33.33%]">
              <Image
                width={100}
                src={Fifth}
                alt="maxImage"
                style={{ filter: "invert(100%)" }}
              />
              <p className="text-lg font-normal leading-8">
                Minimum Documentation
              </p>{" "}
            </div>
            <div className="flex flex-col items-center w-full sm:w-[33.33%]">
              <Image
                width={100}
                src={Sixth}
                alt="QuichImage"
                style={{ filter: "invert(100%)" }}
              />
              <p className=" text-lg font-normal leading-8 ">
                Quick Loan <br />
                Processing
              </p>
            </div>
          </div>
        </div>
      </div>

      <div
        // style={{
        //   backgroundImage: `url('${images.newBG.src}')`,
        // }}
        data-aos="fade-up"
        data-aos-duration="700"
        id="documents"
        className="bg-no-repeat bg-cover "
      >
        <div className="pt-16">
          <h2 className="uppercase text-5xl md:text-5xl font-bold text-center text-[rgb(0,0,0)] mb-8">
            <span>
              Easy Eligibility Criteria <br />
            </span>{" "}
            & Documentation
          </h2>
          <div className="flex items-center justify-center mb-10 p-8 mt-10">
            <div className="w-full md:w-[70%] lg:w-[58%] p-5 bg-[#ffffff] shadow-lg rounded-3xl shadow-[rgba(0,0,0,0.3)] py-6 md:py-[50px]">
              <div className="flex uppercase text-4xl font-semibold text-[#722e3e] justify-between items-center flex-wrap p-5">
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
                  <p className="text-[#373535] text-xl font-medium leading-8">
                    Age
                  </p>
                  <br />
                </div>
                <div className="flex flex-col items-center w-full sm:w-[50%] md:w-[50%] lg:w-[50%]">
                  <p className="text-[#373535] text-xl font-medium leading-8 text-center">
                    Applicant must be between 23 and 65 years old.
                  </p>
                  <br />
                </div>
              </div>

              <div className="w-80% h-1 bg-gradient-to-r  from-[#722e3e] to-[#f68c28]"></div>
              <br />
              <div className="flex justify-between items-center flex-wrap">
                <div className="flex flex-col items-center mb-4 sm:mb-0 w-full sm:w-[45%] md:w-[30%] lg:w-[30%]">
                  <p className="text-[#373535] text-xl font-medium leading-8">
                    Business Vintage
                  </p>
                  <br />
                </div>
                <div className="flex flex-col items-center w-full sm:w-[50%] md:w-[50%] lg:w-[50%]">
                  <p className="text-[#373535] text-xl font-medium leading-8 text-center">
                    The business must be older than 3 years.
                  </p>
                  <br />
                </div>
              </div>
              <div className="w-80% h-1 bg-gradient-to-r  from-[#722e3e] to-[#f68c28]"></div>
              <br />
              <div className="flex justify-between items-center flex-wrap">
                <div className="flex flex-col items-center mb-4 sm:mb-0 w-full sm:w-[45%] md:w-[30%] lg:w-[30%]">
                  <p className="text-[#373535] text-xl font-medium leading-8">
                    CIBIL Score
                  </p>
                  <br />
                </div>
                <div className="flex flex-col items-center w-full sm:w-[50%] md:w-[50%] lg:w-[50%]">
                  <p className="text-[#373535] text-xl font-medium leading-8 text-center">
                    The CIBIL score must be greater than 675.
                  </p>
                  <br />
                </div>
              </div>
              <div className="w-80% h-1 bg-gradient-to-r  from-[#722e3e] to-[#f68c28]"></div>
            </div>
          </div>
        </div>
      </div>

      {/* hjggcxvhvhvh hgvhvhggv */}
      <div
        data-aos="fade-up"
        data-aos-duration="700"
        className="px-0 relative bg-[#f68c28] overflow-hidden  p-4 mt-0 w-screen flex flex-col md:flex-row md:h-[400px] "
      >
        {/* <div className="absolute top-0 h-full w-full flex z-[-10] overflow-hidden">
          <div className="mb-4 md:mb-0 w-full md:w-[45%] h-full  ">
            <img
              className="w-full h-full "
              src={bgImage.src}
              alt="attractiveImage"
            />
          </div>
          <div className="h-full w-[55%] bg-[#f68c28] "></div>
        </div>
        <div className="z-[-10] absolute top-[-5%] left-[36.5%] rotate-12 h-[720px] w-[200px] bg-[#f68c28]"></div> */}

        <div className="flex  flex-col pt-6 w-full   px-5 md:px-0">
          <div className="">
            <h2 className="uppercase text-5xl md:text-5xl font-bold text-center text-black ">
              <span className="">required </span>
              documents
            </h2>
          </div>
          <div className="flex flex-col md:flex-row px-4 mx-auto mt-16 space-y-4 md:space-y-0 md:space-x-4">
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
              <p className="text-[18px] md:w-60 text-center leading-5 mt-3">
                KYC of Applicant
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
              <p className="text-[18px] md:w-60 text-center leading-5 mt-3">
                Business Ownership Proof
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
              <p className="text-[18px] md:w-60 text-center leading-5 mt-3">
                6-12 Months of Bank Statements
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
              <p className="text-[18px] md:w-60 text-center leading-5 mt-3">
                Financial Documents
              </p>
            </div>
            <div className="text-black flex flex-col text-xl  items-center">
              <div className="bg-[#f30402]  rounded-full  h-[120px] w-[120px] mb-1 flex justify-center items-center p-1  ">
                <Image
                  width={70}
                  height={70}
                  src={Property.src}
                  alt="rightIcon"
                  // style={{ filter: "invert(100%)" }}
                />
              </div>
              <p className="text-[18px] md:w-60 text-center leading-5 mt-3">
                Property Papers
              </p>
            </div>
          </div>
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
              <span className="font-bold text-5xl capitalize">
                Secured Business Loan!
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
              <Link href="/apply">
                <span>Apply Now</span>
              </Link>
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
    </>
  );
};

export default VyaparLoanComponentCard;
