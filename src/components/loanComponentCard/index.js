"use client";
import Applicant from "@/src/assets/images/1.png";
import Financial from "@/src/assets/images/financial.png";
import Icon from "@/src/assets/images/ownership.png";
import Bank from "@/src/assets/images/statementss.png";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import First from "../../assets/images/loan.png";
import Fifth from "../../assets/images/minimum-documnetation.png";
import Sixth from "../../assets/images/quick-processing-.png";
import Fourth from "../../assets/images/rates.png";
import Second from "../../assets/images/tenure.png";
import Third from "../../assets/images/thirdd.png";
import LoanCalculatorComponent from "../loanCalulatorComponent";
import LoanSection from "../loanComponentCategory";
import FAQsComponent from "../FAQ";

const VyaparLoanComponentCard = () => {
  const [selected, setSelected] = useState("Overview");

  const bg2 = "/OfferingsBg.jpeg";
  const penWriting = "/penWriting.webp";
  const faqData = [
    {
      question: "What is an unsecured business loan?",
      answer: (
        <p>
          An unsecured business loan is a loan provided without the need for
          collateral. It is based primarily on the borrower’s creditworthiness
          and financial situation.
        </p>
      ),
    },
    {
      question: "How does a business loan without collateral work?",
      answer: (
        <p>
          In a loan without collateral, lenders evaluate your business
          financials, credit score, and repayment capacity. Since no assets are
          pledged, interest rates are usually higher to offset the lender&#39;s
          risk.
        </p>
      ),
    },
    {
      question:
        "What are the eligibility criteria for an unsecured business loan?",
      answer: (
        <p>
          Eligibility varies by lender, but generally, businesses need a good
          credit score, stable revenue, and operational history of 1-3 years or
          more than 3 years. Startups may find it harder to qualify without
          collateral.
        </p>
      ),
    },
    {
      question:
        "What documents are required to apply for an unsecured business loan?",
      answer: (
        <p>
          Common documents include financial statements, bank account details,
          income tax returns, business registration proof, and identity/address
          proof of the owner.
        </p>
      ),
    },
    {
      question:
        "Are there any prepayment charges for unsecured business loans?",
      answer: (
        <p>
          Many lenders charge a prepayment fee, typically between 2% to 5% of
          the loan amount that is outstanding. It&#39;s best to check with your
          lender.
        </p>
      ),
    },
    {
      question: "What are the benefits of taking an unsecured business loan?",
      answer: (
        <p>
          Benefits include no collateral requirement, quicker processing, and
          flexible use of funds. However, they often come with higher interest
          rates.
        </p>
      ),
    },
    {
      question: "What is the interest rate for an unsecured business loan?",
      answer: (
        <p>
          Interest rates vary from lender to lender, typically ranging from 14%
          to 24% annually, depending on your credit score and business
          performance.
        </p>
      ),
    },
    {
      question: "How can I calculate my EMI for an unsecured business loan?",
      answer: (
        <p>
          You can calculate your EMI using an EMI calculator available on most
          lender websites. Input the loan amount, interest rate, and tenure to
          get an idea of the estimate.
        </p>
      ),
    },
    {
      question:
        "Is the interest rate higher for collateral-free unsecured loans?",
      answer: (
        <p>
          Yes, since there is no collateral to reduce the risk, interest rates
          for unsecured loans are generally higher compared to secured loans.
        </p>
      ),
    },
    {
      question:
        "How does my CIBIL score affect my eligibility for a collateral-free loan?",
      answer: (
        <p>
          A higher CIBIL score (above 650) increases your chances of approval
          and helps you secure better interest rates. Lower CIBIL score may
          result in higher interest rates or rejection of your application.
        </p>
      ),
    },
    {
      question:
        "How quickly can I get an unsecured business loan approved in Ambit Finvest?",
      answer: (
        <p>
          It depends on the completeness of your documents, if everything is
          okay then you can get the approval within 7 working days.
        </p>
      ),
    },
    {
      question:
        "What is the maximum loan amount I can borrow without collateral from Ambit Finvest?",
      answer: (
        <p>
          The maximum loan amount for our unsecured business loan is ₹50 lakh.
        </p>
      ),
    },
    {
      question:
        "How long is the loan tenure for an unsecured business loan in Ambit Finvest?",
      answer: <p>Maximum loan tenure is 3 years.</p>,
    },
    {
      question:
        "What credit score is necessary to obtain an unsecured business loan from Ambit Finvest?",
      answer: (
        <p>
          If your credit score is above 675, you can easily and quickly apply
          for an unsecured business loan from us.
        </p>
      ),
    },
    {
      question:
        "What is the interest rate for unsecured business loans at Ambit Finvest?",
      answer: (
        <p>
          We offer competitive interest rates, it starts from 16% but the exact
          rates depend on the loan amount, loan tenure, and borrower&#39;s
          profile.
        </p>
      ),
    },
    {
      question:
        "What documents are required for a collateral-free loan from Ambit Finvest?",
      answer: (
        <p>
          Basic KYC information of applicant and the business entity, proof of
          ownership of the business, 6-12 months of bank statements, and
          financial documents.
        </p>
      ),
    },
    {
      question:
        "Is there FI (Field Investigation) in an unsecured collateral-free loan?",
      answer: (
        <p>
          Many lenders conduct a field investigation (FI) to verify business
          operations and address. This is especially common with unsecured loans
          to assess business stability.
        </p>
      ),
    },
    {
      question:
        "Do you have a calculator to help make decisions based on interest rates?",
      answer: (
        <p>
          You can check your loan eligibility using our loan eligibility
          calculator and estimate your payments with our Unsecured Business Loan
          EMI calculator.
        </p>
      ),
    },
    {
      question:
        "How can I apply for an unsecured business loan online or offline from Ambit Finvest?",
      answer: (
        <p>
          You can apply online by clicking on this link{" "}
          <a
            className="text-blue-500"
            href="https://finvest.ambit.co/apply/unsecured-business-loan"
          >
            https://finvest.ambit.co/apply/unsecured-business-loan
          </a>
          and filling out the application form. To apply offline, visit the
          nearest branch or call 9015790157, and our customer support team will
          contact you promptly.
        </p>
      ),
    },
    {
      question:
        "What is the application process for an unsecured business loan?",
      answer: (
        <p>
          First, you fill out an application form, submit your necessary
          documents (business and personal), undergo a credit check, and await
          approval. Some lenders also do a field investigation before disbursal.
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
          className="flex  flex-col items-center justify-center    px-5 pb-12"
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
            <h1 className="uppercase font-bold text-4xl mb-1 text-[#2d292d] text-center">
              UNSECURED BUSINESS LOAN
            </h1>
            <h2 className="uppercase text-2xl text-[#2d292d] mb-10 text-center">
              (UDYAM LOAN)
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
            <p className="text-[#434343] text-xl text-justify font-semimedium leading-8">
              We offer Udyam Loans—unsecured business loans designed to empower
              MSMEs that want to grow and increase profits. Udyam Loans provide
              quick funding without the need for collateral, making them ideal
              for expanding your business, adopting new technology, or
              developing skills. Tailored specifically for micro and small
              enterprises in India, our unsecured business loans feature minimal
              documentation, a simple approval process, and excellent customer
              service. Get the funding you need without mortgaging your property
              and drive sustainable business growth!
            </p>
          </div>
        </div>
        <LoanCalculatorComponent
          description={
            "Ambit Finvest offers flexible unsecured business loans. Just enter your details, and our loan calculator will estimate the amount you qualify for, helping you plan and compare business loans without collateral effortlessly."
          }
          eligibilityHeading={"Unsecured Business Loan Eligibility Calculator"}
          eligibilitySubHeading={
            "Find out if you qualify for our collateral free business loan"
          }
          category={`${
            selected === "Eligibility Calculator" ? "Eligibility" : "EMI"
          }`}
          businessLoanHeading="Unsecured Business Loan EMI Calculator"
          innerHeading="Calculate your EMI for an unsecured business loan and enjoy quick, collateral-free loans for your business."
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
        className="flex items-center justify-center py-6 text-black"
      >
        {/* <div className="w-full md:w-4/5 lg:w-3/4 xl:w-2/3 2xl:w-1/2 p-4 md:p-6 text-center">
          <h2 className="uppercase text-4xl md:text-5xl font-bold text-center text-[rgb(0,0,0)] mb-4">
            <span>features & </span>
            benefits
          </h2>
          <div className="flex  justify-between items-center flex-wrap -mb-3">
            <div className="flex flex-col items-center sm:border-r sm:border-[#4a4d4f5b] pr-2 mb-2 z-10 sm:mb-0  sm:w-[33.33%] p-4">
              <Image width={80} src={First} alt="LoaImage" />
              <p className="text-lg font-normal leading-7">
                Loans upto <br />₹ 50 Lakhs
              </p>
            </div>
            <div className="flex flex-col items-center sm:border-r sm:border-[#4a4d4f5b] pr-2 mb-2 z-10 sm:mb-0  sm:w-[33.33%] p-4">
              <Image
                width={80}
                src={Second}
                alt="tenureImage"
                style={{ filter: "invert(100%)" }}
              />
              <p className="text-lg font-normal leading-7">
                Tenure upto <br />
                36 months
              </p>
            </div>
            <div className="flex flex-col items-center  sm:w-[33.33%] p-4">
              <Image width={80} src={Third} alt="ColabImage" />
              <p className="text-lg font-normal leading-7">
                Collateral Free <br />
                Loan
              </p>
            </div>
          </div>
          <div className="hidden sm:block w-80% h-0.5 z-0 bg-[#4a4d4f5b]"></div>
          <div className="flex justify-between items-center flex-wrap">
            <div className="flex flex-col items-center sm:border-r sm:border-[#4a4d4f5b] pr-2 mb-2 sm:mb-0  sm:w-[33.33%]">
              <Image width={80} src={Fourth} alt="attractiveImage" />
              <p className="text-lg font-normal leading-7">
                Attractive <br />
                Interest Rate
              </p>
            </div>
            <div className="flex flex-col items-center sm:border-r sm:border-[#4a4d4f5b] pr-2 mb-2 sm:mb-0  sm:w-[33.33%]">
              <Image
                width={80}
                src={Fifth}
                alt="maxImage"
                style={{ filter: "invert(100%)" }}
              />
              <p className="text-lg font-normal leading-7">
                Minimum Documentation <br />
                Maximum Convenience
              </p>
            </div>
            <div className="flex flex-col items-center  sm:w-[33.33%]">
              <Image
                width={80}
                src={Sixth}
                alt="QuichImage"
                style={{ filter: "invert(100%)" }}
              />
              <p className="text-lg font-normal leading-7">
                Quick Loan <br />
                Processing
              </p>
            </div>
          </div>
        </div> */}
        <div className="w-full md:w-4/5 lg:w-3/4 xl:w-2/3 2xl:w-1/2 p-4 md:p-6 text-center">
          <h2 className="uppercase text-4xl md:text-4xl font-bold text-center text-[rgb(0,0,0)] mb-4">
            <span>FEATURES & </span>
            BENEFITS
          </h2>
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 md:gap-0 place-items-center">
            <div className="flex flex-col items-center md:border-r md:border-b md:border-black  pr-4 mb-4 z-10 sm:mb-0 w-full  p-5">
              <Image
                width={80}
                src={First}
                alt="Approved unsecured business loans without collateral in India."
                title="Collateral-Free Business Loans"
              />
              <p className="text-lg font-normal leading-7">
                Loans up to <br />
                ₹50 Lakhs
              </p>
            </div>
            <div className="flex flex-col items-center md:border-r md:border-b md:border-black  pr-4 mb-4 z-10 sm:mb-0 w-full  p-5">
              <Image
                width={80}
                src={Second}
                alt="Flexible tenure options for unsecured business loans."
                title="Flexible Loan Tenure"
                style={{ filter: "invert(100%)" }}
              />
              <p className="text-lg font-normal leading-7">
                Tenure up to <br />
                36 months
              </p>
            </div>
            <div className="flex flex-col items-center  md:border-b md:border-black  pr-4 mb-4 z-10 sm:mb-0 w-full  p-5">
              <Image
                width={80}
                src={Third}
                alt="Unsecured business loans for SMEs in India."
                title="SME Loans Without Collateral"
              />
              <p className="text-lg font-normal leading-7">
                Collateral Free <br />
                Loan
              </p>
            </div>
            <div className="flex flex-col items-center md:border-r  md:border-black  pr-4 mb-4 z-10 sm:mb-0 w-full  p-5">
              <Image
                width={80}
                src={Fourth}
                alt="Competitive interest rates on collateral-free business loans."
                title="Low-Interest Business Loans"
              />
              <p className="text-lg font-normal leading-7">
                Attractive Rate <br />
                of Interest
              </p>
            </div>
            <div className="flex flex-col items-center md:border-r  md:border-black  pr-4 mb-4 z-10 sm:mb-0 w-full  p-5">
              <Image
                width={80}
                src={Fifth}
                alt="Minimal documentation for business loans without collateral."
                title="Business Loans with Minimal Documentation"
                style={{ filter: "invert(100%)" }}
              />
              <p className="text-lg font-normal leading-7">
                Minimum Documentation <br />
                Maximum Convenience
              </p>
            </div>
            <div className="flex flex-col items-center    pr-4 mb-4 z-10 sm:mb-0 w-full  p-5">
              <Image
                width={80}
                src={Sixth}
                alt="QuichImage"
                style={{ filter: "invert(100%)" }}
              />
              <p className="text-lg font-normal leading-7">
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
          <h2 className="uppercase text-4xl md:text-4xl font-bold text-center text-[rgb(0,0,0)] mb-2">
            <span>Our Unsecured Business Loan Eligibility</span>
          </h2>
          <p className="max-w-3xl mx-auto text-xl text-center px-8 mb-2">
            Get fast approval for a collateral-free business loan with minimal
            paperwork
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
                    Annual Turnover
                  </p>
                  <br />
                </div>
                <div className="flex flex-col items-center w-full sm:w-[50%] md:w-[50%] lg:w-[50%]">
                  <p className="text-[#373535] text-lg font-medium leading-6 text-center">
                    Minimum turnover must be ₹50 Lakhs.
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
                    Business vintage must be over 3 years.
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

      {/* hjggcxvhvhvh hgvhvhggv */}
      <div className="px-0 relative bg-[#f68c28] overflow-hidden justify-center items-center  p-4 mt-0 w-screen flex flex-col md:flex-row lg:h-[530px]">
        <div className="flex  flex-col pt-6 w-full   px-5 md:px-0">
          <div className="">
            <h2 className="uppercase text-4xl md:text-4xl font-bold text-center text-black ">
              Collateral Free Loan Document Requirements
            </h2>
          </div>
          <div className="flex flex-row flex-wrap justify-center  px-4 mx-auto mt-16  gap-8">
            <div className="text-black flex flex-col text-xl  items-center">
              <div className="bg-[#f30402]  rounded-full h-[120px] w-[120px] mb-1 flex justify-center items-center p-1  ">
                <Image
                  width={100}
                  height={100}
                  src={Applicant.src}
                  alt="Unsecured business loan options"
                  title="Unsecured business loan options"
                  className="scale-110"
                  // style={{ filter: "invert(100%)" }}
                />
              </div>
              <p className="lg:text-[18px] text-lg w-40 md:w-60 text-center leading-5 mt-3">
                Basic KYC information of applicant and the business entity
              </p>
            </div>
            <div className="text-black flex flex-col text-xl  items-center">
              <div className="bg-[#f30402]  rounded-full h-[120px] w-[120px] mb-1 flex justify-center items-center p-1  ">
                <Image
                  width={90}
                  height={90}
                  src={Icon.src}
                  className="scale-110"
                  alt="No ownership proof required for unsecured business loans."
                  title="No Ownership Proof Needed for Loans"
                  // style={{ filter: "invert(100%)" }}
                />
              </div>
              <p className="lg:text-[18px] text-lg w-40 md:w-60 text-center leading-5 mt-3">
                Proof of ownership of the business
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
            {/* <div className="text-black flex flex-col text-xl  items-center">
              <div className="bg-[#f30402]  rounded-full  h-[120px] w-[120px] mb-1 flex justify-center items-center p-1  ">
                <Image
                  width={70}
                  height={70}
                  src={Property.src}
                  alt="rightIcon"
                  // style={{ filter: "invert(100%)" }}
                />
              </div>
              <p className="lg:text-[18px] text-lg w-40 md:w-60 text-center leading-5 mt-3">
                Property papers
              </p>
            </div> */}
          </div>
          {/* <br />
          <br /> */}
          <div className="flex items-center justify-center mt-10">
            <p className="text-black lg:text-[16px] text-[14px] w-full md:w-3/4 lg:w-2/3 text-center md:leading-5 leading-7 mt-3">
              *Ambit Finvest Private Limited (Ambit) may use the services of
              various agents on its behalf for the purpose of sales, marketing,
              collections etc. of Ambit&#39;s products and services.
            </p>
          </div>
        </div>
      </div>

      <div>
        <FAQsComponent
          faqs={faqData}
          heading={"Unsecured Business Loan FAQs"}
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
            <p className="text-white  text-4xl">Get a </p>
            <p className="text-white font-medium text-2xl">
              <span className="font-bold text-4xl capitalize">
                Unsecured Business Loan!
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
              <Link href="/apply/unsecured-business-loan">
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
