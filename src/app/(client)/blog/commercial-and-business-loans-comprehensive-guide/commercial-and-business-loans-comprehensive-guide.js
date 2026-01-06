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
import image from "../../../../assets/images/home-loan.jpeg";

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
      label: "8 Smart Strategies to Grow and Scale Your Enterprise in 2024",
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
        "What is the Difference Between Commercial Lending and Business Lending",
    },
    { id: "1", title: "Key Takeaways" },
    { id: "3", title: "What are commercial loans?" },
    { id: "4", title: "What are business loans?" },
    {
      id: "5",
      title: "What are the different types of commercial and business loans?",
    },
    { id: "6", title: "Commercial Loans vs Business Loans in India" },
    { id: "7", title: "Pros and Cons of Commercial and Business Loans" },
    { id: "8", title: "Application Process" },
    { id: "9", title: "Factors Affecting Loan Approval" },
    { id: "10", title: "Benefits of Commercial and Business Loans" },
    { id: "11", title: "Conclusion" },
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
                    {" "}
                    How Commercial Loans Differ from Business Loans: A Detailed Guide for Entrepreneurs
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
                  Loans are the lifeline for entrepreneurs and act as a fuel to
                  transform their dreams into reality. They provide the
                  necessary capital whether it&#39;s for business expansion,
                  daily operations, purchasing machinery/equipment, investment
                  in technology or managing cash flow.
                </p>
                <p className="mb-4">
                  Here&#39;s a comprehensive guide to understand commercial and
                  business loans and help you make informed decisions.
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
                        <strong>Loan Types: </strong>
                        Commercial loans are for big investments; business loans
                        cover smaller needs like daily operations and cash flow.
                      </li>
                      <li>
                        <strong>Collateral & Process: </strong>
                        Commercial loans need collateral and take longer;
                        business loans are faster with less collateral.
                      </li>
                      <li>
                        <strong>Government Schemes: </strong>
                        MSMEs and women entrepreneurs have special loan schemes
                        offering flexibility.
                      </li>
                      <li>
                        <strong>Approval Factors: </strong>
                        Improve your credit score, keep clear financial records,
                        and have a strong business plan.
                      </li>
                      <li>
                        <strong>Compare Wisely: </strong>
                        Check interest rates, repayment terms, and hidden fees
                        to pick the best loan for your needs.
                      </li>
                    </ul>
                  </div>
                </section>

                <section
                  id="3"
                  ref={(el) =>
                    (sectionRefs.current[sectionRefs.current.length] = el)
                  }
                  className="z-10"
                >
                  <div className="relative w-full mt-2 pb-2">
                    <h2 className="text-2xl font-semibold mb-3">
                      What are commercial loans?
                    </h2>
                    <p className="mb-4">
                      <strong>Commercial loans</strong> are financial products
                      designed specifically for businesses. These loans help
                      companies cover significant expenses such as purchasing
                      equipment, real estate, or providing working capital.
                      <br />
                      These loans are typically used to finance large-scale
                      projects and investments that are crucial for the growth
                      and operation of businesses. They provide the necessary
                      funds to cover major expenditures and are often used by
                      established businesses looking to expand or improve their
                      operations.
                    </p>
                  </div>
                </section>
                <br />

                <section
                  id="4"
                  ref={(el) =>
                    (sectionRefs.current[sectionRefs.current.length] = el)
                  }
                >
                  <h2 className="text-xl font-semibold mb-3">
                    What are business loans?
                  </h2>
                  <p className="mb-4">
                    <strong>Business loans</strong> are similar to commercial
                    loans but are often aimed at smaller-scale funding needs.
                    They offer flexible credit terms and are more accessible to
                    small businesses and startups. Business loans provide the
                    financial support needed for everyday operations, managing
                    cash flow, and smaller investments. These loans are crucial
                    for entrepreneurs looking to start or grow their businesses
                    without requiring the large sums typically associated with
                    commercial loans.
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
                    What are the different types of commercial and business
                    loans?
                  </h2>
                  <p className="mb-4">
                    Financial institutions and banks over different commercial
                    and business loans; however, it is important to understand
                    the features of each loan type as per your requirements
                    before making a decision.
                  </p>
                  <h3 className="text-2xl font-semibold mb-3">
                    Commercial Loans
                  </h3>
                  <ol className={style.listDecimal}>
                    <li>
                      <strong>Equipment Loans:</strong> Used to purchase
                      machinery or equipment, where the bank has the right to
                      seize in case of a default.
                    </li>
                    <li>
                      <strong>Commercial Real Estate/Vehicle Loans: </strong>
                      For buying or renovating commercial property or purchasing
                      a business vehicle, which itself serves as collateral.
                    </li>
                    <li>
                      <strong>Bank Overdraft Facility: </strong>
                      Ability to withdraw funds more than what is available in
                      the company&#39;s current account.
                    </li>
                  </ol>
                  <p className="mb-4">
                    <strong>Commercial loan rates</strong> vary based on the
                    type and terms of the loan.
                  </p>
                  <h2 className="text-xl font-semibold mb-3">Business loans</h2>
                  <ol className={style.listDecimal}>
                    <li>
                      <strong>Working Capital Loans: </strong> Provide funds to
                      cover day-to-day operational costs.
                    </li>
                    <li>
                      <strong>Term Loans: </strong>A fixed amount borrowed and
                      repaid over a specific period, with a fixed or variable
                      interest rate.
                    </li>
                    <li>
                      <strong>Credit Lines: </strong>
                      Flexible borrowing up to a certain limit, similar to a
                      credit card.
                    </li>
                    <li>
                      <strong>SME Credit Cards: </strong>
                      Designed for small and medium enterprises, retail traders
                      offering convenience and ease of use without any
                      collateral.
                    </li>
                    <li>
                      <strong>Letter of Credit:</strong> A bank or lender offers
                      a funding guarantee to enterprises that deal in
                      international trade. It is utilized for both import and
                      export purposes.
                    </li>
                  </ol>

                  <p className="mb-4">
                    The Government of India has also initiated various loan
                    schemes for individuals, MSMEs, women entrepreneurs, and
                    other entities engaged in trading, services, and
                    manufacturing sectors, which are offered by various
                    financial institutions.
                  </p>
                </section>
                <br />
                <section
                  id="6"
                  ref={(el) =>
                    (sectionRefs.current[sectionRefs.current.length] = el)
                  }
                >
                  <h2 className="text-xl font-semibold mb-3">
                    Now let&#39;s compare commercial and business loans in India
                    to help understand the differences.
                  </h2>
                  <table className="w-full text-left mb-4 border border-black">
                    <thead className="border border-black">
                      <tr className="border border-black w-[50%]">
                        <th className="border border-black p-2">Aspect</th>
                        <th className="border border-black p-2 w-[50%]">
                          Commercial Loans
                        </th>
                        <th className="border border-black p-2 w-[50%]">
                          Business Loans
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="border border-black p-2">
                          Loan Amounts
                        </td>
                        <td className="border border-black p-2">
                          Larger sums of money for major investments
                        </td>
                        <td className="border border-black p-2">
                          Smaller amounts tailored for specific needs
                        </td>
                      </tr>
                      <tr>
                        <td className="border border-black p-2">
                          Collateral Requirements
                        </td>
                        <td className="border border-black p-2">
                          Requires substantial collateral (property, equipment)
                        </td>
                        <td className="border border-black p-2">
                          More flexible or minimal collateral requirements
                        </td>
                      </tr>
                      <tr>
                        <td className="border border-black p-2">
                          Application Process
                        </td>
                        <td className="border border-black p-2">
                          More rigorous and time-consuming with detailed
                          financial assessments
                        </td>
                        <td className="border border-black p-2">
                          Simpler and faster process
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </section>
                <br />

                <section
                  id="7"
                  ref={(el) =>
                    (sectionRefs.current[sectionRefs.current.length] = el)
                  }
                >
                  <h2 className="text-xl font-semibold mb-3">
                    Pros and Cons of Commercial Loans and Business Loans
                  </h2>
                  <table className="w-full text-left mb-4 border border-black">
                    <thead className="border border-black">
                      <tr className="border border-black w-[50%]">
                        <th className="border border-black p-2">Type</th>
                        <th className="border border-black p-2 w-[50%]">
                          Pros
                        </th>
                        <th className="border border-black p-2 w-[50%]">
                          Cons
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="border border-black p-2">
                          Commercial Loans
                        </td>
                        <td className="border border-black p-2">
                          -Large loan amounts
                          <br />
                          -Longer repayment terms
                          <br />
                          -Suitable for major investments
                        </td>
                        <td className="border border-black p-2">
                          -Requires significant collateral
                          <br />
                          -Lengthy approval process
                          <br />
                          -Stricter eligibility criteria
                        </td>
                      </tr>
                      <tr>
                        <td className="border border-black p-2">
                          Business Loans
                        </td>
                        <td className="border border-black p-2">
                          Easier to obtain
                          <br />
                          Less stringent collateral requirements
                          <br />
                          Faster approval
                        </td>
                        <td className="border border-black p-2">
                          Smaller loan amounts
                          <br />
                          Shorter repayment terms
                          <br />
                          Possibly higher interest rates
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </section>
                <br />
                <section
                  id="8"
                  ref={(el) =>
                    (sectionRefs.current[sectionRefs.current.length] = el)
                  }
                >
                  <h2 className="text-xl font-semibold mb-3">
                    Let&#39;s understand the application process.
                  </h2>
                  <ul className={style.listDisc}>
                    <li>
                      <strong>Gather Necessary Documentation: </strong>
                      Prepare financial statements, business plans, tax returns,
                      and any other required documents.
                    </li>

                    <li>
                      <strong>Understand Factors Affecting Approval: </strong>
                      Creditworthiness, collateral, and business viability are
                      crucial.
                    </li>

                    <li>
                      <strong>Submit Application: </strong>
                      Complete the loan application form with accurate details
                      and submit it along with the required documentation.
                    </li>
                  </ul>
                  <h3 className="text-lg font-semibold mb-3">
                    How do you ensure increasing your chances of approval?
                  </h3>
                  <ul className={style.listDisc}>
                    <li>
                      <strong>Improve Credit Score: </strong>
                      Ensure your credit score is in good standing
                    </li>

                    <li>
                      <strong>Prepare a Solid Business Plan: </strong>A detailed
                      and convincing business plan can significantly enhance
                      your chances of approval.
                    </li>

                    <li>
                      <strong>Maintain Clear Financial Records: </strong>
                      Transparent and organized financial records reflect
                      reliability and preparedness.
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
                  <p className="mb-4">
                    There are certain factors that you should consider before
                    opting for a particular loan which align with your business
                    requirements to avoid overborrowing and you should be able
                    to fulfil your repayment obligations comfortably.
                  </p>

                  <ul className={style.listDisc}>
                    <li>
                      <strong>Interest Rates: </strong>Compare rates from
                      different lenders to find the most competitive option.
                    </li>

                    <li>
                      <strong>Repayment Terms: </strong>
                      Look for terms that suit your financial situation and cash
                      flow.
                    </li>

                    <li>
                      <strong>Hidden Fees: </strong>
                      Be aware of any additional charges that may not be
                      immediately apparent.
                    </li>
                  </ul>
                </section>
                <br />
                <section
                  id="10"
                  ref={(el) =>
                    (sectionRefs.current[sectionRefs.current.length] = el)
                  }
                >
                  <h2 className="text-xl font-semibold mb-3">
                    Benefits of Commercial and Business Loans
                  </h2>
                  <ul>
                    <li>
                      <strong>Enhanced Working Capital:</strong> Provides the
                      necessary funds to manage day-to-day operations smoothly.
                    </li>
                    <br />
                    <li>
                      <strong>Business Expansion Opportunities: </strong>
                      Enables businesses to invest in growth opportunities, such
                      as new markets or product lines.
                    </li>
                    <br />
                    <li>
                      <strong>Credit Building: </strong>
                      Successfully managing a loan can improve your business
                      credit score, making it easier to secure future financing.
                    </li>
                  </ul>
                </section>
                <section
                  id="11"
                  ref={(el) =>
                    (sectionRefs.current[sectionRefs.current.length] = el)
                  }
                >
                  <p className="mb-4">
                    Commercial and business loans are essential financial tools
                    designed to support businesses in various ways. Whether you
                    are a visionary startup founder, a seasoned entrepreneur, or
                    a local business owner, understanding the differences
                    between these loans, including loan amounts, collateral
                    requirements, and application processes, is crucial for
                    making the right choice. It is imperative to carefully
                    assess your financial needs and explore loan options that
                    align with your business goals; this will help ensure you
                    make the best decision for your company&#39;s future.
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
