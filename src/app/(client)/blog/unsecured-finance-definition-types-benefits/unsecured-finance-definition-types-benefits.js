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
import image from "../../../../assets/images/unsecured-finance.jpg";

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
      label:
        "Unsecured Finance: Definition, Types, and How It Works for Businesses",
      path: "",
    },
  ];
  const topics = [
    "Unsecured Finance",
    "Loan Options",
    "Building Business Credit",
    "Training Employees",
  ];
  const headings = [
    {
      id: "0",
      title:
        "Unsecured Finance: Definition, Types, and How It Works for Businesses",
    },
    { id: "1", title: "Key Takeaways" },
    { id: "2", title: "What is Unsecured Finance?" },
    { id: "3", title: "Types of Unsecured Loans" },
    { id: "4", title: "How Unsecured Loans Work" },
    { id: "5", title: "Key Differences Between Unsecured and Secured Loans" },
    { id: "6", title: "How to Apply for Unsecured Loans" },
    { id: "7", title: "Pros and Cons of Unsecured Loans" },
    { id: "8", title: "Frequently Asked Questions (FAQs)" },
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
                  Unsecured Finance: Definition, Types, and How It Works for Businesses
                </section>
                <p className="md:ml-[0px] flex items-center gap-1 ml-10 mb-4 text-base font-medium text-gray-400">
                  <IoIosCalendar fill="gray" className="h-5 w-5" /> 22 September
                  2024
                </p>
                <img
                  src={image.src}
                  className="border rounded-md object-cover w-full h-96"
                />
                <SocialMediaIcons />
                <p className="mb-4">
                  Post COVID, we have witnessed a significant rise in the number
                  of entrepreneurs setting up their own businesses; and to scale
                  business operations, it is essential to have access to
                  capital. One financing option that many businesses consider is
                  unsecured finance. This form of loan can provide immediate
                  financial support without requiring collateral, making it an
                  attractive option for businesses and individuals alike.
                </p>
                <p className="mb-4">
                  However, understanding how unsecured finance works, its types,
                  and how to manage it, is crucial for making informed
                  decisions. Let&#39;s explore unsecured finance in more detail,
                  focusing on its benefits, how it works, and what businesses
                  need to know before applying.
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
                        Unsecured finance offers businesses quick access to
                        funds without collateral, relying instead on the
                        borrower&#39;s creditworthiness, making it ideal for
                        those without significant assets.
                      </li>
                      <li>
                        Types of unsecured loans include personal loans, credit
                        cards, student loans, and business loans, each catering
                        to different financial needs for individuals and
                        businesses.
                      </li>
                      <li>
                        Approval for unsecured loans hinges on credit score and
                        income stability, with higher scores generally leading
                        to better rates and approval chances.
                      </li>
                      <li>
                        Unsecured loans tend to have higher interest rates
                        compared to secured loans due to the increased risk for
                        lenders, but they offer flexibility and faster
                        approvals.
                      </li>
                      <li>
                        Businesses should weigh the pros and cons of unsecured
                        finance, as it offers flexibility and no asset risk but
                        comes with higher costs and strict credit requirements.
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
                      What is Unsecured Finance?
                    </h2>
                    <p className="mb-4">
                      Unsecured finance is a loan or credit that doesn&#39;t
                      need collateral, meaning you don&#39;t have to offer
                      assets like a house or car. Instead, approval depends on
                      your credit score, and if you default, the lender may
                      pursue legal action to recover funds.
                    </p>

                    <p className="mb-4">
                      For businesses, unsecured finance is a quick and
                      accessible way to cover expenses, fund growth, or manage
                      cash flow management. It&#39;s a versatile option for
                      companies that may not have significant assets to use as
                      collateral but have strong credit histories or steady
                      revenues; however, it&#39;s a higher risk for lenders and
                      the interest rates on such loans are also higher.
                    </p>
                  </div>
                </section>
                <br />

                <section
                 id="3"
                 ref={(el) =>
                   (sectionRefs.current[sectionRefs.current.length] = el)
                 }
                 className="z-10"
                >
                  <h2 className="text-xl font-semibold mb-3">
                    What are the different Types of Unsecured Loans?
                  </h2>
                  <p>
                    There are various forms of unsecured loans available to both
                    individuals and businesses.
                  </p>

                  <ul className={style.listDisc}>
                    <li>Personal Loans</li>
                    <li>Student Loans</li>
                    <li>Credit Cards</li>
                    <li>Unsecured Business Loans</li>
                  </ul>
                  <h3 className="text-lg font-semibold mb-3">Personal Loans</h3>
                  <p>
                    Often used for personal expenses, personal loans can be a
                    flexible option for business owners who need quick funding
                    for operations, equipment, or unexpected costs. The loan
                    amount and interest rate typically depend on the
                    borrower&#39;s creditworthiness.
                  </p>
                  <br/>
                  <h3 className="text-lg font-semibold mb-3">Student Loans</h3>
                   
                  <p>
                    Designed for educational purposes, student loans are
                    unsecured but come with specific repayment terms based on
                    the borrower&#39;s income and ability to pay.
                  </p>
                  <br/>
                  <h3 className="text-lg font-semibold mb-3">Credit Cards</h3>
                  <p>
                    Business credit cards are a form of unsecured loan where a
                    lender extends credit to the borrower up to a certain limit.
                    Interest is charged on outstanding balances if not paid in
                    full each month. Many businesses use credit cards to manage
                    day-to-day expenses or short-term liquidity needs.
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
                    How do Unsecured Loans Work?
                  </h2>
                  <p className="mb-4">
                    Unsecured loans operate on the premise of trust in the
                    borrower&#39;s ability to repay. Interested in taking the
                    next step?{" "}
                    <a
                      className="text-[#853047] underline font-bold"
                      href="https://finvest.ambit.co/apply/unsecured-business-loan"
                    >
                      Apply for an unsecured loan
                    </a>{" "}
                    and explore how it works for you. Here&#39;s a breakdown of
                    the typical mechanics:
                  </p>
                  <ul className={style.listDisc}>
                    <li>
                      <strong>Approval Process: </strong>
                      Lenders evaluate the borrower&#39;s credit score, income,
                      financial history, and the ability to repay the loan. For
                      businesses, lenders also look at cash flow, financial
                      statements, and the business&#39;s credit profile.
                    </li>
                    <li>
                      <strong>Creditworthiness Criteria: </strong>
                      Since there&#39;s no collateral involved, the borrower&#39;s
                      credit score plays a significant role in the loan approval
                      process. A high credit score signals reliability to the
                      lender, boosting approval chances and lowering interest
                      rates. Learn{" "}
                      <a
                        className="text-[#853047] underline font-bold"
                        href="https://finvest.ambit.co/blog/how-to-improve-cibil-score-quickly-2024-tips"
                      >
                        how to improve your CIBIL score
                      </a>{" "}
                      to strengthen your loan eligibility.
                    </li>
                    <li>
                      <strong>Loan Terms: </strong>
                      Unsecured loans generally have fixed or variable interest
                      rates and repayment periods ranging from a few months to
                      several years. The interest rates on unsecured loans are
                      usually higher than those for secured loans due to the
                      increased risk for lenders.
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
                    Unsecured Loans vs. Secured Loans
                  </h2>
                  <p className="mb-4">
                    It&#39;s essential to understand the key differences between
                    unsecured and{" "}
                    <a
                      className="text-[#853047] underline font-bold"
                      href="https://finvest.ambit.co/secured-business-loan"
                    >
                      secured loans
                    </a>{" "}
                    to make the best financial decisions.
                  </p>

                  <table className="w-full text-left mb-4 border border-black">
                    <thead className="border border-black">
                      <tr className="border border-black w-[50%]">
                        <th className="border border-black p-2 w-[30%]">
                          Aspect
                        </th>
                        <th className="border border-black p-2 w-[30%]">
                          Unsecured Loans
                        </th>
                        <th>Secured Loans</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="border border-black p-2">Collateral</td>
                        <td className="border border-black p-2">
                          No collateral required
                        </td>
                        <td className="border border-black p-2">Requires collateral (e.g., property, equipment)</td>
                      </tr>

                      <tr>
                        <td className="border border-black p-2">
                          Risk to Lender
                        </td>
                        <td className="border border-black p-2">
                          Higher risk, as there is no asset to seize
                        </td>
                        <td className="border border-black p-2">
                          Lower risk, as the lender can seize the collateral
                        </td>
                      </tr>

                      <tr>
                        <td className="border border-black p-2">
                          Interest Rates
                        </td>
                        <td className="border border-black p-2">
                          Generally higher due to higher risk
                        </td>
                        <td className="border border-black p-2">Lower interest rates, as the loan is secured</td>
                      </tr>

                      <tr>
                        <td className="border border-black p-2">
                          Loan Amounts
                        </td>
                        <td className="border border-black p-2">
                          May be smaller than secured loans
                        </td>
                        <td className="border border-black p-2">
                          Can be larger, depending on the value of collateral
                        </td>
                      </tr>

                      <tr>
                        <td className="border border-black p-2">
                          Approval Criteria
                        </td>
                        <td className="border border-black p-2">
                          Based on credit score, income, and credit history
                        </td>
                        <td className="border border-black p-2">
                          Based on the value of the collateral and credit score
                        </td>
                      </tr>

                      <tr>
                        <td className="border border-black p-2">
                          Consequences of Default
                        </td>
                        <td className="border border-black p-2">
                          Legal action; potential damage to credit score
                        </td>
                        <td className="border border-black p-2">Loss of the asset used as collateral</td>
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
                    How to Apply for an Unsecured Loan?
                  </h2>
                  <p className="mb-4">
                    The process of applying for an unsecured loan varies
                    slightly between lenders, but the general steps include:
                  </p>

                  <ol className={style.listDecimal}>
                    <li>
                      <strong>Check Your Credit Score: </strong>
                      Before applying, ensure your credit score is high enough
                      to qualify for favorable loan terms. A score above 650 is
                      generally considered good, but this can vary depending on
                      the lender.
                    </li>
                    <li>
                      <strong>Gather Financial Documents: </strong>
                      You will need to provide proof of income, such as tax
                      returns, business financial statements, and bank
                      statements. This helps lenders assess your ability to
                      repay the loan.
                    </li>
                    <li>
                      <strong>Choose the Right Lender: </strong>
                      Compare lenders based on interest rates, repayment terms,
                      and the overall loan amount. It&#39;s crucial to find a
                      lender who offers favorable terms for your business needs.
                    </li>
                    <li>
                      <strong>Submit the Application: </strong>
                      You can apply online or in person. Make sure to fill out
                      the application form accurately and provide all the
                      necessary documents.
                    </li>
                    <li>
                      <strong>Wait for Approval: </strong>
                      Lenders will review your application, credit history, and
                      financial documents before deciding. This process can take
                      anywhere from a few days to several weeks.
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
                    What are the Pros and Cons of Unsecured Loans?
                  </h2>
                  <p className="mb-4">
                    Understanding the advantages and disadvantages of unsecured
                    loans can help businesses make informed decisions. Below is
                    a summary:
                  </p>

                  <h3 className="text-xl font-semibold mb-3">Pros</h3>
                  <ul className={style.listDisc}>
                    <li>
                      <strong>No Collateral Required: </strong>
                      You don&#39;t need to put your assets at risk, making it
                      less stressful for business owners who may lack
                      substantial assets.
                    </li>
                    <li>
                      <strong>Faster Approval Process:</strong> Since no
                      collateral needs to be evaluated, the approval process is
                      generally quicker than for secured loans.
                    </li>
                    <li>
                      <strong>Flexibility: </strong>
                      Unsecured loans can be used for various purposes, from
                      managing cash flow to expanding operations.
                    </li>
                  </ul>
                  <h3 className="text-xl font-semibold mb-3">Cons</h3>

                  <ul className={style.listDisc}>
                    <li>
                      <strong>No Collateral Required: </strong>
                      Higher Interest Rates: Due to the increased risk for
                      lenders, unsecured loans often come with higher interest
                      rates compared to secured loans.
                    </li>
                    <li>
                      <strong>Faster Approval Process:</strong> Since no
                      collateral needs to be evaluated, the approval process is
                      generally quicker than for secured loans.
                    </li>
                    <li>
                      <strong>Flexibility: </strong>
                      Unsecured loans can be used for various purposes, from
                      managing cash flow to expanding operations.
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
                    Frequently Asked Questions (FAQs)
                  </h2>
                  <br/>
                    <h3 className="text-xl font-semibold mb-3">
                        What is the difference between secured and unsecured
                        business loans?
                      </h3>
                      Secured loans require collateral and typically offer lower
                      interest rates, while unsecured loans do not require
                      collateral but come with higher interest rates.
                    <h3 className="text-xl font-semibold mb-3">
                        What is the most common type of business loan?
                      </h3>
                      Term loans are the most common type, providing a lump sum
                      that is repaid over a fixed period with interest.
                    <h3 className="text-xl font-semibold mb-3">What are the three main types of loans? </h3>
                      The three main types of loans are secured loans, unsecured
                      loans, and government-backed loans, each serving different
                      business needs and risk profiles.
                    <h3 className="text-xl font-semibold mb-3">
                        Which type of loan is best for a startup?{" "}
                      </h3>
                      Startup loans or unsecured business loans are ideal for
                      new businesses due to their flexible terms and minimal
                      collateral requirements.
                    <h3 className="text-xl font-semibold mb-3">
                        How can I improve my eligibility for a business loan?
                      </h3>{" "}
                      Maintaining a good credit score, ensuring consistent
                      business performance, and providing detailed financial
                      documentation can improve eligibility.
                    <h3 className="text-xl font-semibold mb-3">
                        Are government schemes beneficial for small businesses?
                      </h3>{" "}
                      Yes, government schemes often offer subsidized interest
                      rates, easier eligibility criteria, and additional
                      support, making them beneficial for small businesses.
                    <h3 className="text-xl font-semibold mb-3">
                        What is the advantage of using a letter of credit in
                        international trade?
                      </h3>{" "}
                      Letters of credit reduce the risk of non-payment, ensuring
                      that sellers receive payment on time, thus facilitating
                      smoother international transactions.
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
