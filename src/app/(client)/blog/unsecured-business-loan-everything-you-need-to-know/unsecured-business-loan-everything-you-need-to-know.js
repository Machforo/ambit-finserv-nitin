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
import image from "../../../../assets/images/unsec.jpg";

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
      title: "Unsecured Business Loan - All You Need To Know",
      link: "/blog/unsecured-business-loan-everything-you-need-to-know",
    },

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

  // const image =
  //   "https://ambittestbucket.s3.eu-north-1.amazonaws.com/images/1722533372560.jpeg";

  const crumbs = [
    { label: "Home", path: "/" },
    { label: "Blog", path: `/blog?page=${page}` },
    {
      label: "Unsecured Business Loan India",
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
      title: "Unsecured Business Loans in India - A Complete Guide for MSMEs",
    },
    { id: "1", title: "What Are Unsecured Business Loans?" },
    { id: "3", title: "Key Features of Unsecured Business Loans" },
    {
      id: "4",
      title: "Advantages and Disadvantages of Unsecured Business Loans",
    },
    { id: "5", title: "How Do Unsecured Business Loans Work?" },
    { id: "6", title: "Types of Unsecured Business Loans" },
    { id: "7", title: "Eligibility Criteria for Unsecured Business Loans" },
    { id: "8", title: "How to Apply for an Unsecured Business Loan" },

    {
      id: "9",
      title: "Factors Influencing Unsecured Business Loan Interest Rates",
    },

    { id: "10", title: "Conclusion" },

    { id: "11", title: "FAQs About Unsecured Business Loans" },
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
                      {/* Show the arrow icon only after the first crumb */}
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
                  Unsecured Business Loans in India - A Complete Guide for MSMEs
                  </h1>
                </section>
                <p className="md:ml-[0px] flex items-center gap-1 ml-10 mb-4 text-base font-medium text-gray-400">
                  <IoIosCalendar fill="gray" className="h-5 w-5" /> 06 September
                  2024
                </p>
                <img
                  src={image.src}
                  className="border rounded-md object-cover w-full h-96"
                />
                <SocialMediaIcons />
                <p className="mb-4">
                  Unsecured business loans have gained significant traction in
                  India, particularly among startups and MSMEs, due to their
                  no-collateral requirement and quick disbursal process. With
                  the rise of fintech lenders and NBFCs, these loans are
                  becoming a go-to solution for businesses needing flexible and
                  fast funding to drive growth without risking their assets.{" "}
                </p>
                <p className="mb-4">
                  In this blog, we&#39;ll delve into the fundamentals of
                  unsecured business loans, their advantages, disadvantages, and
                  types. You&#39;ll also discover the eligibility criteria,
                  application process, and factors influencing loan terms.
                  Whether you&#39;re a startup or an established MSME, this
                  guide will help you navigate the world of unsecured loans and
                  make informed decisions to fuel your business&#39;s growth.{" "}
                </p>

                <div className="relative w-full p-4 pb-2  ">
                  <div className="absolute bottom-0 right-0 w-1/3 h-14 border-r-2 border-b-2 border-r-[#F30402] border-b-[#F30402]"></div>
                  <div className="absolute top-0 left-0 w-1/3 h-14 bg-transparent border-l-2 border-l-[#F30402] border-t-2 border-t-[#F30402]"></div>
                  <h2 className="text-2xl font-semibold mb-3">Key Takeaways</h2>
                  <ul className={style.listDisc}>
                    <li>
                      <strong>No Collateral Needed: </strong>
                      Unsecured business loans provide funding without risking
                      assets, ideal for startups and MSMEs.
                    </li>
                    <li>
                      <strong>Fast and Flexible: </strong>
                      Quick approval processes and versatile fund usage for
                      various business needs.
                    </li>
                    <li>
                      <strong>Higher Costs: </strong>
                      Expect higher interest rates and shorter repayment terms
                      compared to secured loans.{" "}
                    </li>
                    <li>
                      <strong> Types of Unsecured Loans: </strong>
                      Options include term loans, business lines of credit,
                      invoice financing, and merchant cash advances.{" "}
                    </li>
                    <li>
                      <strong>Eligibility: </strong>
                      Credit score, cash flow, and annual revenue are crucial
                      factors for approval.{" "}
                    </li>
                  </ul>
                </div>

                <section
                  id="1"
                  ref={(el) =>
                    (sectionRefs.current[sectionRefs.current.length] = el)
                  }
                  className="z-10 mt-4"
                >
                  <h2 className="text-2xl font-semibold mb-3">
                    What Are Unsecured Business Loans?{" "}
                  </h2>
                  <p className="mb-4">
                    Unsecured business loans are financing options that allow
                    businesses to borrow funds without the need to pledge
                    collateral.
                  </p>
                  <p className="mb-4">
                    These loans are ideal for startups and small businesses with
                    limited assets, as lenders evaluate the borrower&#39;s
                    creditworthiness and financial history instead of relying on
                    tangible guarantees.{" "}
                    <a
                      className="text-[#853047] underline font-bold"
                      href="https://finvest.ambit.co/unsecured-business-loan"
                    >
                      Unsecured business loans
                    </a>{" "}
                    provide fast access to capital, enabling businesses to
                    address immediate financial needs and operational expenses.{" "}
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
                    Key Features of Unsecured Business Loans
                  </h2>
                  <ul className={style.listDecimal}>
                    <li>
                      <strong>No Collateral Required: </strong>
                      Businesses can secure funds without risking valuable
                      assets.
                    </li>
                    <li>
                      <strong>Fast Approval and Disbursal: </strong>
                      With minimal documentation, these loans are often approved
                      and disbursed quickly.
                    </li>
                    <li>
                      <strong>Flexible Use: </strong>
                      Funds can be utilized for diverse business purposes,
                      including inventory, marketing, or operational costs.
                    </li>
                    <li>
                      <strong>Accessibility for Startups: </strong>
                      Startups and MSMEs can access funding without extensive
                      financial history.
                    </li>
                  </ul>
                </section>
                <br />
                <section
                  id="4"
                  ref={(el) =>
                    (sectionRefs.current[sectionRefs.current.length] = el)
                  }
                >
                  <h2 className="text-xl font-semibold mb-3">
                    Advantages and Disadvantages of Unsecured Business Loans
                  </h2>
                  <table className="table-auto w-full mb-4 border-collapse">
                    <thead>
                      <tr className="">
                        <th className="p-2 border">Advantages</th>
                        <th className="p-2 border">Disadvantages</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="">
                        <td className="p-4 border">
                          No Asset Risk: Ideal for businesses with limited or no
                          significant assets.
                        </td>
                        <td className="p-4 border">
                          Higher Interest Rates: Due to the increased risk for
                          lenders, interest rates are typically higher.
                        </td>
                      </tr>
                      <tr className="">
                        <td className="p-4 border">
                          Quick Processing: Loan approval and fund disbursal are
                          faster than secured loans.
                        </td>
                        <td className="p-4 border">
                          Lower Borrowing Limits: Unsecured loans often have
                          lower maximum limits compared to secured loans.
                        </td>
                      </tr>

                      <tr className="">
                        <td className="p-4 border">
                          Flexible Terms: Borrowers can use the funds as needed
                          for business growth.
                        </td>
                        <td className="p-4 border">
                          Shorter Repayment Terms: These loans may require
                          faster repayment, impacting cash flow.
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </section>
                <br />
                <section
                  id="5"
                  ref={(el) =>
                    (sectionRefs.current[sectionRefs.current.length] = el)
                  }
                >
                  <h2 className="text-xl font-semibold mb-3">
                    How Do Unsecured Business Loans Work?
                  </h2>
                  <p className="mb-4">
                    The process for obtaining an unsecured business loan
                    involves:
                  </p>

                  <ol className={style.listDecimal}>
                    <li>
                      <strong>Application Submission: </strong>
                      Provide necessary documentation like financial statements
                      and proof of revenue.
                    </li>
                    <li>
                      <strong>Creditworthiness Evaluation: </strong>
                      Lenders assess your credit score, annual revenue, and cash
                      flow.
                    </li>
                    <li>
                      <strong>Loan Offer and Terms: </strong>
                      If approved, the lender proposes loan terms, including the
                      amount, interest rate, and repayment period.
                    </li>
                    <li>
                      <strong>Fund Disbursement: </strong>
                      Once the agreement is signed, funds are disbursed
                      promptly.
                    </li>
                  </ol>
                  <p className="mb-4">
                    Businesses with strong cash flow, a good credit score, and
                    consistent revenue are more likely to secure better terms.
                  </p>

                  <h4>
                    <strong>Read More: </strong>{" "}
                    <a
                      className="text-[#853047] underline font-bold"
                      href="https://finvest.ambit.co/blog/how-to-improve-cibil-score-quickly-2024-tips"
                    >
                      How to Improve Your Credit Score in 5 Easy Steps
                    </a>
                  </h4>
                </section>
                <br />
                <section
                  id="6"
                  ref={(el) =>
                    (sectionRefs.current[sectionRefs.current.length] = el)
                  }
                >
                  <h2 className="text-xl font-semibold mb-3">
                    Types of Unsecured Business Loans
                  </h2>
                  <h3 className="text-lg font-semibold mb-3">
                    1. Business Line of Credit:
                  </h3>
                  <p className="mb-4">
                    This revolving credit option allows businesses to draw funds
                    up to a specific limit and repay as needed.
                  </p>
                  <ol className={style.listDecimal}>
                    <li>
                      <strong>Pros: </strong>
                      Flexible borrowing and repayment.
                    </li>
                    <li>
                      <strong>Cons: </strong> Higher interest rates and fees.
                    </li>
                  </ol>
                  <h3 className="text-lg font-semibold mb-3">2. Term Loans:</h3>
                  <p>
                    A lump-sum loan with fixed repayment terms and interest
                    rates.
                  </p>
                  <ol className={style.listDecimal}>
                    <li>
                      <strong>Pros: </strong>
                      Predictable payments and fixed rates.
                    </li>
                    <li>
                      <strong>Cons: </strong> Shorter repayment terms compared
                      to secured loans.
                    </li>
                  </ol>

                  <h3 className="text-lg font-semibold mb-3">
                    3. Invoice Financing:
                  </h3>
                  <p>
                    Businesses can borrow against unpaid invoices, ideal for
                    managing outstanding receivables
                  </p>
                  <ol className={style.listDecimal}>
                    <li>
                      <strong>Pros: </strong>
                      Helps with cash flow management.
                    </li>
                    <li>
                      <strong>Cons: </strong> Higher fees may apply.
                    </li>
                  </ol>

                  <h3 className="text-lg font-semibold mb-3">
                    4. Merchant Cash Advances (MCA):
                  </h3>
                  <p>
                    Funds are disbursed based on future sales and repaid through
                    daily revenue deductions.
                  </p>
                  <ol className={style.listDecimal}>
                    <li>
                      <strong>Pros: </strong>
                      Fast access to capital.
                    </li>
                    <li>
                      <strong>Cons: </strong> High interest rates and fees.
                    </li>
                  </ol>
                </section>
                <br />

                <section
                  id="7"
                  ref={(el) =>
                    (sectionRefs.current[sectionRefs.current.length] = el)
                  }
                >
                  <h2 className="text-xl font-semibold mb-3">
                    Eligibility Criteria for Unsecured Business Loans
                  </h2>
                  <p className="mb-4">
                    Eligibility requirements vary among lenders, but common
                    factors include:
                  </p>
                  <ol className={style.listDecimal}>
                    <li>
                      <strong>Credit Score: </strong>A score between 600-750 is
                      typically required.
                    </li>
                    <li>
                      <strong>Business Age: </strong>
                      Most lenders prefer businesses operating for at least one
                      year, but startups may qualify with revenue-based lending.
                    </li>
                    <li>
                      <strong>Annual Revenue: </strong>
                      Strong revenue demonstrates repayment capability.
                    </li>
                    <li>
                      <strong>Cash Flow: </strong>
                      Healthy cash flow enhances approval chances.
                    </li>
                    <li>
                      <strong>Submit the Application: </strong>
                      Fill out the application and provide the necessary
                      documentation.
                    </li>
                  </ol>
                  <p>
                    For businesses with lower credit scores, it&#39;s wise to
                    explore lenders who prioritize cash flow over credit
                    history. Additionally, you can simplify the process by using
                    <a
                      className="text-[#853047] underline font-bold"
                      href="https://finvest.ambit.co/"
                    >
                      {" "}
                      business loan eligibility calculator
                    </a>{" "}
                    to quickly determine how much funding you qualify for and
                    make informed decisions.{" "}
                  </p>
                </section>
                <br />
                <section
                  id="8"
                  ref={(el) =>
                    (sectionRefs.current[sectionRefs.current.length] = el)
                  }
                >
                  <h2 className="text-xl font-semibold mb-3">
                    How to Apply for an Unsecured Business Loan
                  </h2>
                  <p className="mb-4">
                    Follow these steps to streamline the application process:
                  </p>
                  <ol className={style.listDecimal}>
                    <li>
                      <strong>Research Lenders: </strong>Compare lenders
                      offering unsecured loans and their terms.
                    </li>
                    <li>
                      <strong>Prepare Documentation: </strong>
                      Gather financial statements, bank records, and tax
                      returns.
                    </li>
                    <li>
                      <strong>Check Your Credit Report: </strong>
                      Ensure there are no errors that could impact approval.
                    </li>
                    <li>
                      <strong>Draft a Business Plan: </strong>
                      Outline how the funds will be used and how the loan will
                      benefit your business.
                    </li>
                    <li>
                      <strong>Submit the Application: </strong>
                      Fill out the application and provide the necessary
                      documentation.
                    </li>
                  </ol>
                  <p>
                    <a
                      className="text-[#853047] underline font-bold"
                      href="https://finvest.ambit.co/apply/unsecured-business-loan"
                    >
                      {" "}
                      Applying for an unsecured business
                    </a>{" "}
                    loan is now quick and easy with NBFCs offering online
                    applications, minimal paperwork, and fast approvals.
                  </p>
                </section>
                <br />
                <section
                  id="9"
                  ref={(el) =>
                    (sectionRefs.current[sectionRefs.current.length] = el)
                  }
                >
                  <h2 className="text-xl font-semibold mb-3">Conclusion</h2>
                  <p>
                    Unsecured business loans are a versatile financial solution
                    for businesses seeking fast, collateral-free funding. By
                    understanding their features, types, and eligibility
                    criteria, businesses can make informed decisions and choose
                    the right loan to fuel growth while managing financial risks
                    effectively.
                  </p>
                </section>
                <br />
                <section
                  id="9"
                  ref={(el) =>
                    (sectionRefs.current[sectionRefs.current.length] = el)
                  }
                >
                  <h2 className="text-xl font-semibold mb-3">
                    FAQs About Unsecured Business Loans
                  </h2>
                  <ol className={style.listDecimal}>
                    <li>
                      <strong>What is an unsecured business loan?</strong> An
                      unsecured business loan is a type of funding that does not
                      require collateral, relying instead on the borrower&#39;s
                      creditworthiness.
                    </li>
                    <li>
                      <strong>
                        What is the age limit for an unsecured business loan?
                      </strong>
                      There is no fixed age limit, but businesses typically need
                      to operate for at least one year to qualify.
                    </li>
                    <li>
                      <strong>What is the risk of an unsecured loan? </strong>
                      The primary risks include higher interest rates and
                      shorter repayment terms, which may affect cash flow.
                    </li>
                    <li>
                      <strong>
                        How much unsecured loan can I get for my business?{" "}
                      </strong>
                      Loan amounts vary, generally ranging from ₹1 lakh to ₹50
                      lakh, depending on the lender and the borrower&#39;s
                      financial profile.{" "}
                    </li>
                    <li>
                      <strong>Are unsecured loans suitable for MSMEs? </strong>
                      Yes, they are an excellent option for MSMEs needing quick
                      and flexible funding without risking assets.
                    </li>
                  </ol>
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
