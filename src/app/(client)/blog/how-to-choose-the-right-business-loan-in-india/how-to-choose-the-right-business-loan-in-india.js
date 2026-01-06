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
import image from "../../../../assets/images/smart.png";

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
      label: "How to Choose the Right Business Loan for Your Business",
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
      title: "Choosing the Right Business Loan for Your Business",
    },
    { id: "1", title: "Key Takeaways" },
    { id: "3", title: "Check Your Credit Score Before Applying" },
    { id: "4", title: "Review Your Debt-to-Equity Ratio" },
    { id: "5", title: "Understanding Types of Business Loans" },
    { id: "6", title: "Understanding Your Purpose of Taking a Business Loan" },
    { id: "7", title: "Aligning Loan Term with Business Goals" },
    { id: "8", title: "Secured vs. Unsecured Business Loans" },
    {
      id: "9",
      title:
        "Understanding Business Loan Interest Rates: Fixed, Floating, and Flat",
    },
    { id: "10", title: "Optimizing Tax Benefits of Business Loans" },
    {
      id: "11",
      title: "Maintaining Financial Stability: Managing Debt Responsibly",
    },
    { id: "12", title: "Reviewing Loan Terms and Conditions" },
    { id: "13", title: "Final Takeaway" },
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
                    How to Choose the Right Business Loan for Your Business
                  </h1>
                </section>
                <p className="md:ml-[0px] flex items-center gap-1 ml-10 mb-4 text-base font-medium text-gray-400">
                  <IoIosCalendar fill="gray" className="h-5 w-5" /> 11 September
                  2024
                </p>
                <img
                  src={image.src}
                  className="border rounded-md object-cover w-full h-96"
                />
                <SocialMediaIcons />
                <p className="mb-4">
                  Confused about how to pick the best loan for your business
                  with so many options available? Choosing the right loan and
                  the right amount can be challenging and stressful. This blog
                  will guide you through making the best choice, helping you
                  find the perfect loan and optimise the amount to get the best
                  financial results for your business.
                </p>

                <section
                  id="1"
                  ref={(el) =>
                    (sectionRefs.current[sectionRefs.current.length] = el)
                  }
                  className="z-10"
                >
                  <div className="relative w-full p-4 pb-2  ">
                    <div className="absolute bottom-0 right-0 w-1/3 h-14 border-r-2 border-b-2 border-r-[#F30402] border-b-[#F30402]"></div>
                    <div className="absolute top-0 left-0 w-1/3 h-14 bg-transparent border-l-2 border-l-[#F30402] border-t-2 border-t-[#F30402]"></div>
                    <h2 className="text-2xl font-semibold mb-3">
                      Key Takeaways
                    </h2>
                    <ul className={style.listDisc}>
                      <li>
                        Calculate Loan Needs: Include all costs like equipment,
                        setup, and training to borrow the right amount.
                      </li>
                      <li>
                        Match Loan Term to Goal: Short-term loans for cash flow,
                        long-term for investments.
                      </li>
                      <li>
                        Claim Tax Benefits: Loan interest can reduce your
                        taxable income—seek expert advice.
                      </li>
                      <li>
                        Balance Debt & Equity: Keep a 1:1 ratio for financial
                        stability.
                      </li>
                    </ul>
                  </div>
                  <h2 className="text-xl font-semibold mb-3">
                    Before anything else, do this:
                  </h2>
                </section>
                <br />

                <section
                  id="3"
                  ref={(el) =>
                    (sectionRefs.current[sectionRefs.current.length] = el)
                  }
                >
                  <h3 className="text-xl font-semibold mb-3">
                    Check Your Credit Score
                  </h3>
                  <ul className={style.listDisc}>
                    <li>
                      Impact on Interest Rates: Higher credit scores, typically
                      700 or above, usually mean lower interest rates.
                    </li>
                    <li>
                      Loan Amount: A good score helps you borrow more money.
                    </li>
                    <li>
                      Loan Terms: Improve your score to get better loan
                      conditions.
                    </li>
                  </ul>
                </section>

                <section
                  id="4"
                  ref={(el) =>
                    (sectionRefs.current[sectionRefs.current.length] = el)
                  }
                >
                  <h3 className="text-xl font-semibold mb-3">
                    Review Your Debt-to-Equity Ratio
                  </h3>
                  <ul className={style.listDisc}>
                    <li>
                      Assess Financial Health: A ratio below 1 is generally
                      healthy, showing a good balance between debt and equity.
                    </li>
                    <li>
                      Avoid Over-Borrowing: Keep your ratio low to prevent
                      financial strain.
                    </li>
                  </ul>
                </section>

                <br />
                <section
                  id="5"
                  ref={(el) =>
                    (sectionRefs.current[sectionRefs.current.length] = el)
                  }
                >
                  <h2 className="text-xl font-semibold mb-3">
                    Have a Good Understanding of Types of Business Loans in
                    India
                  </h2>
                  <ul className={style.listDisc}>
                    <li>
                      Term Loans: Provide a lump sum for a specific period, used
                      for expansion or buying equipment.
                    </li>
                    <li>
                      Working Capital Loans: Help manage day-to-day expenses and
                      cash flow needs.
                    </li>
                    <li>
                      Overdraft Facility: Allows you to withdraw more than your
                      account balance, useful for short-term needs.
                    </li>
                    <li>
                      Trade Credit: Offered by suppliers to buy goods on credit
                      and pay later.
                    </li>
                    <li>
                      Equipment Loans: Specifically for purchasing machinery or
                      equipment.
                    </li>
                    <li>
                      Secured Loans: Require collateral (like property or
                      equipment) to back the loan, often resulting in lower
                      interest rates.
                    </li>
                    <li>
                      Unsecured Loans: Do not require collateral but usually
                      have higher interest rates and stricter eligibility
                      criteria.
                    </li>
                  </ul>
                </section>
                <br />
                <section
                  id="6"
                  ref={(el) =>
                    (sectionRefs.current[sectionRefs.current.length] = el)
                  }
                >
                  <h2 className="text-xl font-semibold mb-3">
                    1. Understanding Your Purpose of Taking a Business Loan
                  </h2>
                  <p className="mb-4">
                    Before choosing a loan, know why you need it. Are you
                    expanding your business, buying equipment, or managing cash
                    flow? This will help you decide the right loan amount.
                    Borrowing too much means extra interest, while borrowing too
                    little can limit your plans.
                    <br />
                    Suppose you need funds to buy a new machine to increase your
                    production capacity. Here&#39;s how to determine the right
                    amount:
                  </p>
                  <ul className={style.listDisc}>
                    <li>
                      <strong>Machine Cost:</strong> You find a machine priced
                      at ₹5,00,000.
                    </li>
                    <li>
                      <strong>Installation Cost:</strong> Installation and setup
                      will cost an additional ₹50,000.
                    </li>
                    <li>
                      <strong>Operational Setup:</strong> You also need ₹25,000
                      for training and initial supplies.
                    </li>
                  </ul>
                  <p className="mb-4">
                    <strong>Total Required Amount: </strong>₹5,00,000 + ₹50,000
                    + ₹25,000 = ₹5,75,000
                  </p>

                  <p className="mb-4">
                    If you borrow more than this amount, say ₹7,00,000,
                    you&#39;ll end up paying interest on the extra ₹1,25,000. On
                    the other hand, if you borrow less, you might struggle to
                    cover all your costs, potentially delaying or even
                    jeopardising the installation and proper setup of the
                    machine.
                  </p>
                  <p className="mb-4">
                    <strong>Tip:</strong> Always calculate the total cost
                    thoroughly, including all associated expenses, to avoid
                    borrowing too much or too little. This ensures that
                    you&#39;re only paying interest on the amount you actually
                    need.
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
                    2. Aligning with End Goals
                  </h2>
                  <h3 className="text-xl font-semibold mb-3">
                    Short-term vs. Long-term Needs
                  </h3>
                  <p className="mb-4">
                    Once your objective is defined, align the loan tenor with
                    your end goals. If the funds are for immediate working
                    capital needs, a short-term loan is preferable. For larger
                    investments like office space or machinery, a long-term loan
                    would be more suitable.
                  </p>
                  <h3 className="mb-4">Short-Term Loans?</h3>
                  <ul>
                    <li>
                      <strong>Purpose:</strong>
                      Ideal for immediate needs, such as managing cash flow or
                      purchasing seasonal inventory.
                    </li>

                    <li>
                      <strong>Tenor:</strong> Typically ranges from 1 to 3
                      years.
                    </li>
                    <li>
                      <strong>Repayment: </strong>
                      Usually repaid in smaller, frequent instalments.
                    </li>
                    <li>
                      <strong>Interest Rates: </strong>
                      Generally higher due to the shorter repayment period.
                    </li>
                    <li>
                      <strong>Example: </strong>A retail store might use a
                      short-term loan to stock up on inventory for a festive
                      season like Diwali.
                    </li>
                  </ul>
                  <h3 className="text-xl font-semibold mb-3">
                    Long-Term Loans
                  </h3>
                  <ul>
                    <li>
                      <strong>Purpose:</strong> Suited for larger investments,
                      such as buying equipment, expanding facilities, or
                      significant renovations.
                    </li>
                    <li>
                      <strong>Tenor:</strong> Typically ranges from 10 or more
                      years.
                    </li>
                    <li>
                      <strong>Repayment:</strong> Repaid in larger, less
                      frequent instalments over a longer period.
                    </li>
                    <li>
                      <strong>Interest Rates:</strong> Generally lower due to
                      the extended repayment period.
                    </li>
                    <li>
                      <strong>Example:</strong> A manufacturing business might
                      take a long-term loan to invest in new machinery or build
                      a new production facility.
                    </li>
                  </ul>

                  <p className="mb-4">
                    <strong>Advice:</strong> Choosing the right loan term aligns
                    with your business&#39;s goals and ensures that you have the
                    financial stability needed to achieve your objectives
                    without overstretching your resources.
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
                    3. Evaluating Loan Options: Understanding Types of Business
                    Loans and Eligibility Criteria
                  </h2>
                  <p className="mb-4">
                    Once you know how much you need and the loan term, start
                    evaluating your options. Understand different loan types,
                    such as secured and unsecured loans. Check your eligibility,
                    interest rates, repayment terms, and collateral requirements
                    before opting for secured or unsecured business loans.
                    Compare loans from different banks to find the best deal.
                    Also, review the lender&#39;s reputation.
                  </p>
                  <h2 className="text-xl font-semibold mb-3">
                    Secured vs. Unsecured Business Loans
                  </h2>
                  <table className="w-full text-left mb-4 border border-black">
                    <thead className="border border-black">
                      <tr className="border border-black w-[50%]">
                        <th className="border border-black p-2 w-[30%]">
                          Criteria
                        </th>
                        <th className="border border-black p-2 w-[30%]">
                          Secured Business Loans
                        </th>
                        <th className="border border-black p-2 w-[50%]">
                          Unsecured Loans Business Loans
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="border border-black p-2">
                          Interest Rates
                        </td>
                        <td className="border border-black p-2">
                          Typically lower due to collateral
                        </td>
                        <td className="border border-black p-2">
                          Generally higher due to lack of collateral
                        </td>
                      </tr>
                      <tr>
                        <td className="border border-black p-2">
                          Collateral Requirement
                        </td>
                        <td className="border border-black p-2">
                          Requires collateral (property, equipment, etc.)
                        </td>
                        <td className="border border-black p-2">
                          No collateral required
                        </td>
                      </tr>
                      <tr>
                        <td className="border border-black p-2">Loan Amount</td>
                        <td className="border border-black p-2">
                          Suitable for larger amounts
                        </td>
                        <td className="border border-black p-2">
                          Best for smaller amounts
                        </td>
                      </tr>

                      <tr>
                        <td className="border border-black p-2">Loan Tenure</td>
                        <td className="border border-black p-2">
                          Usually longer terms
                        </td>
                        <td className="border border-black p-2">
                          Generally shorter terms
                        </td>
                      </tr>
                      <tr>
                        <td className="border border-black p-2">
                          Approval Process
                        </td>
                        <td className="border border-black p-2">
                          May take longer due to collateral evaluation
                        </td>
                        <td className="border border-black p-2">
                          Faster approval as no collateral assessment is needed
                        </td>
                      </tr>
                      <tr>
                        <td className="border border-black p-2">Risk</td>
                        <td className="border border-black p-2">
                          Lower risk for lender; potential asset loss for
                          borrower if defaulted
                        </td>
                        <td className="border border-black p-2">
                          Higher risk for lender; higher interest rates to
                          compensate
                        </td>
                      </tr>
                      <tr>
                        <td className="border border-black p-2">Example</td>
                        <td className="border border-black p-2">
                          A manufacturing company could use a secured loan to
                          buy machinery, benefiting from lower interest rates
                          over a longer period.
                        </td>
                        <td className="border border-black p-2">
                          A small business might choose an unsecured loan for
                          quick funding of a short-term project, accepting
                          higher interest rates in exchange for a faster
                          approval process and no collateral requirements.
                        </td>
                      </tr>
                    </tbody>
                  </table>
                  <h2 className="text-xl font-semibold mb-3">
                    Take the Next Step with Confidence
                  </h2>
                  <p className="mb-4">
                    Choosing the right loan for your business can be a
                    game-changer. Whether you&#39;re gearing up for a big
                    expansion or managing day-to-day operations, the right
                    business loan can boost your business growth. Don&#39;t let
                    financial constraints hold you back—explore the business
                    loan options available to you and find the best fit for your
                    needs.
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
                    4. Understanding Business Loan Interest Rates: Fixed,
                    Floating, and Flat
                  </h2>
                  <p>
                    When selecting a loan, you may find options with fixed,
                    floating, or flat interest rates. Understanding these types
                    can help you pick the one that best fits your financial
                    strategy and impacts your repayment
                  </p>
                  <h3 className="text-xl font-semibold mb-3">
                    Business Loan Interest Rate Types: Fixed, Floating, or Flat
                    Interest Rates
                  </h3>

                  <table className="w-full text-left mb-4 border border-black">
                    <thead className="border border-black">
                      <tr className="border border-black w-[50%]">
                        <th className="border border-black p-2 w-[30%]">
                          Interest Rate Type
                        </th>
                        <th className="border border-black p-2 w-[30%]">
                          Loan Amount
                        </th>
                        <th className="border border-black p-2 w-[50%]">
                          Initial Interest Rate
                        </th>
                        <th className="border border-black p-2 w-[50%]">
                          EMI (1st Year)
                        </th>
                        <th className="border border-black p-2 w-[50%]">
                          EMI (If Rate Increases)
                        </th>
                        <th className="border border-black p-2 w-[50%]">
                          Flat Rate Calculation
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="border border-black p-2">Fixed Rate</td>
                        <td className="border border-black p-2">₹5,00,000</td>
                        <td className="border border-black p-2">8% per year</td>
                        <td className="border border-black p-2">₹15,624</td>
                        <td className="border border-black p-2">₹15,624</td>
                        <td className="border border-black p-2">-</td>
                      </tr>
                      <tr>
                        <td className="border border-black p-2">
                          Floating Rate
                        </td>
                        <td className="border border-black p-2">₹5,00,000</td>
                        <td className="border border-black p-2">7% per year</td>
                        <td className="border border-black p-2">₹14,973</td>
                        <td className="border border-black p-2">
                          ₹16,239 (If Rate Increases to 9%)
                        </td>
                        <td className="border border-black p-2">-</td>
                      </tr>
                      <tr>
                        <td className="border border-black p-2">550 - 649</td>
                        <td className="border border-black p-2">Average</td>
                        <td className="border border-black p-2">
                          You might face challenges in getting loans; higher
                          interest rates likely.
                        </td>
                        <td className="border border-black p-2">-</td>
                        <td className="border border-black p-2">-</td>
                        <td className="border border-black p-2">-</td>
                      </tr>

                      <tr>
                        <td className="border border-black p-2">Flat Rate</td>
                        <td className="border border-black p-2">₹5,00,000</td>
                        <td className="border border-black p-2">8% per year</td>
                        <td className="border border-black p-2">₹18,333</td>
                        <td className="border border-black p-2">₹18,333</td>
                        <td className="border border-black p-2">
                          Total Interest: ₹2,50,000 for 5 years
                        </td>
                      </tr>
                    </tbody>
                  </table>
                  <h3 className="text-xl font-semibold mb-3">
                    Flat Rate Calculation Example:
                  </h3>
                  <ul className={style.listDisc}>
                    <li>Loan Amount: ₹5,00,000</li>
                    <li>Interest Rate: 8% per year (flat rate)</li>
                    <li>Loan Tenure: 5 years</li>
                  </ul>
                  <p className="mb-2">
                    <strong>Total Interest:</strong> ₹5,00,000 * 8% * 5 =
                    ₹2,00,000
                  </p>
                  <p className="mb-2">
                    <strong>Total Repayment: </strong>
                    ₹5,00,000 + ₹2,00,000 = ₹7,00,000
                  </p>
                  <p className="mb-2">
                    <strong>EMI Calculation: </strong>
                    ₹7,00,000 ÷ 60 months = ₹18,333
                  </p>
                  <p className="mb-4">
                    <strong>Impact:</strong> The flat rate may seem higher
                    compared to other methods, as it calculates interest on the
                    full loan amount for the entire period, rather than on the
                    reducing balance.
                  </p>
                  <p className="mb-4">
                    <strong>Tip:</strong> Understand how each rate type affects
                    your repayments and choose the one that fits your financial
                    situation and risk tolerance best
                  </p>
                </section>
                <br />
                <section
                  id="10"
                  ref={(el) =>
                    (sectionRefs.current[sectionRefs.current.length] = el)
                  }
                >
                  <h2 className="text-2xl font-semibold mb-3">
                    5. Optimising Tax Benefits: Leveraging Interest Deductions
                    on Your Business Loan
                  </h2>
                  <p className="mb-4">
                    <strong>
                      Learn how to maximise tax benefits from your business loan
                      to reduce overall costs.
                    </strong>
                  </p>
                  <p>
                    Interest on business loans can often be deducted from your
                    taxable income, reducing your tax bill. Optimising the
                    interest amount paid can therefore lower your tax liability.
                    To know more about it, check out how you can leverage
                    interest deductions.
                  </p>
                  <p>
                    <strong>Tip: </strong>
                    Consult a tax expert to understand how to maximise these
                    benefits, ensuring that you take full advantage of the
                    available deductions.
                  </p>
                </section>
                <br />
                <section
                  id="11"
                  ref={(el) =>
                    (sectionRefs.current[sectionRefs.current.length] = el)
                  }
                >
                  <h2 className="text-2xl font-semibold mb-3">
                    6. Balancing Debt and Equity: Maintaining Financial
                    Stability
                  </h2>
                  <p className="mb-4">
                    Evaluate how much debt is manageable versus the need for
                    equity financing.
                    <br />
                    The right balance between debt and equity is crucial for
                    maximising returns while maintaining financial stability. An
                    excessive amount of debt can be risky, so calculate your
                    debt-to-equity ratio to avoid over-leveraging.
                    <br />A debt-to-equity ratio of 1:1 is often considered
                    healthy, meaning the business has an equal amount of debt
                    and equity. This balance helps in leveraging growth while
                    managing risks.
                  </p>
                  <h2>7. Avoiding the Debt Trap: Borrowing Responsibly</h2>
                  <p>
                    When taking out a loan, it&#39;s essential to borrow only
                    what you can comfortably repay. Here&#39;s a simple guide to
                    help you manage your debt responsibly:
                  </p>
                  <h3 className="text-xl font-semibold mb-3">
                    Key Considerations
                  </h3>
                  <ul className={style.listDisc}>
                    <li>
                      <strong>Gross Monthly Income: </strong>
                      The total revenue your business earns before any
                      deductions.
                    </li>
                    <li>
                      <strong>Monthly Debt Payments: </strong>
                      Include all existing debts and new EMI payments.
                    </li>
                    <li>
                      <strong>Expenses: </strong>
                      Account for monthly costs like rent, utilities, salaries,
                      and inventory.
                    </li>
                  </ul>

                  <h3 className="text-xl font-semibold mb-3">
                    General Guidelines
                  </h3>

                  <ul className={style.listDisc}>
                    <li>
                      <strong>Debt-to-Income Ratio: </strong>
                      Aim for total debt payments, including the new EMI, to be
                      no more than 30% to 40% of your gross monthly income. This
                      helps ensure you have enough for other expenses and
                      unexpected costs.
                    </li>
                    <li>
                      <strong> Operating Cash Flow: </strong>
                      Ensure your cash flow from business operations covers debt
                      payments. A good ratio means you can handle your debts
                      comfortably.
                    </li>
                  </ul>
                  <h3 className="text-xl font-semibold mb-3">Example</h3>
                  <p>If your business makes ₹1,00,000 a month:</p>
                  <ul>
                    <li>
                      <strong>Monthly Expenses: </strong> ₹60,000
                    </li>
                    <li>
                      <strong>Net Profit: </strong> ₹1,00,000 - ₹60,000 =
                      ₹40,000
                    </li>
                    <li>
                      <strong>EMI Capacity: </strong>
                      Allocate up to 40% of your surplus income for EMI
                      payments. Maximum EMI = 40% of ₹40,000 = ₹16,000
                    </li>
                  </ul>
                  <p className="mb-4">
                    So, aim for an EMI of ₹16,000 or less to stay financially
                    stable.
                  </p>
                  <p className="mb-4">
                    By following these guidelines, you can manage debt
                    responsibly and keep your business financially stable.
                  </p>
                </section>
                <br />
                <section
                  id="12"
                  ref={(el) =>
                    (sectionRefs.current[sectionRefs.current.length] = el)
                  }
                >
                  <h2 className="text-2xl font-semibold mb-3">
                    8. Checking Terms and Conditions
                  </h2>
                  <h3 className="text-xl font-semibold mb-3">
                    Carefully review the loan&#39;s terms and conditions before
                    finalising to avoid any surprises.
                  </h3>
                  <p className="mb-4">
                    Be vigilant about the terms and conditions of the loan,
                    especially regarding interest rates, fees, and flexibility
                    in repayments. Hidden costs like processing fees, prepayment
                    penalties, or other charges can significantly impact the
                    overall cost of the loan.
                    <br />
                    Suppose, a loan with a ₹10,000 prepayment penalty can
                    increase your costs if you repay early. Similarly, a
                    low-interest loan might have a ₹5,000 processing fee, making
                    it more expensive than it seems. Always consider these
                    factors to see the true cost of the loan.
                  </p>
                  <h2 className="text-2xl font-semibold mb-3">Final Take</h2>
                  <p>
                    Choosing the right loan requires careful planning and
                    consideration of various factors. Seek expert guidance,
                    thoroughly evaluate your options, and regularly review your
                    loan terms and financial status. This approach will help you
                    achieve growth and maintain financial stability.
                    <br />
                    For personalised advice and insights on the latest financial
                    products, consult a financial advisor or loan specialist. To
                    learn more about secured and unsecured business loans,
                    contact Ambit Finvest.
                    <br />
                    <strong>Disclaimer:</strong> All calculations mentioned here
                    are merely indicative in nature and meant for illustrative
                    purposes only. Your actual costs may vary based on specific
                    factors and circumstances.
                  </p>
                </section>

                <br />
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
