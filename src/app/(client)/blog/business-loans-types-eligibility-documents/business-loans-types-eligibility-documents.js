"use client";
import BackToTop from "@/src/components/BackToTop";
import NewsLetter from "@/src/components/newsLetter";
import { useRouter, useSearchParams } from "next/navigation";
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
import MobileDropdown from "@/src/components/mobileTableOfContents";
import image from "../../../../assets/images/busLoan.svg";

export default function BlogDetailPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const page = searchParams.get("page") ?? "1";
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
      title: "Business loan interest rates flat vs reducing ",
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
      title: "Collateral-Free Loans in India",
      link: "/blog/collateral-free-loans-india",
    },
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
      title: "Document Required for Unecured Business loan",
      link: "/unsecured-business-loan",
    },
  ];

  const crumbs = [
    { label: "Home", path: "/" },
    { label: "Blog", path: `/blog?page=${page}` },
    {
      label: "Business Loans in India",
      path: "",
    },
  ];
  const topics = [
    "Cash Flow Management",
    "Loan Options",
    "Building Business Credit",
    "Training Employees",
  ];
  const headings = [
    {
      id: "0",
      title:
        "Business Loans in India: Types, Eligibility, & Required  Documents",
    },
    { id: "1", title: "Key Takeaways" },
    { id: "2", title: "Important Documents Required for Business Loans" },
    { id: "3", title: "Major Business Loan Types Available in India" },
    { id: "4", title: "Secured Business Loan" },
    { id: "5", title: "Assets Needed for Secured Business Loan" },
    { id: "6", title: "Small Business Loans" },
    { id: "7", title: "SME Business Loan" },
    { id: "8", title: "MSME Business Loan" },
    { id: "9", title: "Micro Business Loan" },
    {
      id: "10",
      title: "Other Business Loan Types and Major Document Requirements",
    },
    { id: "11", title: "Tips for Preparing Business Loan Documents" },
    { id: "12", title: "Final Take" },
    { id: "13", title: "FAQ" },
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
    <div className="w-screen ">
      <BackToTop />
      <>
        <div
          id="parentDiv"
          className="max-w-screen my-10 mx-2 md:pt-[114px] pt-[110px]"
        >
          <MobileDropdown data={headings} activeId={activeId} />

          <div className="h-full flex flex-col lg:flex-row md:justify-center md:gap-10 items-start w-full">
            <TableOfContent data={headings} activeId={activeId} />

            <div className="md:ml-72 md:w-[596px] ml-2 mr-2 md:mx-0 ">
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
                    Business Loans in India: Types, Eligibility, & Required Documents
                  </h1>
                </section>
                <p className="md:ml-[0px] flex items-center gap-1 ml-10 mb-4 text-base font-medium text-gray-400">
                  <IoIosCalendar fill="gray" className="h-5 w-5" /> 29 November
                  2024
                </p>
                <img
                  src={image.src}
                  className="border rounded-md object-cover w-full h-96"
                />
                <SocialMediaIcons />
                <p className="mb-4">
                  Business loans are just like fuel for an engine in a business,
                  without which even the very best might crawl. A Business Loan
                  is primarily meant for budding entrepreneurs who wish to grow,
                  expand, or manage the operations of their business, a startup
                  or an established entity, or any other type of business- it
                  helps finance working capital, purchase equipment, or support
                  any other critical business need.{" "}
                </p>
                <p className="mb-4">
                  In this guide, we will explore the different{" "}
                  <a
                    className="text-[#853047] underline font-bold"
                    href="https://finvest.ambit.co/blog/types-of-business-loans-secured-vs-unsecured"
                  >
                    types of business loans
                  </a>{" "}
                  available in India, the required business loan documents, and
                  the eligibility criteria you need to consider while applying
                  for them.{" "}
                </p>

                <section
                  ref={(el) =>
                    (sectionRefs.current[sectionRefs.current.length] = el)
                  }
                  id="1"
                >
                  <div className="relative w-full p-4 pb-2  ">
                    <div className="absolute bottom-0 right-0 w-1/3 h-14 border-r-2 border-b-2 border-r-[#F30402] border-b-[#F30402]"></div>
                    <div className="absolute top-0 left-0 w-1/3 h-14 bg-transparent border-l-2 border-l-[#F30402] border-t-2 border-t-[#F30402]"></div>
                    <h2 className="text-2xl font-semibold mb-3">
                      Key Takeaways
                    </h2>
                    <ul className={style.listDisc}>
                      <li>
                        <strong>
                          Diverse Loan Options for Business Needs:{" "}
                        </strong>
                        Business loans in India cater to various needs,
                        including working capital, equipment purchases, and
                        business expansion. Options like secured, unsecured,
                        SME, MSME, and startup loans ensure that businesses of
                        all sizes can find suitable financing.{" "}
                      </li>
                      <li>
                        <strong>Documentation is Key: </strong>
                        Lenders assess eligibility using detailed documentation
                        such as identity proof, financial statements, and
                        business registration. Accurate and organized paperwork
                        improves the chances of swift approval.{" "}
                      </li>
                      <li>
                        <strong> Importance of Creditworthiness: </strong>A good
                        CIBIL score (typically 650-700) is crucial for most
                        loans. For those with lower scores, secured loans or
                        collateral-backed options may offer a viable
                        alternative.{" "}
                      </li>
                      <li>
                        <strong>
                          Government-backed initiatives for MSMEs:{" "}
                        </strong>
                        Backed by government schemes, special loans for MSMEs
                        provide favorable terms like lower interest rates and
                        flexible repayment schedules, supporting small
                        businesses in India&#39;s economic ecosystem.{" "}
                      </li>
                      <li>
                        <strong>
                          Customised Solutions for New Entrepreneurs:{" "}
                        </strong>
                        Startup and micro-business loans are designed to address
                        the unique challenges of new and small-scale
                        enterprises. These loans prioritize innovative business
                        plans and growth potential over a long operational
                        history.{" "}
                      </li>
                    </ul>
                  </div>
                </section>

                <section
                  id="2"
                  ref={(el) =>
                    (sectionRefs.current[sectionRefs.current.length] = el)
                  }
                  className="z-10"
                >
                  <div className="relative w-full p-4 pb-2  ">
                    <h2 className="text-2xl font-semibold mb-3">
                      Important Documents Required for Business Loans
                    </h2>
                    <p className="mb-4">
                      Different types of businesses require different types of
                      business loans. For this purpose, business loan documents
                      are essential. Lenders require your specific documents to
                      assess your eligibility and credibility. Before approving
                      the loan, lenders often analyze the viability and future
                      of the business.{" "}
                    </p>
                    <p className="mb-4">
                      Below is the list of the documents commonly required when
                      you are applying for a business loan:{" "}
                    </p>
                    <table className="table-auto w-full mb-4 border-collapse">
                      <thead>
                        <tr className="">
                          <th className="p-2 border">Document</th>
                          <th className="p-2 border">Requirements</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr className="">
                          <td className="p-4 border">Identity Proof</td>
                          <td className="p-4 border">
                            PAN Card, Aadhar Card, Passport, Voter ID
                          </td>
                        </tr>
                        <tr className="">
                          <td className="p-4 border">Business Proof</td>
                          <td className="p-4 border">
                            GST Registration, Business License, Trade License
                          </td>
                        </tr>

                        <tr className="">
                          <td className="p-4 border">CIBIL Score</td>
                          <td className="p-4 border">
                            Minimum 650 CIBIL Score for the majority of loans
                          </td>
                        </tr>

                        <tr className="">
                          <td className="p-4 border">Financial Statements</td>
                          <td className="p-4 border">
                            Balance Sheet & Profit & Loss Accounts statements of
                            the past 3 years
                          </td>
                        </tr>
                        <tr className="">
                          <td className="p-4 border">
                            Income Tax Return (ITR)
                          </td>
                          <td className="p-4 border">
                            ITR filed of the business as well as the owner of
                            the past 2-3 years
                          </td>
                        </tr>
                        <tr className="">
                          <td className="p-4 border">Bank Statements</td>
                          <td className="p-4 border">
                            Bank Statements of the business for the last 6-12
                            months (preferred)
                          </td>
                        </tr>

                        <tr className="">
                          <td className="p-4 border">Bank Statements</td>
                          <td className="p-4 border">
                            Bank Statements of the business for the last 6-12
                            months (preferred)
                          </td>
                        </tr>
                        <tr className="">
                          <td className="p-4 border">Collateral</td>
                          <td className="p-4 border">
                            Property or any other assets in case of secured
                            loans
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <p>
                    Check your business loan eligibility criteria, such as how
                    much funding you can receive, using the Ambit Finvest{" "}
                    <a
                      className="text-[#853047] underline font-bold"
                      href="https://finvest.ambit.co/"
                    >
                      Business Loan Eligibility Calculator.
                    </a>
                    
                  </p>
                </section>
                <br />

                <section
                  id="3"
                  ref={(el) =>
                    (sectionRefs.current[sectionRefs.current.length] = el)
                  }
                >
                  <h2 className="text-xl font-semibold mb-3">
                    Major Business Loan Types Available in India
                  </h2>
                  <p className="mb-4">
                    There are various types of business loans available
                    depending on the nature of the business and the funding it
                    needs. Below are some of the commonly used business loans in
                    India.{" "}
                  </p>
                </section>
                <br />
                <section
                  id="4"
                  ref={(el) =>
                    (sectionRefs.current[sectionRefs.current.length] = el)
                  }
                >
                  <h2 className="text-xl font-semibold mb-3">
                    Secured Business Loan
                  </h2>
                  <p className="mb-4">
                    A{" "}
                    <a
                      className="text-[#853047] underline font-bold"
                      href="https://finvest.ambit.co/secured-business-loan"
                    >
                      Secured Business Loan
                    </a>{" "}
                    is a loan that requires the borrower to provide collateral
                    (assets like property, machinery, etc.) to the lender. The
                    loan amount is usually higher, and the interest rate is
                    lower than unsecured loans due to the reduced risk for the
                    lender.
                  </p>
                  {/* <h2 className="text-lg font-semibold mb-3">
                    Eligibility Criteria & Documents Required for Secured
                    Business Loans
                  </h2> */}
                  <h3 className="text-md font-semibold mb-3">
                    Eligibility Criteria & Documents Required for Secured
                    Business Loans
                  </h3>

                  <ul className={style.listDisc}>
                    <li>
                      The borrower must have a minimum CIBIL score of 650-700.
                    </li>
                    <li>
                      The business must be operational for at least 2-3 years.
                    </li>
                    <li>The business should have a steady cash flow.</li>
                    <li>
                      The borrower must provide collateral (property, assets).
                    </li>
                  </ul>
                  
                  <h3 className="text-md font-semibold mb-3">
                    Documents Required:
                  </h3>

                  <ul className={style.listDisc}>
                    <li>
                      Proof of identity and address of the business owner.
                    </li>
                    <li>Proof of business ownership and registration.</li>
                    <li>Collateral documentation (e.g., property papers).</li>
                    <li>
                      Financial documents (balance sheets, profit and loss
                      statements).
                    </li>
                    <li>Bank statements and ITR for the past 2-3 years.</li>
                  </ul>
                </section>
                <br />
                <section
                  id="5"
                  ref={(el) =>
                    (sectionRefs.current[sectionRefs.current.length] = el)
                  }
                >
                  <h2 className="text-xl font-semibold mb-3">Assets Needed for Secured Business Loan</h2>
                  <p className="mb-4">
                    Secured business loans generally require assets that can be
                    used as collateral. These could include real estate
                    properties, machinery, inventory, or other business assets.
                  </p>
                  <h2 className="text-xl font-semibold mb-3">
                    Unsecured Business Loan
                  </h2>
                  <p className="mb-4">
                    An Unsecured Business Loan does not require any collateral.
                    The loan is granted based on the business&#39;s
                    creditworthiness and the borrower&#39;s financial health.
                    The terms, however, may be stricter, and interest rates may
                    be higher.{" "}
                  </p>
                  <h2 className="text-lg font-semibold mb-3">
                    Eligibility Criteria & Documents Required for Unsecured
                    Business Loans
                  </h2>
                  <h3 className="text-md font-semibold mb-3">
                    Eligibility Criteria:
                  </h3>
                  <ul className={style.listDisc}>
                    <li>A minimum CIBIL score of 700.</li>
                    <li>At least 2-3 years of business operations.</li>
                    <li>Consistent cash flow and profitability.</li>
                  </ul>
                  <h3 className="text-md font-semibold mb-3">
                    Documents Required:
                  </h3>
                  <ul className={style.listDisc}>
                    <li>Proof of identity and address.</li>
                    <li>Business registration proof.</li>
                    <li>Income tax returns for the last 2-3 years.</li>
                    <li>Bank statements and financial statements.</li>
                  </ul>

                </section>
                <br/>
                
                <section
                  id="6"
                  ref={(el) =>
                    (sectionRefs.current[sectionRefs.current.length] = el)
                  }
                >
                  <h2 className="text-xl font-semibold mb-3">
                    Small Business Loans
                  </h2>
                  <p className="mb-4">
                    Small business loans, especially for SMEs (Small and Medium
                    Enterprises) and MSMEs (Micro, Small, and Medium
                    Enterprises), play a vital role in supporting the Indian
                    economy by fostering growth and innovation. These loans can
                    help businesses manage daily operations, invest in
                    technology, or expand their reach.{" "}
                  </p>
                  <h3 className="text-lg font-semibold mb-3">
                    Eligibility & Documents Required
                  </h3>
                  <h3 className="text-md font-semibold mb-3">Eligibility:</h3>
                  <ul className={style.listDisc}>
                    <li>
                      The business must be an SME/MSME as defined by the
                      government{" "}
                    </li>
                    <li>A minimum CIBIL score of 650-700. </li>
                    <li>A business operating for at least 2-3 years.</li>
                  </ul>
                  <h3 className="text-md font-semibold mb-3">Documents:</h3>
                  <ul className={style.listDisc}>
                    <li>
                      Identity proof, and business registration documents.{" "}
                    </li>
                    <li>Financial statements for the last 2-3 years.</li>
                    <li>ITR and bank statements.</li>
                  </ul>

                  <p className="mb-4 font-semibold">
                    Also Read:{" "}
                    <a
                      className="text-[#853047] underline font-bold"
                      href="https://finvest.ambit.co/blog/how-to-improve-cibil-score-quickly-2024-tips"
                    >
                      How to Improve Your Credit Score in 5 Easy Steps{" "}
                    </a>{" "}
                  </p>
                </section>
                <br />
                <section
                  id="7"
                  ref={(el) =>
                    (sectionRefs.current[sectionRefs.current.length] = el)
                  }
                >
                  <h2 className="text-xl font-semibold mb-3">
                    SME Business Loan
                  </h2>
                  <p className="mb-4">
                    An{" "}
                    <a
                      className="text-[#853047] underline font-bold"
                      href="https://finvest.ambit.co/unsecured-business-loan"
                    >
                      SME Loan
                    </a>{" "}
                    is designed for small and medium-sized enterprises. These
                    loans provide the necessary capital for growth and
                    innovation in various sectors. The government has also
                    introduced various schemes to provide financial support to
                    SMEs, aiming to boost the economic development of the
                    country.{" "}
                  </p>

                  <h3 className="text-lg font-semibold mb-3">
                    Eligibility Criteria & Documents Required for SME Loans
                  </h3>
                  <h3 className="text-md font-semibold mb-3">
                    Eligibility Criteria:
                  </h3>
                  <ul className={style.listDisc}>
                    <li>The business must qualify as an SME. </li>
                    <li>CIBIL score of at least 650-700.</li>
                    <li>
                      Profitable business with at least 2-3 years of operations.
                    </li>
                  </ul>
                  <h3 className="text-md font-semibold mb-3">
                    Documents Required:
                  </h3>
                  <ul className={style.listDisc}>
                    <li>Identity proof, business registration.</li>
                    <li>
                      Financial statements, ITR, and bank statements for the
                      past 2-3 years.
                    </li>
                  </ul>
                </section>
                <br />
                <section
                  id="8"
                  ref={(el) =>
                    (sectionRefs.current[sectionRefs.current.length] = el)
                  }
                >
                  <h2 className="text-xl font-semibold mb-3">
                    MSME Business Loan
                  </h2>
                  <p className="mb-4">
                    The MSME Loan is a government-backed initiative that
                    provides financial support to small businesses in India.
                    These loans help businesses access working capital and
                    expand their operations, with lower interest rates and
                    easier repayment terms.{" "}
                  </p>

                  <h3 className="text-lg font-semibold mb-3">
                    Eligibility & Documents Required for MSME Loans
                  </h3>
                  <h3 className="text-md font-semibold mb-3">
                    Eligibility Criteria:
                  </h3>
                  <ul className={style.listDisc}>
                    <li>The business must fall under the MSME category.</li>
                    <li>A minimum CIBIL score of 685 or higher.</li>
                    <li>At least 3 years of operation.</li>
                  </ul>
                  <h3 className="text-md font-semibold mb-3">
                    Documents Required:
                  </h3>
                  <ul className={style.listDisc}>
                    <li>Business registration documents.</li>
                    <li>
                      Income proof, ITR, and bank statements for the last 2-3
                      years.
                    </li>
                    <li>
                      Financial reports and other business-related documents.
                    </li>
                  </ul>
                </section>
                <br />

                <section
                  id="9"
                  ref={(el) =>
                    (sectionRefs.current[sectionRefs.current.length] = el)
                  }
                >
                  <h2 className="text-2xl font-semibold mb-3">
                    Micro Business Loan
                  </h2>
                  <p className="mb-4">
                    Micro Business Loans cater to the smallest of businesses,
                    typically offering lower loan amounts. These loans are
                    critical for small entrepreneurs or individuals looking to
                    start a business with limited capital.{" "}
                  </p>
                  <h3 className="text-lg font-semibold mb-3">
                    Purpose & Benefits:
                  </h3>
                  <p className="mb-4">
                    Microloans offer financial relief for small-scale
                    entrepreneurs, allowing them to start or grow their
                    businesses. They are easier to qualify for and come with
                    lower interest rates and more flexible terms.
                  </p>
                  <h3 className="text-lg font-semibold mb-3">
                    Eligibility & Documents Required
                  </h3>

                  <h3 className="text-md font-semibold mb-3">
                    Eligibility Criteria:
                  </h3>
                  <ul className={style.listDisc}>
                    <li>
                      Business must be operational for a minimum of 1-2 years.
                    </li>
                    <li>CIBIL score of at least 650.</li>
                    <li>Basic business registration and proof of income.</li>
                  </ul>
                  <h3 className="text-md font-semibold mb-3">
                    Documents Required:
                  </h3>
                  <ul className={style.listDisc}>
                    <li>Identity proof, business registration.</li>
                    <li>Financial statements, ITR, and bank statements.</li>
                  </ul>
                </section>
                <section
                  id="10"
                  ref={(el) =>
                    (sectionRefs.current[sectionRefs.current.length] = el)
                  }
                >
                  <h2 className="text-2xl font-semibold mb-3">
                    Other Business Loan Types and Major Document Requirements
                  </h2>
                  <p className="mb-4">
                    Here&#39;s a Business Loan Document Checklist to help you
                    understand the documentation needed for various types of
                    loans:{" "}
                  </p>
                  <table className="table-auto w-full mb-4 border-collapse">
                    <thead>
                      <tr className="">
                        <th className="p-2 border">Loan Type</th>
                        <th className="p-2 border">Required Documents</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="">
                        <td className="p-4 border">Working Capital Loan</td>
                        <td className="p-4 border">
                          Bank statements, financials, ITR, business proof
                        </td>
                      </tr>
                      <tr className="">
                        <td className="p-4 border">Term Loan</td>
                        <td className="p-4 border">
                          Business registration, financial statements,
                          collateral
                        </td>
                      </tr>

                      <tr className="">
                        <td className="p-4 border">Startup Loan</td>
                        <td className="p-4 border">
                          Business plan, ITR, bank statements, proof of
                          ownership
                        </td>
                      </tr>

                      <tr className="">
                        <td className="p-4 border">Equipment Loan</td>
                        <td className="p-4 border">
                          Equipment details, financial statements, collateral
                        </td>
                      </tr>
                      <tr className="">
                        <td className="p-4 border">
                          <a
                            className="text-[#853047] underline font-bold"
                            href="https://finvest.ambit.co/blog/collateral-free-loans-india"
                          >
                            Collateral-Free Loan
                          </a>
                        </td>
                        <td className="p-4 border">
                          Strong financial statements, business registration
                          details, and equipment information to evaluate the
                          business&#39;s creditworthiness
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </section>

                <br />
                <section
                  id="11"
                  ref={(el) =>
                    (sectionRefs.current[sectionRefs.current.length] = el)
                  }
                >
                  <h2 className="text-2xl font-semibold mb-3">
                    Tips for Preparing Business Loan Documents
                  </h2>
                  <h3 className="text-lg font-semibold mb-3">
                    Loan Document Preparation:
                  </h3>
                  <ul className={style.listDisc}>
                    <li>
                      Ensure your financial documents (balance sheets, ITR) are
                      up-to-date and accurate.
                    </li>
                    <li>
                      Maintain a good CIBIL score by paying off any existing
                      loans.
                    </li>
                    <li>
                      Include a clear business plan to demonstrate your business
                      goals.
                    </li>
                    <li>
                      Organize your documents to ensure you can submit
                      everything at once, avoiding delays.
                    </li>
                  </ul>
                </section>
                <br />
                <section
                  id="12"
                  ref={(el) =>
                    (sectionRefs.current[sectionRefs.current.length] = el)
                  }
                >
                  <h2 className="text-2xl font-semibold mb-3">Final Take</h2>
                  <p className="mb-4">
                    To secure the right business loan, it&#39;s important to be
                    aware of the specific Business Loan Summary and document
                    requirements. Understanding the types of loans, eligibility
                    criteria, and documentation will help streamline the
                    application process and improve your chances of approval.
                    Knowing how to{" "}
                    <a href="https://finvest.ambit.co/blog/how-to-choose-the-right-business-loan-in-india">
                      choose the best business loan
                    </a>
                    in India can make this process even smoother.{" "}
                  </p>
                </section>
                <br />

                <section
                  id="13"
                  ref={(el) =>
                    (sectionRefs.current[sectionRefs.current.length] = el)
                  }
                >
                  <h2 className="text-2xl font-semibold mb-3">
                    Frequently Asked Questions (FAQs)
                  </h2>
                  <br />
                  <h3>
                    <strong>
                      Can I get a business loan if my company has been
                      operational for less than a year?
                    </strong>
                  </h3>
                  Most lenders require at least 1-3 years of business history to
                  qualify, especially for unsecured loans. However, some micro
                  or startup loans are designed for newer businesses, though
                  they may come with stricter terms or require a strong business
                  plan. <br />
                  <br />
                  <h3>
                    <strong>
                      How can a business plan impact my loan application?
                    </strong>
                  </h3>
                  A well-crafted business plan can enhance your credibility with
                  lenders, particularly for unsecured or startup loans. It
                  should clearly outline revenue forecasts, business goals, and
                  potential growth, demonstrating the viability and future cash
                  flow of your business. <br />
                  <br />
                  <h3>
                    <strong>
                      What options do I have if I don&#39;t meet the minimum
                      CIBIL score requirement?
                    </strong>
                  </h3>
                  If your CIBIL score is below the lender&#39;s minimum, consider
                  secured loans where collateral reduces risk or work on
                  improving your credit score by managing existing debts before
                  reapplying. <br />
                  <br />
                  <h3>
                    <strong>
                      Are there specific loans available for women-owned
                      businesses?
                    </strong>
                  </h3>
                  Yes, many banks and NBFCs offer loans with favorable terms for
                  women entrepreneurs, such as lower interest rates or flexible
                  repayment options. These schemes aim to support women in
                  business and are often backed by government initiatives.
                  <br />
                  <br />
                  <h3>
                    <strong>
                      What is the typical approval time for a business loan?
                    </strong>
                  </h3>
                  Approval times vary by loan type and lender; secured loans may
                  take longer due to collateral verification, while small
                  unsecured loans can be approved in as little as 2-3 days if
                  all documentation is in order. <br />
                  <br />
                </section>
              </div>
              <div className="ml-4 mb-10">
                <Topics topics={topics} />
              </div>
            </div>

            <div className="flex flex-col gap-6   mt-[162px] w-[300px] right-0">
              <table className="hidden md:inline-block table-auto border">
                <thead className="bg-[#853047] text-white">
                  <tr className="w-[360px]">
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
                      {/* Separator line */}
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

              <table className="hidden md:inline-block table-auto border ">
                <thead className="bg-[#853047] text-white">
                  <tr className="w-[360px]">
                    <th className="text-left text-lg p-2 border-b">
                      Secured Business Loan
                    </th>
                  </tr>
                </thead>
                <tbody className=" w-[360px]">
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
                      {/* Separator line */}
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

              <table className="hidden md:inline-block table-auto border">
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
                      {/* Separator line */}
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
          </div>
        </div>
      </>

      <NewsLetter />
    </div>
  );
}
