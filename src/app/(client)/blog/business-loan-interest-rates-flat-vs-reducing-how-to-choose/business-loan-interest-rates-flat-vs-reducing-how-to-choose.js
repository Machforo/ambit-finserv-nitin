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
import image from "../../../../assets/images/business-interest.jpeg";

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
      label:
        "Business Loan Interest Rates: Flat vs. Reducing and How to Choose Wisely",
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
        "Understanding Flat vs. Reducing Interest Rates",
    },
    {
      id: "1",
      title:
        "Types of interest rates",
    },
    {
      id: "2",
      title: "What is a flat interest rate?",
    },
    {
      id: "3",
      title: "What is a reduced interest rate?",
    },
    { id: "4", title: "Calculations for Flat vs. Reducing Interest Rate" },
    { id: "5", title: "Flat vs. Reducing Interest Rates: A Comparison" },
    { id: "6", title: "Which Interest Rate Should You Choose?" },
    { id: "7", title: "How Choosing the Right Interest Rate Can Benefit Your Business" },
    { id: "8", title: "Conclusion" },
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
                  <h1>Business Loan Interest Rates: Flat vs. Reducing and How to Choose Wisely</h1>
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
                  When we think of taking a loan for our business, there are
                  multiple thoughts that occur in our mind. The immediate one is
                  whether I should ask a friend to invest or go to a bank, an
                  NBFC or any other lending institution; however, more than
                  that, it is the principal amount, loan tenure and most
                  importantly interest rate applicable. There are different
                  types of interest rates and having the right knowledge will
                  impact your overall financial planning and your EMIs.
                </p>
                <p className="mb-4">
                  As an SME, choosing the right type of interest rate can make a
                  considerable difference in managing your enterprise finances
                  efficiently. It is therefore imperative for every business
                  owner to understand the applicable interest rates, their
                  calculation methodologies, and the significant distinctions
                  between the different types before embarking on the loan
                  application journey.
                </p>
                <p className="mb-4">First let&#39;s understand the basics!</p>
                <section
                  id="1"
                  ref={(el) =>
                    (sectionRefs.current[sectionRefs.current.length] = el)
                  }
                  className="z-10"
                >
                  <div className="relative w-full p-4 pb-2  ">
                    <h2 className="text-2xl font-semibold mb-3">
                      How many types of interest rates are available?
                    </h2>
                    <p className="mb-4">
                      The two primary types of interest rates applicable to
                      business loans are the flat interest rate and the reducing
                      interest rate. The interest rate structure can have a huge
                      impact on the cash flow and sustainability for steady
                      operations.
                    </p>
                  </div>
                </section>
                <br />

                <section
                  id="2"
                  ref={(el) =>
                    (sectionRefs.current[sectionRefs.current.length] = el)
                  }
                >
                  <h2 className="text-xl font-semibold mb-3">
                    What is a flat interest rate?
                  </h2>
                    <p className="mb-4">
                      A flat interest rate is a type of interest rate where the
                      interest is calculated at a constant rate on the entire
                      loan amount throughout the loan tenure, regardless of the
                      amount you have already repaid.
                      <br />
                      Let&#39;s give you an example. If you take a loan of Rs. 5
                      lakhs at a flat interest rate of 10% for five years, the
                      interest is calculated on the full amount for the entire
                      period. It does not take into consideration the principal
                      repaid each year.
                      <br />
                      With a flat rate, the borrower mitigates the risk and
                      impact of changes in economic factors like increase in
                      repo rate by The Reserve Bank of India.
                      <br />
                      But beware!
                      <br />
                      While this is easy to calculate, there are some concerns
                      which you need to be cautious of. Since the interest is
                      calculated on the entire principal amount, you end up
                      paying more interest over the loan period, and if the loan
                      tenure is longer, you end up paying a significantly higher
                      interest.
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
                    Now let&#39;s talk about reduced interest rate
                  </h2>
                  <br/>
                  <h3 className="text-xl font-semibold mb-3">
                    What is a reduced interest rate?
                  </h3>
                  <p>
                    In the reducing interest rate method, the interest is
                    calculated on the outstanding loan amount, which decreases
                    as you repay the principal. This means that each EMI is
                    split into interest and principal, and as the principal
                    reduces as the loan matures, the interest for the next
                    period is calculated on the new, lower principal amount.
                    This means that the interest paid is far less than the flat
                    interest rate and is more cost effective for long-term
                    loans; however, the calculations can be a bit complicated.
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
                    Let&#39;s go through the calculations
                  </h2>
                  <p className="mb-4">
                    To understand the difference between flat and reducing
                    interest rates, let&#39;s consider an example where a loan
                    of Rs. 5 lakhs is taken for a period of 5 years (60 months)
                    at an interest rate of 10%. Now let&#39;s compare the total
                    interest paid and the monthly EMIs for both scenarios.
                  </p>
                </section>
                <br />
                <section
                  id="5"
                  ref={(el) =>
                    (sectionRefs.current[sectionRefs.current.length] = el)
                  }
                >
                  <h2 className="text-xl font-semibold mb-3">
                    Flat vs. Reducing interest rate
                  </h2>
                  <table className="w-full text-left mb-4 border border-black">
                    <thead className="border border-black">
                      <tr className="border border-black w-[50%]">
                        <th className="border border-black p-2 w-[30%]">
                          How to calculate Flat Interest Rate?
                        </th>
                        <th className="border border-black p-2 w-[30%]">
                          How to calculate Reducing Interest Rate?
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="border border-black p-2">
                          Loan Amount: Rs. 5,00,000
                          <br />
                          Interest Rate: 10%
                          <br />
                          Loan Tenure: 5 years (60 months)
                          <br />
                          Formula for calculating the flat interest rate monthly
                          EMI and total interest paid over the loan tenure:
                          <br />
                          1. Annual Interest Amount: Rs. 5,00,000 * 10% = Rs.
                          50,000
                          <br />
                          2. Total Interest for 5 Years: Rs. 50,000 * 5 = Rs.
                          2,50,000
                          <br />
                          3. Total Amount to be Repaid: Rs. 5,00,000 (Principal)
                          + Rs. 2,50,000 (Interest) = Rs. 7,50,000
                          <br />
                          4. Monthly EMI: Rs. 7,50,000 / 60 = Rs. 12,500
                          <br />
                          <br />
                          Total interest paid over the 5 years would be Rs.
                          2,50,000.
                        </td>
                        <td className="border border-black p-2">
                          Loan Amount: Rs. 5,00,000
                          <br />
                          Interest Rate: 10%
                          <br />
                          Loan Tenure: 5 years (60 months)
                          <br />
                          Calculation:
                          <br />
                          <br />
                          The EMI for a reducing balance loan is calculated
                          using the formula for reducing interest rate:
                          <br />
                          <br />
                          EMI = P * r * (1+r)n / (1+r)n -1
                          <br />
                          P is the principal loan amount (Rs. 5,00,000)
                          <br />
                          r is the monthly interest rate (10% annually / 12
                          months = 0.8333% per month)
                          <br />
                          <br />
                          n is the number of monthly instalments (60 months)
                          <br />
                          <br />
                          EMI = 5,00,000*0.008333*(1+0.008333)^60 /
                          (1+0.008333)^60-1 = Rs. 10, 624
                          <br />
                          <br />
                          Total Amount to be Repaid: Rs. 6,37,467
                          <br />
                          <br />
                          Total interest paid over the 5 years would be
                          approximately Rs. 1,37,467.
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </section>
                <br />
                <section
                  id="6"
                  ref={(el) =>
                    (sectionRefs.current[sectionRefs.current.length] = el)
                  }
                >
                  <h2 className="text-xl font-semibold mb-3">
                    Which one is better and why?
                  </h2>
                  <p>
                    For SMEs, the choice between flat and reducing interest
                    rates depends on various factors, including the loan amount,
                    tenure, and your business&#39;s cash flow. Here&#39;s a
                    simple guideline:
                    <br />
                    <strong>Short-Term Loans: </strong>
                    If you are taking a short-term loan (typically less than 3
                    years), a flat interest rate might be more straightforward
                    and manageable due to fixed EMIs.
                    <br />
                    <strong>Long-Term Loans: </strong>
                    For long-term loans, a reducing interest rate is usually
                    more beneficial as it results in lower overall interest
                    payments and decreasing EMIs, which can be more cost
                    effective and ease the financial burden over time.
                  </p>
                </section>
                <br />

                <section
                  id="7"
                  ref={(el) =>
                    (sectionRefs.current[sectionRefs.current.length] = el)
                  }
                >
                  <h2 className="text-2xl font-semibold mb-3">
                    Choosing the right interest rate can be extremely beneficial
                  </h2>

                  <ul className={style.listDisc}>
                    <li>Better financial planning</li>
                    <li>Higher cost efficiency</li>
                    <li>Improved cash flow management</li>
                  </ul>
                </section>
                <br />
                <section
                  id="8"
                  ref={(el) =>
                    (sectionRefs.current[sectionRefs.current.length] = el)
                  }
                >
                  <h2 className="text-2xl font-semibold mb-3">
                    Make an informed decision
                  </h2>

                  <p className="mb-4">
                    While considering a loan for your business, evaluate all
                    options as per your requirements and finance planning before
                    making the final decision. Always ask for a detailed
                    breakdown of the interest payments and EMIs for both flat
                    and reducing interest rates. Just because calculations in
                    flat interest rates are easier, does not mean that&#39;s the
                    right choice for you. Take the right advice from your
                    financial advisor.
                  </p>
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
