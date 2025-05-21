"use client";
import React, { useState } from "react";
import LoanCalculatorComponent from "../loanCalulatorComponent";
import Image from "next/image";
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
import FAQsComponent from "../FAQ";

const VyaparLoanComponentCard = () => {
  const [selected, setSelected] = useState("Overview");

  const bg2 = "/OfferingsBg.jpeg";

  const securedLoanFAQ = [
    {
      question: "What is a secured business loan?",
      answer: (
        <p>
          It is a business loan against property, where you pledge an asset as
          collateral. If you default, the lender can take the collateral to
          recover the loan.
        </p>
      ),
    },
    {
      question: "How does a secured business loan work?",
      answer: (
        <p>
          The borrower gives collateral, such as property or equipment, to
          secure the loan. Then the lender assesses the value of the collateral
          and approves the secured loan for business based on this, often
          offering a lower interest rate due to reduced risk.
        </p>
      ),
    },
    {
      question: "Who is eligible for a secured business loan?",
      answer: (
        <p>
          Typically, established businesses with valuable assets to pledge are
          eligible. Startups may also be eligible if they have assets to offer
          as collateral.
        </p>
      ),
    },
    {
      question:
        "What types of collateral can be used for a secured business loan?",
      answer: (
        <p>
          Common collateral includes real estate, equipment, inventory,
          vehicles, and other business assets. In some cases, personal assets,
          houses, flats, lands, etc. can also be used.
        </p>
      ),
    },
    {
      question:
        "What is the typical interest rate for a secured business loan?",
      answer: (
        <p>
          Interest rates vary based on the lender, collateral, and borrower’s
          credit score but generally range from 8% to 15% annually in India.
        </p>
      ),
    },
    {
      question:
        "How long does it take to process a secured business loan application?",
      answer: (
        <p>
          The processing time for a secured loan for business usually ranges
          from a few days to a few weeks, depending on the lender&#39;s
          verification process and the complexity of the collateral evaluation.
        </p>
      ),
    },
    {
      question: "Can I prepay my secured business loan?",
      answer: (
        <p>
          Yes, many lenders allow prepayment of secured business loans, but
          there might be a prepayment penalty depending on the loan terms.
        </p>
      ),
    },
    {
      question: "What happens if I default on a secured business loan?",
      answer: (
        <p>
          If you default on the business loan against property, the lender can
          seize the collateral used to secure the loan, which can include
          business or personal assets.
        </p>
      ),
    },
    {
      question:
        "What is the interest rate for a secured business loan at Ambit Finvest?",
      answer: (
        <p>
          We offer competitive interest rates, it starts from 12% but specific
          rates depend on the loan amount, collateral, and borrower&#39;s
          profile.
        </p>
      ),
    },
    {
      question: "Can I get a loan equivalent to the value of the collateral?",
      answer: (
        <p>
          Lenders generally do not offer a loan amount equal to 100% of the
          collateral’s value. Instead, they provide a percentage (Loan-to-Value
          ratio), usually ranging from 50% to 80%, depending on the property
          valuation.
        </p>
      ),
    },
    {
      question:
        "Can I also apply for a secured business loan for my startup from Ambit Finvest?",
      answer: (
        <p>
          Yes, Ambit Finvest may offer secured loans to startups if they have
          valuable collateral to pledge.
        </p>
      ),
    },
    {
      question: "What is the application process for a secured business loan?",
      answer: (
        <p>
          The application process generally includes submitting your business
          details, financial statements, credit score, and details of the
          collateral. Lenders will also assess the collateral’s value before
          approving the loan.
        </p>
      ),
    },
    {
      question:
        "What credit score is required to obtain a secured business loan from Ambit Finvest?",
      answer: (
        <p>
          If your credit score is above 675, you can easily apply for a business
          loan against property with us.
        </p>
      ),
    },
    {
      question:
        "Which is better: a secured business loan or an unsecured loan?",
      answer: (
        <p>
          Secured loans have lower interest rates and higher loan amounts and
          also require collateral like property or equipment. Business loan
          against property generally has a longer tenure whereas unsecured loans
          are easier to get but come with higher interest rates, smaller loan
          amounts, and shorter loan tenure. The best choice depends on your
          business needs and asset availability.
        </p>
      ),
    },
    {
      question:
        "Do you have a calculator to help make a decision based on interest rates?",
      answer: (
        <p>
          You can check your loan eligibility using our loan eligibility
          calculator and estimate your payments with our Business Loan EMI
          calculator.
        </p>
      ),
    },
    {
      question:
        "How can one apply for a secured business loan online or offline?",
      answer: (
        <p>
          You can apply online by clicking on this link{" "}
          <a
            className="text-blue-500"
            href="https://finvest.ambit.co/apply/secured-business-loan"
          >
            https://finvest.ambit.co/apply/secured-business-loan
          </a>{" "}
          and filling out the application form. To apply offline, visit the
          nearest branch or call 9015790157, and our customer support team will
          promptly get in touch with you.
        </p>
      ),
    },
  ];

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
                    var headerOffset = 250;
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
                    var headerOffset = 200;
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
            // data-aos="fade-up"
            // data-aos-duration="700"
            className="w-full md:w-[70%] lg:w-[60%] p-5  py-6 md:py-[50px]  border border-[#F30402] rounded-2xl"
          >
            <h1 className="uppercase font-bold text-3xl mb-1 text-[#2d292d] text-center">
              SECURED BUSINESS LOAN
            </h1>
            <h2 className="uppercase text-2xl text-[#2d292d] mb-10 text-center">
              (VYAPAR LOAN)
            </h2>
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
              Are you ready to grow your business? Whether you&#39;re an
              established enterprise or a thriving startup, we understand the
              need for quick and substantial financial support. That&#39;s where
              Vyapar Loans comes in. We offer collateral business loans—Vyapar
              Loans, the fastest way to help you expand your business. Our
              secured business loans cover everything from inventory purchases
              to working capital and operational expansions. With a simple
              application process and competitive rates, Vyapar Loans provides
              the secured loans for businesses that can drive your growth and
              profitability.
            </p>
          </div>
        </div>
        <LoanCalculatorComponent
          businessLoanHeading="Secured Business Loan EMI Calculator"
          eligibilityHeading={"Secured Business Loan Eligibility Calculator"}
          eligibilitySubHeading={
            "Check How Much Secured Business Funding You Can Access."
          }
          selectedItem={"Vyapar Loan"}
          category={`${
            selected === "Eligibility Calculator" ? "Eligibility" : "EMI"
          }`}
          innerHeading="Calculate your loan EMI with our business loan EMI calculator"
          description={
            "Ambit Finvest offers you the maximum business loan against your property. Simply enter your details, and our secured business loan eligibility calculator will quickly estimate the loan amount you’re eligible for, allowing you to plan more effectively and compare loan options with ease."
          }
        />
      </div>

      <div
        // data-aos="fade-up"
        // data-aos-duration="700"
        id="features"
        style={{
          backgroundImage: `url(${bg2})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
        className="flex items-center justify-center py-5 text-black"
      >
        <div className="w-full md:w-4/5 lg:w-3/4 xl:w-2/3 2xl:w-1/2 p-3 md:px-6 md:py-2 text-center">
          <h2 className="uppercase text-3xl md:text-4xl font-bold text-center text-[rgb(0,0,0)] mb-2">
            Features & Benefits of Our Secured Business Loan
          </h2>
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 md:gap-0 place-items-center">
            <div className="flex flex-col items-center  md:border-b md:border-r md:border-black  pr-4 mb-4 z-10 sm:mb-0 w-full  p-5">
              <Image
                width={100}
                src={First}
                alt="Secure your business with a property-backed loan"
                title="Property-backed secured business loans"
              />
              <p className="text-base font-normal leading-6">
                Loans up to <br />
                ₹3 Crores
              </p>
            </div>
            <div className="flex flex-col items-center  md:border-b md:border-r md:border-black  pr-4 mb-4 z-10 sm:mb-0 w-full  p-5">
              <Image
                width={100}
                src={Second}
                alt="Flexible tenure options for secured business loans"
                title="Choose your tenure with secured business loans"
                style={{ filter: "invert(100%)" }}
              />
              <p className="text-base font-normal leading-6">
                Tenure up to <br />
                15 Years
              </p>
            </div>
            <div className="flex flex-col items-center  md:border-b  md:border-black  pr-4 mb-4 z-10 sm:mb-0 w-full  p-5">
              <Image
                width={100}
                src={Third}
                alt="Third-party secured business loans"
                title="Explore third-party secured loans for business"
              />
              <p className="text-base font-normal leading-6">
                Maximum Loan <br /> Against Property
              </p>
            </div>
            <div className="flex flex-col items-center   md:border-r md:border-black  pr-4 mb-4 z-10 sm:mb-0 w-full  p-5">
              <Image
                width={100}
                src={Fourth}
                alt="Flexible secured commercial loan rates"
                title="Discover flexible secured commercial loan rates"
              />
              <p className="text-base font-normal leading-6">
                Attractive Rate <br /> of Interest
              </p>
            </div>
            <div className="flex flex-col items-center md:border-r md:border-black  pr-4 mb-4 z-10 sm:mb-0 w-full  p-5">
              <Image
                width={100}
                src={Fifth}
                alt="Minimal documentation for secured business loans"
                style={{ filter: "invert(100%)" }}
                title="Streamlined secured business loan process"
              />
              <p className="text-base font-normal leading-6">
                Minimum <br /> Documentation
              </p>
            </div>
            <div className="flex flex-col items-center    pr-4 mb-4 z-10 sm:mb-0 w-full  p-5">
              <Image
                width={100}
                src={Sixth}
                alt="Quick processing for secured business loans"
                title="Fast secured loan processing for businesses"
                style={{ filter: "invert(100%)" }}
              />
              <p className="text-base font-normal leading-6">
                Quick Loan <br />
                Processing
              </p>
            </div>
          </div>
        </div>
      </div>

      <div
        // data-aos="fade-up"
        // data-aos-duration="700"
        id="documents"
        className="bg-no-repeat bg-cover"
      >
        <div className="pt-8">
          <h2 className="uppercase text-3xl md:text-4xl font-bold text-center text-[rgb(0,0,0)] mb-2">
            Our Secured Business Loan Eligibility Criteria
          </h2>
          <p className="max-w-3xl mx-auto text-xl text-center px-8 mb-2">
            Get fast approval for our collateral-based business loan with just a
            few basic requirements.{" "}
          </p>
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
                  <p className="text-[#373535] text-lg font-bold leading-6">
                    Age
                  </p>
                  <br />
                </div>
                <div className="flex flex-col items-center w-full sm:w-[50%] md:w-[50%] lg:w-[50%]">
                  <p className="text-[#373535] text-lg font-medium leading-6 text-center">
                    Applicant must be between 23 and 65 years old.
                  </p>
                  <br />
                </div>
              </div>

              <div className="w-80% h-1 bg-gradient-to-r from-[#722e3e] to-[#f68c28]"></div>
              <br />
              <div className="flex justify-between items-center flex-wrap">
                <div className="flex flex-col items-center mb-2 sm:mb-0 w-full sm:w-[45%] md:w-[30%] lg:w-[30%]">
                  <p className="text-[#373535] text-lg font-bold leading-6">
                    Business Vintage
                  </p>
                  <br />
                </div>
                <div className="flex flex-col items-center w-full sm:w-[50%] md:w-[50%] lg:w-[50%]">
                  <p className="text-[#373535] text-lg font-medium leading-6 text-center">
                    The business must be older than 3 years.
                  </p>
                  <br />
                </div>
              </div>
              <div className="w-80% h-1 bg-gradient-to-r from-[#722e3e] to-[#f68c28]"></div>
              <br />
              <div className="flex justify-between items-center flex-wrap">
                <div className="flex flex-col items-center mb-2 sm:mb-0 w-full sm:w-[45%] md:w-[30%] lg:w-[30%]">
                  <p className="text-[#373535] text-lg font-bold leading-6">
                    CIBIL Score
                  </p>
                  <br />
                </div>
                <div className="flex flex-col items-center w-full sm:w-[50%] md:w-[50%] lg:w-[50%]">
                  <p className="text-[#373535] text-lg font-medium leading-6 text-center">
                    The CIBIL score must be greater than 675.
                  </p>
                  <br />
                </div>
              </div>
              <div className="w-80% h-1 bg-gradient-to-r from-[#722e3e] to-[#f68c28]"></div>
            </div>
          </div>
        </div>
      </div>

      <div className="px-0 relative bg-[#f68c28] overflow-hidden justify-center items-center  p-4 mt-0 w-screen flex flex-col md:flex-row xl:h-[530px] ">
        <div className="flex  flex-col pt-6 w-full px-5 md:px-0">
          <div className="">
            <h2 className="uppercase text-3xl md:text-4xl font-bold text-center text-black ">
              Collateral Loan Document Requirements
            </h2>
          </div>
          <div className="flex  flex-row flex-wrap justify-center  px-4 mx-auto mt-16 gap-16 lg:gap-8">
            <div className="text-black flex flex-col text-xl  items-center">
              <div className="bg-[#f30402]  rounded-full h-[120px] w-[120px] mb-1 flex justify-center items-center p-1  ">
                <Image
                  width={100}
                  height={100}
                  src={Applicant.src}
                  alt="Secured loans for business success"
                  title="Learn about secured loans for business"
                  className="scale-110"
                  // style={{ filter: "invert(100%)" }}
                />
              </div>
              <p className="lg:text-[18px] text-lg w-40 md:w-60 text-center leading-5 mt-3">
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
              <p className="lg:text-[18px] text-lg w-40 md:w-60 text-center leading-5 mt-3">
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
              <p className="lg:text-[18px] text-lg w-40 md:w-60 text-center leading-5 mt-3">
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
              <p className="lg:text-[18px] text-lg w-40 md:w-60 text-center leading-5 mt-3">
                Financial Documents
              </p>
            </div>
            <div className="text-black flex flex-col text-xl  items-center">
              <div className="bg-[#f30402]  rounded-full  h-[120px] w-[120px] mb-1 flex justify-center items-center p-1  ">
                <Image
                  width={70}
                  height={70}
                  src={Property.src}
                  alt="Secured business loans backed by property"
                  title="Business loans with property security"
                  // style={{ filter: "invert(100%)" }}
                />
              </div>
              <p className="lg:text-[18px] text-lg w-40 md:w-60 text-center leading-5 mt-3">
                Property Papers
              </p>
            </div>
          </div>
          {/* <br /> */}
          <div className="flex items-center justify-center mt-10">
            <p className="text-black lg:text-[16px] text-[14px] w-full md:w-3/4 lg:w-2/3 text-center  md:leading-5 leading-7 mt-3 ">
              *Ambit Finvest Private Limited (Ambit) may use the services of
              various agents on its behalf for the purpose of sales, marketing,
              collections etc. of Ambit&#39;s products and services.
            </p>
          </div>
        </div>
      </div>

      <div>
        <FAQsComponent
          faqs={securedLoanFAQ}
          heading={"Secured Business Loan FAQs"}
        />
      </div>

      <div
        // data-aos="fade-up"
        // data-aos-duration="700"
        // style={{
        //   backgroundImage: `url("${bg}")`,
        // }}
        className="btn-4 w-[90%] md:w-[80%] bg-[#853047]/90 z-10  h-60 sm:h-52 mx-auto rounded-3xl  px-10 md:px-20  relative top-24"
      >
        <div className="flex h-full justify-center  gap-3  sm:justify-between items-center ">
          <div>
            <p className="text-white  text-3xl">Get a </p>
            <p className="text-white font-medium text-2xl">
              <span className="font-bold text-3xl capitalize">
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
              <Link href="/apply/secured-business-loan">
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
