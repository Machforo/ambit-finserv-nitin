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
import image from "../../../../assets/images/sec.jpeg";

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
      label: "Types of Business Loans: Secured vs. Unsecured",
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
      title: "Types of Business Loans: Secured vs. Unsecured",
    },
    { id: "1", title: "Types of Business Loans in India" },
    { id: "3", title: "Types of Secured Business Loans" },
    { id: "4", title: "Types of Unsecured Business Loans" },
    { id: "5", title: "What is a secured business loan?" },
    { id: "6", title: "What is an unsecured business loan?" },
    { id: "7", title: "Frequently Asked Questions (FAQs)" },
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
                 <h1> Types of Business Loans: Secured vs. Unsecured</h1>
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
                  Business loans are essential for the growth and sustainability
                  of both startups and established companies, providing the
                  necessary capital for various business objectives such as
                  launching new ventures, expanding operations, purchasing
                  equipment, hiring, and managing operational costs. External
                  funding is often crucial for businesses to seize
                  opportunities, pursue goals, navigate financial challenges,
                  and scale operations. Understanding the different types of
                  business loans and their benefits is key to making informed
                  financial decisions.
                </p>
                <div className="relative w-full p-4 pb-2  ">
                    <div className="absolute bottom-0 right-0 w-1/3 h-14 border-r-2 border-b-2 border-r-[#F30402] border-b-[#F30402]"></div>
                    <div className="absolute top-0 left-0 w-1/3 h-14 bg-transparent border-l-2 border-l-[#F30402] border-t-2 border-t-[#F30402]"></div>
                    <h2 className="text-2xl font-semibold mb-3">
                      Key Takeaways
                    </h2>
                    <ul className={style.listDisc}>
                      <li>
                      Business loans in India are broadly categorised into secured and unsecured business loans.
                      </li>
                      <li>
                      Secured business loans require collateral like property or equipment, offering lower interest rates and longer tenures.
                      </li>
                      <li>
                      Unsecured business loans don&#39;t need collateral but have higher interest rates and strict approval criteria.
                      </li>
                      <li>
                      Types of secured loans include term loans, equipment finance, loans against property, and cash credit, among others.

                      </li>
                      <li>
                      Unsecured loans like working capital loans and startup loans provide quick access to funds but rely on the borrower&#39;s credit score and bank statement.
                      </li>
                    </ul>
                  </div>

                <section
                  id="1"
                  ref={(el) =>
                    (sectionRefs.current[sectionRefs.current.length] = el)
                  }
                  className="z-10"
                >
                  <div className="relative w-full p-4 pb-2  ">
                    <h2 className="text-2xl font-semibold mb-3">
                      Types of Business Loans in India
                    </h2>
                    <p>
                      Business loans are broadly categorized into secured and
                      unsecured loans, each catering to different needs with
                      specific advantages and conditions. We will discuss the
                      types of loans in India in two categories.
                      <ol className={style.listDisc}>
                        <li>Secured Business Loans</li>
                        <li>Unsecured Business Loans</li>
                      </ol>
                    </p>
                  </div>
                </section>
                <br />

                <section
                  id="3"
                  ref={(el) =>
                    (sectionRefs.current[sectionRefs.current.length] = el)
                  }
                >
                  <h2 className="text-xl font-semibold mb-3">
                    Types of Secured Business Loans
                  </h2>
                  <ul className={style.listDisc}>
                    <li>Term Loans</li>
                    <li>Equipment Finance</li>
                    <li>Business Loan Against Property</li>
                    <li>Gold Loan</li>
                    <li>Project Loans</li>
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
                    Types of Unsecured Business Loans
                  </h2>
                  <ul className={style.listDisc}>
                    <li>Working Capital Loan</li>
                    <li>Cash Credit </li>
                    <li>Overdraft Facility</li>
                    <li>Letter of Credit</li>
                    <li>Factoring</li>
                    <li>Startup Loans</li>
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
                    What is a secured business loan?
                  </h2>
                  <p className="mb-4">
                    Secured business loans are loans that require collateral,
                    such as real estate, equipment, or other valuable assets.
                    This security allows lenders to offer lower interest rates
                    and favourable terms. Secured business loans are ideal for
                    businesses with valuable assets seeking larger loan amounts
                    or better rates.
                  </p>

                  <ol className={style.listDecimal}>
                    <li>
                      <strong>Term Loans: </strong>
                      These loans provide a lump sum to be repaid over a fixed
                      period with interest, and they can be secured or
                      unsecured. They vary by duration—short-term (up to 1
                      year), intermediate-term (1-3 years), and long-term (over
                      3 years). Longer-term loans usually require collateral.
                    </li>
                    <li>
                      <strong>Equipment Finance: </strong>
                      This loan helps businesses purchase or upgrade machinery
                      and equipment, typically using the equipment as
                      collateral. It preserves working capital and enhances
                      productivity.
                    </li>
                    <li>
                      <strong>Business Loan Against Property: </strong>
                      Businesses use their commercial or residential property as
                      collateral, gaining substantial funding with longer
                      repayment periods and lower interest rates.
                    </li>
                    <li>
                      <strong>Gold Loan: </strong>
                      Borrowers pledge gold to secure immediate funding,
                      benefiting from fast approval, flexible repayment, and
                      lower interest rates.
                    </li>
                    <li>
                      <strong>Project Loans: </strong>
                      Designed for large-scale projects like infrastructure or
                      real estate developments, these loans cover all project
                      phases, from planning to completion.
                    </li>
                    <li>
                      <strong>Loans under Government Schemes: </strong>
                      Government-backed loans support SMEs and startups with
                      favorable terms, lower interest rates, and minimal
                      collateral requirements.
                    </li>
                  </ol>
                </section>
                <br />
                <section
                  id="6"
                  ref={(el) =>
                    (sectionRefs.current[sectionRefs.current.length] = el)
                  }
                >
                  <h2 className="text-xl font-semibold mb-3">
                    What is an unsecured business loan?
                  </h2>
                  <p className="mb-4">
                    Unsecured business loans do not require collateral but are
                    based on the borrower&#39;s creditworthiness and financial
                    history. They usually have higher interest rates and
                    stricter approval criteria but offer quicker access to
                    funds, making them suitable for businesses without
                    significant assets.
                  </p>
                  <ol className={style.listDecimal}>
                    <li>
                      <strong>Working Capital Loan: </strong>
                      Short-term loans that help manage day-to-day operations,
                      such as purchasing inventory, paying employees, and
                      covering other operating expenses.
                    </li>
                    <li>
                      <strong>Cash Credit: </strong>A type of working capital
                      loan allowing businesses to withdraw funds up to a limit,
                      with interest charged only on the amount used. It&#39;s
                      ideal for businesses with seasonal sales or irregular
                      income.
                    </li>
                    <li>
                      <strong>Overdraft Facility: </strong>
                      This allows businesses to withdraw more than they have in
                      their accounts, up to a limit, providing immediate access
                      to funds for short-term needs.
                    </li>
                    <li>
                      <strong>Letter of Credit: </strong>
                      Banks guarantee that a buyer&#39;s payment to a seller
                      will be received on time, which is essential for reducing
                      risks in international transactions.
                    </li>
                    <li>
                      <strong>Factoring: </strong>
                      Businesses sell their accounts receivable (invoices) to a
                      third party at a discount for immediate cash, improving
                      cash flow and reducing collection time.
                    </li>
                    <li>
                      <strong>Startup Loans: </strong>
                      Tailored for new businesses, these loans offer flexible
                      terms and support for early-stage growth, addressing
                      challenges like lack of collateral and limited operating
                      history.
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
                    Frequently Asked Questions (FAQs)
                  </h2>
                  <ol className={style.listDecimal}>
                    <li>
                      <strong>
                        What is the difference between secured and unsecured
                        business loans?
                      </strong>
                      Secured loans require collateral and typically offer lower
                      interest rates, while unsecured loans do not require
                      collateral but come with higher interest rates.
                    </li>
                    <li>
                      <strong>
                        What is the most common type of business loan?
                      </strong>
                      Term loans are the most common type, providing a lump sum
                      that is repaid over a fixed period with interest.
                    </li>
                    <li>
                      <strong>What are the three main types of loans? </strong>
                      The three main types of loans are secured loans, unsecured
                      loans, and government-backed loans, each serving different
                      business needs and risk profiles.
                    </li>
                    <li>
                      <strong>
                        Which type of loan is best for a startup?{" "}
                      </strong>
                      Startup loans or unsecured business loans are ideal for
                      new businesses due to their flexible terms and minimal
                      collateral requirements.
                    </li>
                    <li>
                      <strong>
                        How can I improve my eligibility for a business loan?
                      </strong>{" "}
                      Maintaining a good credit score, ensuring consistent
                      business performance, and providing detailed financial
                      documentation can improve eligibility.
                    </li>
                    <li>
                      <strong>
                        Are government schemes beneficial for small businesses?
                      </strong>{" "}
                      Yes, government schemes often offer subsidized interest
                      rates, easier eligibility criteria, and additional
                      support, making them beneficial for small businesses.
                    </li>
                    <li>
                      <strong>
                        What is the advantage of using a letter of credit in
                        international trade?
                      </strong>{" "}
                      Letters of credit reduce the risk of non-payment, ensuring
                      that sellers receive payment on time, thus facilitating
                      smoother international transactions.
                    </li>
                  </ol>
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
