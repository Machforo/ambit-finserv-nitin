"use client";
import BackToTop from "@/src/components/BackToTop";
import NewsLetter from "@/src/components/newsLetter";
import { useRouter } from "next/navigation";
import style from "./index.module.css";
import React, { useEffect, useRef, useState } from "react";
import useGetQuery from "@/src/hooks/getQuery.hook";
import apiUrls from "@/src/apis/urls";
import { IoIosCalendar } from "react-icons/io";
import { AiOutlineRight } from "react-icons/ai";
import SocialMediaIcons from "@/src/components/socialmedia";
import Topics from "@/src/components/blogAllTopic";
import Link from "next/link";
import TableOfContent from "@/src/components/slideTableOfContents";
import Image from "next/image";
import MobileDropdown from "@/src/components/mobileTableOfContents";
import image from "../../../../assets/images/step-by-step-guide.jpg";

export default function BlogDetailPage() {
  const router = useRouter();
  const [blogs, setBlogs] = useState([]);
  const { getQuery } = useGetQuery();

  useEffect(() => {
    const fetchedBlogs = async () => {
      try {
        const result = await getQuery({
          url: apiUrls?.blogs?.getAllBlogs,
        });
        setBlogs(result.data);
        console.log(result.data, "blog data");
      } catch (error) {
        console.log(error);
      }
    };
    fetchedBlogs();
  }, []);

  const posts = [
    {
      title: "Union Budget 2025: Key Reforms and Opportunities for MSMEs",
      link: "/blog/union-budget-2025-msme-updates-reforms-benefits",
    },
    {
      title: "Used Car Loans: Meaning, Eligibility Criteria",
      link: "/blog/used-car-loans-meaning-eligibility-benefits",
    },
    {
      title: "Unsecured Business Loan - All You Need To Know",
      link: "/blog/unsecured-business-loan-everything-you-need-to-know",
    },
    {
      title: "Business Loan Eligibility and Required Documents",
      link: "/blog/business-loans-types-eligibility-documents",
    },
    {
      title: "Top 5 Reasons to Get a Business Loan in India",
      link: "/blog/top-5-reasons-to-get-business-loan-in-india",
    },
    {
      title: "Collateral-Free Loans in India: How to Apply",
      link: "/blog/collateral-free-loans-india",
    },
    {
      title: "Types Business loan in india",
      link: "/blog/types-of-business-loans-in-india",
    },
    {
      title: "Unsecured Finance: Types, Definition, and How It Works",
      link: "/blog/unsecured-finance-definition-types-benefits",
    },
    {
      title: "How to choose the right business loan in india",
      link: "/blog/how-to-choose-the-right-business-loan-in-india",
    },
    {
      title: "How to improve credit score quickly 2024 tips",
      link: "/blog/how-to-improve-cibil-score-quickly-2024-tips",
    },
    {
      title: "Business loan interest rates flat vs reducing",
      link: "/blog/business-loan-interest-rates-flat-vs-reducing-how-to-choose",
    },
  ];

  const posts2 = [
    {
      title: "Secured Business Loan in India",
      link: "/secured-business-loan",
    },
    {
      title: "Types of Secured Business Loan",
      link: "/blog/types-of-business-loans-secured-vs-unsecured",
    },
    {
      title: "How to apply for Secured Business loan",
      link: "/secured-business-loan",
    },
    {
      title: "Eligibility Criteria for Secured Business Loan",
      link: "/secured-business-loan",
    },
    {
      title: "Document Required for Secured Business loan",
      link: "/secured-business-loan",
    },
  ];

  const posts3 = [
    {
      title: "Unsecured Business Loan in India",
      link: "/unsecured-business-loan",
    },
    {
      title: "Types of Unsecured Business Loan",
      link: "/blog/types-of-business-loans-secured-vs-unsecured",
    },
    {
      title: "How to apply for Unsecured Business loan",
      link: "/unsecured-business-loan",
    },
    {
      title: "Eligibility Criteria for Unsecured Business Loan",
      link: "/unsecured-business-loan",
    },
    {
      title: "Document Required for Unsecured Business loan",
      link: "/unsecured-business-loan",
    },
  ];

  const crumbs = [
    { label: "Home", path: "/" },
    { label: "Blogs", path: "/blog" },
    {
      label: "First Business Loan in India",
      path: "",
    },
  ];

  const topics = [
    "Business Loan Application",
    "Loan Eligibility",
    "EMI Calculator",
    "Documentation",
    "Lender Selection",
    "Government Schemes",
  ];

  const headings = [
    {
      id: "0",
      title: "A Step-by-Step Guide to Securing Your First Business Loan",
    },
    { id: "1", title: "Key Takeaways" },
    { id: "2", title: "How to Get a Business Loan in India?" },
    { id: "3", title: "Step 1: Assess Your Business Loan Requirements" },
    { id: "4", title: "Step 2: Find the Right Lending Partner" },
    { id: "5", title: "Step 3: Check EMI on Business Loan EMI Calculators" },
    { id: "6", title: "Step 4: Keep Your Business Loan Documents Ready" },
    { id: "7", title: "Step 5: Apply for A Business Loan" },
    { id: "8", title: "Frequently Asked Questions" },
  ];

  const [activeId, setActiveId] = useState("0");
  const sectionRefs = useRef([]);

  useEffect(() => {
    const handleScroll = () => {
      sectionRefs.current.forEach((section) => {
        if (section) {
          const { top, bottom } = section.getBoundingClientRect();
          if (top >= 100 && top <= 250 && bottom <= window.innerHeight) {
            setActiveId(section.id);
          }
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="w-screen">
      <BackToTop />
      <>
        <div
          id="parentDiv"
          className="max-w-screen my-10 mx-2 md:pt-[114px] pt-[110px]"
        >
          <MobileDropdown data={headings} activeId={activeId} />

          <div className="h-full flex flex-col lg:flex-row md:justify-center md:gap-10 items-start w-full">
            <TableOfContent data={headings} activeId={activeId} />

            <div className="md:ml-72 md:w-[596px] ml-2 mr-2 md:mx-0">
              <div className="leading-relaxed text-justify">
                <div className="flex items-center space-x-2 text-sm text-gray-600 mb-4">
                  {crumbs.map((crumb, index) => (
                    <React.Fragment key={index}>
                      {index > 0 && <AiOutlineRight />}
                      <Link
                        href={crumb.path}
                        className="text-gray-900 cursor-pointer"
                      >
                        {crumb.label}
                      </Link>
                    </React.Fragment>
                  ))}
                </div>

                <section
                  ref={(el) =>
                    (sectionRefs.current[sectionRefs.current.length] = el)
                  }
                  id="0"
                  className="text-3xl font-bold mb-4"
                >
                  <h1>
                    A Step-by-Step Guide to Securing Your First Business Loan
                  </h1>
                </section>

                <p className="md:ml-[0px] flex items-center gap-1 ml-10 mb-4 text-base font-medium text-gray-400">
                  <IoIosCalendar fill="gray" className="h-5 w-5" /> 04 September
                  2025
                </p>

                <Image
                  src={image}
                  alt="Business Loan Guide Image"
                  className="border rounded-md object-cover w-full h-96 align-center justify-center align-middle"
                />

                <SocialMediaIcons />

                <p className="my-4">
                  Are you someone who is looking forward to securing your first
                  business loan? As per the MSME Pulse Report by{" "}
                  <a
                    href="https://www.sidbi.in/head/uploads/msmepluse_documents/MSME%20Report%208%20X%208_Feb%202024_Revised%2028th%20Feb.pdf"
                    className="text-[#853047] underline font-bold"
                  >
                    SIDBI
                  </a>
                  , August 2023 edition, almost 56% of all commercial loans
                  origination was done for first-time borrowers. The number goes
                  up further to 61% for micro-segment.
                </p>
                <p className="my-4">
                  The statistics is not merely a number but a message that
                  financial institutions are offering business loans to first
                  time business owners too now. By understanding the eligibility
                  criteria, EMI calculations and the lender differences, you can
                  secure your first business loan.
                </p>
                <p className="my-4">
                  We present to you a step-by-step guide which you can have
                  handy for convenience and revisit the steps when you feel
                  confused.
                </p>

                <section
                  id="1"
                  ref={(el) =>
                    (sectionRefs.current[sectionRefs.current.length] = el)
                  }
                  className="z-10"
                >
                  <div className="relative w-full p-4 pb-2">
                    <div className="absolute bottom-0 right-0 w-1/3 h-14 border-r-2 border-b-2 border-r-[#F30402] border-b-[#F30402]"></div>
                    <div className="absolute top-0 left-0 w-1/3 h-14 bg-transparent border-l-2 border-l-[#F30402] border-t-2 border-t-[#F30402]"></div>
                    <h2 className="text-2xl font-semibold mb-3">
                      Key Takeaways
                    </h2>
                    <ul className={style.listDisc}>
                      <li>
                        Determine how much money your business really needs by
                        checking setup costs, daily working expenses, and future
                        growth requirements before applying for a business loan.
                      </li>
                      <li>
                        Compare banks and RBI-registered NBFCs. Check interest
                        rates, fees, and loan terms to find the lender that
                        matches your business funding needs.
                      </li>
                      <li>
                        Use an online business loan EMI calculator. Enter the
                        loan amount, tenure, and interest rate to know your
                        monthly repayment and confirm if it fits your budget.
                      </li>
                      <li>
                        Keep ID proof, business licences, financial statements,
                        and bank records ready, as lenders need these documents
                        to check eligibility before approving your first
                        business loan.
                      </li>
                      <li>
                        If you are taking a business loan, you can also explore
                        government schemes such as Mudra Loan and Stand-Up
                        India, which support startups with easier funding.
                      </li>
                    </ul>
                  </div>
                </section>

                <section
                  id="2"
                  ref={(el) =>
                    (sectionRefs.current[sectionRefs.current.length] = el)
                  }
                >
                  <h2 className="text-xl font-semibold mb-3">
                    How to Get a Business Loan in India?
                  </h2>
                  <p className="mb-4">
                    In India, there are several ways to secure a business loan,
                    with options available from banks, NBFCs (Non-Banking
                    Financial Companies), fintech players and government-backed
                    schemes. Understanding the different types of business loans
                    in India is essential to choosing the one that best suits
                    your business goals.
                  </p>
                  <p className="mb-4">
                    If you are applying for your first new business loan,
                    here&apos;s a simple process to follow:
                  </p>
                  <ul className={style.listDecimal}>
                    <li>
                      Understand your financing needs and decide how much money
                      you need
                    </li>
                    <li>
                      Select a relevant lender such as a bank, NBFC, or
                      government loan scheme.
                    </li>
                    <li>
                      Choose the best loan type after comparing interest rates,
                      repayment terms, and features.
                    </li>
                    <li>
                      Check the documentation requirements and eligibility
                      criteria before applying.
                    </li>
                    <li>
                      Apply for the business loan online or at the lender&apos;s
                      branch for faster approval.
                    </li>
                  </ul>
                  <p className="mb-4">
                    Following these steps will help you apply for your first
                    business loan confidently and avoid common mistakes that
                    could delay approval.
                  </p>
                  <p className="mb-4">
                    Now, let&apos;s explore each step in detail to understand
                    the nitty-gritty of the process. so you can{" "}
                    <a
                      href="https://finvest.ambit.co/blog/how-to-choose-the-right-business-loan-in-india"
                      className="text-[#853047] underline font-bold"
                    >
                      choose the right business loan in India
                    </a>{" "}
                    with confidence. and avoid costly mistakes.
                  </p>
                </section>

                <section
                  id="3"
                  ref={(el) =>
                    (sectionRefs.current[sectionRefs.current.length] = el)
                  }
                >
                  <h2 className="text-xl font-semibold mb-3">
                    Step 1: Assess Your Business Loan Requirements
                  </h2>
                  <p className="mb-4">
                    Taking a business loan is a crucial step for business
                    growth. If it goes wrong, you might face challenges during
                    the repayment cycle, due to unforeseen complications.
                    Therefore, it is important to understand your{" "}
                    <a
                      href="https://finvest.ambit.co/blog/business-loans-types-eligibility-documents"
                      className="text-[#853047] underline font-bold"
                    >
                      business loan requirements.
                    </a>
                  </p>
                  <p className="mb-4">
                    Take into account the costs related to inventory, marketing,
                    invoicing, purchasing equipment, and daily operation costs.
                    Understand the{" "}
                    <a
                      href="https://finvest.ambit.co/blog/types-of-business-loans-secured-vs-unsecured"
                      className="text-[#853047] underline font-bold"
                    >
                      types of business loans
                    </a>{" "}
                    to make a better decision. Broadly, banks and NBFCs in India
                    offer secured business loans & unsecured business loans.
                  </p>
                  <p className="mb-4">
                    Then there are a few NBFCs that offer business loans for
                    specific purposes.
                  </p>
                  <p className="mb-4">
                    Beyond that, the duration of the loans also matter.
                    Short-term loans help in paying off salaries, closing
                    creditors&apos; debt and other commitments. However, a
                    long-term loan will help you build assets.
                  </p>
                  <p className="mb-4">
                    Choose a business loan based on your requirement to avoid
                    missing EMI payments. To sum up, you should ask the
                    following three questions:
                  </p>
                  <ul className={style.listDisc}>
                    <li>How much money do you need?</li>
                    <li>Why do you need this loan?</li>
                    <li>How will you repay the loan?</li>
                  </ul>
                  <p className="mb-4">
                    Once you have answers to these questions, you are ready to
                    secure your first business loan.
                  </p>
                </section>

                <section
                  id="4"
                  ref={(el) =>
                    (sectionRefs.current[sectionRefs.current.length] = el)
                  }
                >
                  <h2 className="text-xl font-semibold mb-3">
                    Step 2: Find the Right Lending Partner
                  </h2>
                  <p className="mb-4">
                    Now that you have answers to all critical questions, you
                    must look for the right financial institutions. Check
                    various lending sources like banks, NBFCs, and online
                    players.
                  </p>
                  <p className="mb-4">
                    Business loans are provided by various financial
                    institutions. Banks, NBFCs, Fintech players,
                    Government-backed schemes, all are providing a business loan
                    offering. Let&apos;s understand these options in short.
                  </p>

                  <h3 className="text-lg font-semibold mb-2 underline">
                    Banks
                  </h3>
                  <p className="mb-4">
                    These are traditional financial institutes which are chosen
                    and trusted in the financial markets by business owners and
                    retail bankers, alike. While the interest rates can be
                    lower, banks have a long approval process, and documentation
                    is stringent.
                  </p>

                  <h3 className="text-lg font-semibold mb-2 underline">
                    Non-Banking Financial Companies (NBFC)
                  </h3>
                  <p className="mb-4">
                    NBFCs have become an alternate banking channel where you
                    can&apos;t keep deposits, but you get the experience of a
                    bank. They offer a more flexible documentation and approval
                    process. NBFCs, like Ambit Finvest, also have more
                    flexibility with respect to eligibility criteria.
                  </p>

                  <p className="mb-4">
                    <strong>Read Also:</strong>{" "}
                    <a
                      href="https://finvest.ambit.co/blog/udyam-registration-simple-guide-msmes-india"
                      className="text-[#853047] underline font-bold"
                    >
                      How to do UDYAM registration? A simple guide for MSMEs in
                      India
                    </a>
                  </p>

                  <h3 className="text-lg font-semibold mb-2 underline">
                    Fintech Leaders
                  </h3>
                  <p className="mb-4">
                    The banks and NBFCs are tech-friendly, while fintech leaders
                    leverage technology to offer you business loan solutions. If
                    you are choosing fintech, ensure that you are well-aware
                    about the policies and the online risks involved.
                  </p>

                  <h3 className="text-lg font-semibold mb-2 underline">
                    Government-Backed Scheme
                  </h3>
                  <p className="mb-4">
                    Then, there are Government-backed schemes like{" "}
                    <a
                      href="https://www.mudra.org.in/"
                      className="text-[#853047] underline font-bold"
                    >
                      MUDRA loans
                    </a>
                    . These loans are great for starting out something big. It
                    offers a collateral-free loan up to ₹10 Lakhs.
                  </p>

                  <p className="mb-4">
                    Only go for business loans from regulated entities like the
                    RBI. Banks and RBI-registered NBFCs are a good start.
                  </p>
                  <p className="mb-4">
                    Check their policies and see if they align with your
                    business loan requirements. Choose the one that best matches
                    your expectations.
                  </p>
                </section>

                <section
                  id="5"
                  ref={(el) =>
                    (sectionRefs.current[sectionRefs.current.length] = el)
                  }
                >
                  <h2 className="text-xl font-semibold mb-3">
                    Step 3: Check EMI on Business Loan EMI Calculators
                  </h2>
                  <p className="mb-4">
                    Once you have chosen the lender, the eligibility criteria is
                    met, you should check your EMI liability with the help of a{" "}
                    <a
                      href="https://finvest.ambit.co/business-loan-emi-calculator"
                      className="text-[#853047] underline font-bold"
                    >
                      business loan EMI calculator
                    </a>
                    . Almost all lenders have this tool on their website to help
                    their prospects predict EMI liability.
                  </p>
                  <p className="mb-4">
                    Another way to use an EMI calculator is if you are looking
                    for a loan, but want to get a sense of the required
                    financial bandwidth to pay timely EMIs. In that case, this
                    will become your step 1.
                  </p>
                  <p className="mb-4">
                    It will help you take care of your overall financial health
                    and see if you can repay the loan without any hardships.
                    Taking an informed decision is always better when it comes
                    to business loan EMI repayments, as per the interest rates.
                  </p>
                </section>

                <section
                  id="6"
                  ref={(el) =>
                    (sectionRefs.current[sectionRefs.current.length] = el)
                  }
                >
                  <h2 className="text-xl font-semibold mb-3">
                    Step 4: Keep Your Business Loan Documents Ready
                  </h2>
                  <p className="mb-4">
                    You are now aware of your EMIs, required loan amount, and
                    most importantly, the lender you have chosen. Now, comes the
                    most critical important step of all, the documentation.
                  </p>
                  <p className="mb-4">
                    Speak with your customer relationship manager and take down
                    a list of documents required to be submitted. They will
                    guide you best as to what documents should be ready and
                    which one plays the major role in the business loan approval
                    process.
                  </p>
                  <p className="mb-4">
                    In most cases, you will need the following documents to get
                    your first business loan:
                  </p>

                  <div className="overflow-x-auto my-6">
                    <table className="min-w-full border border-gray-300">
                      <thead className="bg-gray-100">
                        <tr>
                          <th className="border border-gray-300 px-4 py-2 text-left font-semibold">
                            Proof Type
                          </th>
                          <th className="border border-gray-300 px-4 py-2 text-left font-semibold">
                            Required Documents
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td className="border border-gray-300 px-4 py-2">
                            Ownership proof
                          </td>
                          <td className="border border-gray-300 px-4 py-2">
                            Government licenses, GST/VAT certificate etc.
                          </td>
                        </tr>
                        <tr>
                          <td className="border border-gray-300 px-4 py-2">
                            KYC documents
                          </td>
                          <td className="border border-gray-300 px-4 py-2">
                            ID proof like business PAN, Aadhar etc.
                          </td>
                        </tr>
                        <tr>
                          <td className="border border-gray-300 px-4 py-2">
                            Financial Statements
                          </td>
                          <td className="border border-gray-300 px-4 py-2">
                            ITR filing, GST returns, bank statements etc.
                          </td>
                        </tr>
                        <tr>
                          <td className="border border-gray-300 px-4 py-2">
                            Collateral details
                          </td>
                          <td className="border border-gray-300 px-4 py-2">
                            Documents related to any personal or commercial
                            assets
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>

                  <p className="mb-4">
                    If you are a new business, you would need a solid business
                    plan, consisting of all the details about your business,
                    plans, revenue model and other important details.
                  </p>

                  <p className="mb-4">
                    <strong>Read Also:</strong>{" "}
                    <a
                      href="https://finvest.ambit.co/blog/top-5-reasons-to-get-business-loan-in-india"
                      className="text-[#853047] underline font-bold"
                    >
                      What are the top 5 reasons to get a business loan in
                      India?
                    </a>
                  </p>
                </section>

                <section
                  id="7"
                  ref={(el) =>
                    (sectionRefs.current[sectionRefs.current.length] = el)
                  }
                >
                  <h2 className="text-xl font-semibold mb-3">
                    Step 5: Apply for A Business Loan
                  </h2>
                  <p className="mb-4">
                    Now that you are equipped with all the right documents, you
                    should submit it and wait for the business loan to get
                    approved. Gone are the days when you had to travel to the
                    branch and submit your documents. You can do this on the go
                    now. Lenders provide online portals or share upload document
                    links where you can directly upload the documents securely,
                    without any worries.
                  </p>
                  <p className="mb-4">
                    Securing your first business loan can be daunting, but a
                    staggered approach can help you reduce your stress to a
                    certain extent. Make a business growth checklist, and tick
                    off each step until you have submitted all the business loan
                    documents for approval.
                  </p>
                  <p className="mb-4">
                    Here is a step-by-step process to apply for a secured
                    business loan:
                  </p>
                  <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-8 rounded-xl border border-blue-200 shadow-lg">
                    <div className="space-y-6">
                      <div className="flex items-center gap-3 mb-6">
                        <div className="bg-blue-600 p-2 rounded-lg">
                          <svg
                            className="w-6 h-6 text-white"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                            />
                          </svg>
                        </div>
                        <h4 className="text-xl font-bold text-gray-900">
                          Step-by-Step Application Process
                        </h4>
                      </div>

                      <div className="grid gap-4">
                        <div className="flex items-start gap-4 p-4 bg-white rounded-lg border border-gray-200 hover:shadow-md transition-shadow">
                          <div className="bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold flex-shrink-0">
                            1
                          </div>
                          <div className="flex-1">
                            <p className="text-gray-800">
                              Visit{" "}
                              <a
                                href="https://finvest.ambit.co"
                                className="text-blue-600 hover:text-blue-800 underline font-semibold transition-colors"
                                target="_blank"
                                rel="noopener noreferrer"
                              >
                                https://finvest.ambit.co
                              </a>
                            </p>
                          </div>
                        </div>

                        <div className="flex items-start gap-4 p-4 bg-white rounded-lg border border-gray-200 hover:shadow-md transition-shadow">
                          <div className="bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold flex-shrink-0">
                            2
                          </div>
                          <div className="flex-1">
                            <p className="text-gray-800">
                              Click on the{" "}
                              <span className="font-semibold text-blue-600">
                                &quot;Apply Now&quot;
                              </span>{" "}
                              button at the top
                            </p>
                          </div>
                        </div>

                        <div className="flex items-start gap-4 p-4 bg-white rounded-lg border border-gray-200 hover:shadow-md transition-shadow">
                          <div className="bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold flex-shrink-0">
                            3
                          </div>
                          <div className="flex-1">
                            <p className="text-gray-800">
                              Select the loan type you are looking for
                            </p>
                          </div>
                        </div>

                        <div className="flex items-start gap-4 p-4 bg-white rounded-lg border border-gray-200 hover:shadow-md transition-shadow">
                          <div className="bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold flex-shrink-0">
                            4
                          </div>
                          <div className="flex-1">
                            <p className="text-gray-800">
                              Fill in your details like annual turnover,
                              business type, documents you have, etc.
                            </p>
                          </div>
                        </div>

                        <div className="flex items-start gap-4 p-4 bg-white rounded-lg border border-gray-200 hover:shadow-md transition-shadow">
                          <div className="bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold flex-shrink-0">
                            5
                          </div>
                          <div className="flex-1">
                            <p className="text-gray-800">
                              Save our contact centre number,{" "}
                              <span className="font-semibold text-green-600 bg-green-50 px-2 py-1 rounded">
                                +1409331009
                              </span>{" "}
                              to connect with our experts
                            </p>
                          </div>
                        </div>

                        <div className="flex items-start gap-4 p-4 bg-white rounded-lg border border-gray-200 hover:shadow-md transition-shadow">
                          <div className="bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold flex-shrink-0">
                            6
                          </div>
                          <div className="flex-1">
                            <p className="text-gray-800">
                              Upon approval, the loan amount will be disbursed
                              into your preferred account
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-lg">
                        <div className="flex items-center gap-2">
                          <svg
                            className="w-5 h-5 text-green-600"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                            />
                          </svg>
                          <p className="text-green-800 font-medium">
                            <strong>Pro Tip:</strong> Keep all your business
                            documents ready before starting the application
                            process for faster approval.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </section>

                <section
                  id="8"
                  ref={(el) =>
                    (sectionRefs.current[sectionRefs.current.length] = el)
                  }
                >
                  <h2 className="text-xl font-semibold mb-4 mt-8">
                    Frequently Asked Questions
                  </h2>

                  <div className="space-y-6">
                    <div>
                      <h3 className="text-lg font-semibold mb-2">
                        How do I get a business loan for the first time?
                      </h3>
                      <p className="mb-2">
                        You can get a business loan by following the 5 simple
                        steps.
                      </p>
                      <ul className={style.listDisc}>
                        <li>Assess your financial needs.</li>
                        <li>
                          Choose a lender (banks, NBFCs, or government schemes).
                        </li>
                        <li>Compare loan types, interest rates, and terms.</li>
                        <li>
                          Gather required documents and check eligibility.
                        </li>
                        <li>Apply for the loan online.</li>
                      </ul>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold mb-2">
                        What is the easiest way to get a startup business loan?
                      </h3>
                      <p>
                        You can easily get a startup business loan from
                        Government-backed schemes like MUDRA loan. You can
                        easily avail{" "}
                        <a
                          href="https://finvest.ambit.co/unsecured-business-loan"
                          className="text-[#853047] underline font-bold"
                        >
                          collateral-free business loans
                        </a>
                        , up to ₹10 Lakh.
                      </p>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold mb-2">
                        What security do I need for a business loan?
                      </h3>
                      <p>
                        You can mortgage your personal or commercial assets to
                        get a{" "}
                        <a
                          href="https://finvest.ambit.co/secured-business-loan"
                          className="text-[#853047] underline font-bold"
                        >
                          secured business loan
                        </a>
                        . This loan also has relatively lower interest rates.
                      </p>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold mb-2">
                        Who is eligible for a business loan?
                      </h3>
                      <p>
                        The eligibility criteria for Ambit Finvest business loan
                        is as follows:
                      </p>
                      <ul className={style.listDisc}>
                        <li>Age: 23-65 years old</li>
                        <li>Credit score: Greater than 675</li>
                        <li>Business vintage: 3 years</li>
                      </ul>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold mb-2">
                        What is the minimum amount of a business loan?
                      </h3>
                      <p>
                        The minimum amount in case of{" "}
                        <a
                          href="https://finvest.ambit.co/unsecured-business-loan"
                          className="text-[#853047] underline font-bold"
                        >
                          unsecured business loan{" "}
                        </a>
                        can range from ₹5 Lakhs to ₹50 lakhs. While, secured
                        loans can go up to ₹3 Crore.
                      </p>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold mb-2">
                        What is PM&apos;s ₹10 lakh business loan?
                      </h3>
                      <p>
                        The Government has launched the PM MUDRA Loan Yojana
                        which caters to MSMEs and provides a collateral-free
                        loan of up to ₹10 lakh.
                      </p>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold mb-2">
                        What is the minimum turnover for a business loan?
                      </h3>
                      <p>
                        The minimum turnover for securing a business loan is ₹10
                        Lakh.
                      </p>
                    </div>
                  </div>
                </section>
              </div>

              <div className="ml-4 mb-10">
                <Topics topics={topics} />
              </div>
            </div>

            {/* Desktop Sidebar */}
            <div className="hidden lg:flex flex-col gap-6 mt-[162px] w-[300px] right-0">
              <table className="table-auto border w-full">
                <thead className="bg-[#853047] text-white">
                  <tr>
                    <th className="text-left text-lg p-2 border-b">
                      Recent Posts
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {posts?.map((post, index) => (
                    <React.Fragment key={index}>
                      <tr className="hover:bg-gray-300">
                        <td className="p-2">
                          <div
                            onClick={() => router.push(post.link)}
                            className="cursor-pointer text-sm"
                          >
                            {post.title}
                          </div>
                        </td>
                      </tr>
                      {index < posts.length - 1 && (
                        <tr>
                          <td>
                            <div className="h-px bg-gray-300"></div>
                          </td>
                        </tr>
                      )}
                    </React.Fragment>
                  ))}
                </tbody>
              </table>

              <table className="table-auto border w-full">
                <thead className="bg-[#853047] text-white">
                  <tr>
                    <th className="text-left text-lg p-2 border-b">
                      Secured Business Loan
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {posts2?.map((post, index) => (
                    <React.Fragment key={index}>
                      <tr className="hover:bg-gray-300">
                        <td className="p-2">
                          <div
                            onClick={() => router.push(post.link)}
                            className="cursor-pointer text-sm"
                          >
                            {post.title}
                          </div>
                        </td>
                      </tr>
                      {index < posts2.length - 1 && (
                        <tr>
                          <td>
                            <div className="h-px bg-gray-300"></div>
                          </td>
                        </tr>
                      )}
                    </React.Fragment>
                  ))}
                </tbody>
              </table>

              <table className="table-auto border w-full">
                <thead className="bg-[#853047] text-white">
                  <tr>
                    <th className="text-left text-lg p-2 border-b">
                      Unsecured Business Loan
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {posts3?.map((post, index) => (
                    <React.Fragment key={index}>
                      <tr className="hover:bg-gray-300">
                        <td className="p-2">
                          <div
                            onClick={() => router.push(post.link)}
                            className="cursor-pointer text-sm"
                          >
                            {post.title}
                          </div>
                        </td>
                      </tr>
                      {index < posts3.length - 1 && (
                        <tr>
                          <td>
                            <div className="h-px bg-gray-300"></div>
                          </td>
                        </tr>
                      )}
                    </React.Fragment>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Mobile Recent Posts Section */}
          <div className="lg:hidden mt-8 w-full">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Recent Posts */}
              <div className="w-full">
                <table className="table-auto border w-full">
                  <thead className="bg-[#853047] text-white">
                    <tr>
                      <th className="text-left text-lg p-2 border-b">
                        Recent Posts
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {posts?.map((post, index) => (
                      <React.Fragment key={index}>
                        <tr className="hover:bg-gray-300">
                          <td className="p-2">
                            <div
                              onClick={() => router.push(post.link)}
                              className="cursor-pointer text-sm"
                            >
                              {post.title}
                            </div>
                          </td>
                        </tr>
                        {index < posts.length - 1 && (
                          <tr>
                            <td>
                              <div className="h-px bg-gray-300"></div>
                            </td>
                          </tr>
                        )}
                      </React.Fragment>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Secured Business Loan */}
              <div className="w-full">
                <table className="table-auto border w-full">
                  <thead className="bg-[#853047] text-white">
                    <tr>
                      <th className="text-left text-lg p-2 border-b">
                        Secured Business Loan
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {posts2?.map((post, index) => (
                      <React.Fragment key={index}>
                        <tr className="hover:bg-gray-300">
                          <td className="p-2">
                            <div
                              onClick={() => router.push(post.link)}
                              className="cursor-pointer text-sm"
                            >
                              {post.title}
                            </div>
                          </td>
                        </tr>
                        {index < posts2.length - 1 && (
                          <tr>
                            <td>
                              <div className="h-px bg-gray-300"></div>
                            </td>
                          </tr>
                        )}
                      </React.Fragment>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Unsecured Business Loan */}
              <div className="w-full">
                <table className="table-auto border w-full">
                  <thead className="bg-[#853047] text-white">
                    <tr>
                      <th className="text-left text-lg p-2 border-b">
                        Unsecured Business Loan
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {posts3?.map((post, index) => (
                      <React.Fragment key={index}>
                        <tr className="hover:bg-gray-300">
                          <td className="p-2">
                            <div
                              onClick={() => router.push(post.link)}
                              className="cursor-pointer text-sm"
                            >
                              {post.title}
                            </div>
                          </td>
                        </tr>
                        {index < posts3.length - 1 && (
                          <tr>
                            <td>
                              <div className="h-px bg-gray-300"></div>
                            </td>
                          </tr>
                        )}
                      </React.Fragment>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </>

      <NewsLetter />
    </div>
  );
}
