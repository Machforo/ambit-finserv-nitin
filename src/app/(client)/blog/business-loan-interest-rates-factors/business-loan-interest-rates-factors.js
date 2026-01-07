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
import image from "../../../../assets/images/new-int.jpeg";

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
      label: "Key Elements Influencing Business Loan Interest Rates in 2024",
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
      title: "Understanding Business Loan Interest Rates",
    },
    { id: "1", title: "Key Takeaways" },
    {
      id: "3",
      title: "External Factors Influencing Business Loan Interest Rates",
    },
    {
      id: "4",
      title: "Industry Type and Sector",
    },
    {
      id: "5",
      title: "Geographic Location and Local Infrastructure",
    },
    { id: "6", title: "Market Size and Competition" },
    { id: "7", title: "Regulatory Environment and Compliance" },
    {
      id: "8",
      title: "Individual Factors Influencing Business Loan Interest Rates",
    },
    { id: "9", title: "Credit Score and Loan Approval" },
    { id: "10", title: "Repayment Track Record" },
    { id: "11", title: "Statutory Liability Payments" },
    { id: "12", title: "Financial History of the Business" },
    { id: "13", title: "Secured vs Unsecured Business Loans" },
    {
      id: "14",
      title: "Additional Considerations: Loan Objectives, Fees, and Terms",
    },
    { id: "15", title: "Conclusion" },
    { id: "16", title: "Frequently Asked Questions (FAQs)" },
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
                    Key Elements Influencing Business Loan Interest Rates in 2024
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
                <p className="my-4">
                  When setting up or expanding a business, securing funds is
                  crucial for various needs such as working capital, expansion,
                  technology investments, or launching new verticals. Business
                  loans are a common financing option, and understanding
                  business loan interest rates is essential, as they
                  significantly affect your repayment ability. Additionally,
                  knowing your eligibility for a business loan is also
                  important, as it impacts the interest rate of your business
                  loan.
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
                        Sector and Type of Business Matter: Interest rates vary
                        by industry. For example, IT consultancy often gets
                        lower rates compared to manufacturing due to perceived
                        risk differences.
                      </li>
                      <li>
                        Location Impacts Rates: Businesses in areas with better
                        financial infrastructure, like cities, usually get lower
                        interest rates compared to those in rural areas.
                      </li>
                      <li>
                        Credit Score is Crucial: A higher credit score can
                        secure low interest business loans. For instance, a
                        business with a high CIBIL score may get a loan at 9%,
                        while a lower score might mean 12%.
                      </li>
                      <li>
                        Collateral Lowers Rates: The interest rate for business
                        loans with collateral is lower compared to the interest
                        rate for unsecured business loans. For example, a
                        secured business loan might have an interest rate of 7%,
                        while an unsecured loan could be at 13%.
                      </li>
                      <li>
                        Watch Out for Extra Costs: Be aware of additional fees
                        like processing fees, prepayment penalties, or late
                        payment fees, as these can increase the total cost of
                        your business loan.
                      </li>
                    </ul>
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
                    Understanding Business Loan Interest Rates: Key Factors and
                    Examples
                  </h2>
                  <p className="mb-4">
                    Business loan interest rates might seem confusing, but it&#39;s
                    important to know how they work to make smart financial
                    choices. In this blog, we&#39;ll explain the key things that
                    affect these rates, like the state of the economy and your
                    credit score. Whether you&#39;re running a small business or a
                    bigger company, understanding how your industry, location,
                    and loan type influence interest rates can help you get a
                    better deal. Keep reading for simple examples and tips that
                    could save you money on your next business loan.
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
                    External Factors Influencing Business Loan Interest Rates
                  </h2>
                  <br/>
                  <h3 className="text-xl font-semibold mb-3">
                    1. Business Sector & Type
                  </h3>
                  <p className="mb-4">
                    Interest rates can vary significantly based on the sector
                    your business operates in. For instance, service-based
                    industries like IT and consulting often have lower capital
                    requirements and are considered lower risk.
                    <br />
                    Let&#39;s understand this through an example: an IT
                    consultancy in India might be offered a loan at an interest
                    rate of 10% per annum, while a manufacturing unit, due to
                    higher capital risks, might face an interest rate of 12%.
                    For a loan amount of ₹50 lakh, the annual interest for the
                    IT consultancy would be ₹5 lakh, compared to ₹6 lakh for the
                    manufacturing unit.
                  </p>
                </section>
                <br />
                <section
                  id="5"
                  ref={(el) =>
                    (sectionRefs.current[sectionRefs.current.length] = el)
                  }
                >
                  <h3 className="text-xl font-semibold mb-3">
                    2. Geographic Environment and Local Infrastructure
                  </h3>
                  <p className="mb-4">
                    The location of your business can impact the interest rates
                    offered by lenders.
                    <br />
                    For Example, a business in Mumbai might secure a loan at
                    9.5% due to better financial infrastructure, whereas a
                    similar business in a rural area might get a loan at 11%.
                    For a ₹30 lakh loan, the annual interest difference would be
                    ₹45,000.
                  </p>
                </section>
                <br />
                <section
                  id="6"
                  ref={(el) =>
                    (sectionRefs.current[sectionRefs.current.length] = el)
                  }
                >
                  <h3 className="text-xl font-semibold mb-3">
                    3. Market Size and Competition
                  </h3>
                  <p className="mb-4">
                    The market size and competition level can influence the
                    perceived risk by lenders.
                    <br />A retail store in a large urban market may receive an
                    interest rate of 10%, while a niche business in a smaller
                    town might get a rate of 12%. On a ₹20 lakh loan, the
                    difference in annual interest would be ₹40,000.
                  </p>
                </section>
                <br />
                <section
                  id="7"
                  ref={(el) =>
                    (sectionRefs.current[sectionRefs.current.length] = el)
                  }
                >
                  <h3 className="text-xl font-semibold mb-3">
                    4. Regulatory Environment
                  </h3>
                  <p className="mb-4">
                    Industries with stringent regulations may face higher
                    compliance costs and risks.
                    <br />A pharmaceutical company might face a loan interest
                    rate of 11% due to regulatory scrutiny, compared to 9% for a
                    less regulated industry. For a ₹40 lakh loan, this
                    difference amounts to ₹80,000 annually.
                  </p>
                  <h3 className="text-xl font-semibold mb-3">
                    Benchmark Calculation
                  </h3>
                  <p className="mb-4">
                    Interest rates for business loans are often linked to
                    benchmark rates set by central banks or interbank rates. The
                    repo rate, set by the central bank, affects lending rates:
                    higher repo rates usually lead to higher loan interest
                    rates. Similarly, benchmarks like MIBOR and LIBOR, which are
                    the rates at which banks lend to each other, also influence
                    loan rates for customers. Regulators may add risk weights to
                    loans, increasing interest rates for riskier loans to offset
                    potential losses.
                    <br />
                    <br />
                    <strong>Example:</strong> If the RBI increases the Repo Rate
                    from 4% to 5%, banks might raise loan interest rates from
                    10% to 11%. For a ₹50 lakh loan, this translates to an
                    additional ₹50,000 in annual interest payments.
                  </p>
                </section>
                <br/>
                <section
                  id="8"
                  ref={(el) =>
                    (sectionRefs.current[sectionRefs.current.length] = el)
                  }
                >
                  <h2 className="text-xl font-semibold mb-3">
                    Individual Factors Influencing Business Loan Interest Rates
                  </h2>
                </section>
                <br />
                <section  id="9"
                  ref={(el) =>
                    (sectionRefs.current[sectionRefs.current.length] = el)
                  }>
                  <h3 className="text-xl font-semibold mb-3">1. Credit Score</h3>
                  <p className="mb-4">
                    A business&#39;s credit score reflects its creditworthiness and
                    influences the interest rates offered. A business with a
                    CIBIL score of 800 might secure a loan at 9%, while a
                    business with a score of 650 could face a rate of 12%. For a
                    ₹25 lakh loan, this difference means paying ₹75,000 more
                    annually in interest.
                  </p>
                </section>
                <br/>
                <section
                  id="10"
                  ref={(el) =>
                    (sectionRefs.current[sectionRefs.current.length] = el)
                  }
                >
                  <h3 className="text-xl font-semibold mb-3">
                    2. Repayment Track Record
                  </h3>
                  <p className="mb-4">
                    Lenders look at your past repayment history to assess
                    reliability.
                    <br />A business with a clean repayment history might get an
                    interest rate of 8.5%, whereas a business with past defaults
                    might get a rate of 12%. On a ₹15 lakh loan, this difference
                    results in an additional ₹52,500 in annual interest.
                  </p>
                </section>
                <br />
                <section
                  id="11"
                  ref={(el) =>
                    (sectionRefs.current[sectionRefs.current.length] = el)
                  }
                >
                  <h3 className="text-xl font-semibold mb-3">
                    3. Statutory Liability Payments
                  </h3>
                  <p className="mb-4">
                    Timely payment of taxes and other statutory liabilities
                    demonstrates financial health.
                    <br />
                    Businesses regularly paying GST and taxes may secure a loan
                    at 9.5%, compared to 11% for those with a history of
                    defaults. For a ₹35 lakh loan, this difference amounts to
                    ₹52,500 annually.
                  </p>
                </section>
                <br />
                <section
                  id="12"
                  ref={(el) =>
                    (sectionRefs.current[sectionRefs.current.length] = el)
                  }
                >
                  <h3 className="text-xl font-semibold mb-3">
                    4. Financial History
                  </h3>
                  <p className="mb-4">
                    Lenders assess the financial stability and growth potential
                    of a business.
                    <br />A business with consistent revenue growth might secure
                    a loan at 8%, while one with erratic finances could face a
                    rate of 11%. For a ₹40 lakh loan, this means a difference of
                    ₹1.2 lakh in annual interest.
                  </p>
                </section>
                <br />
                <section
                  id="13"
                  ref={(el) =>
                    (sectionRefs.current[sectionRefs.current.length] = el)
                  }
                >
                  <h3 className="text-xl font-semibold mb-3">
                    5. Type of Business Loan - Unsecured or Secured Business
                    Loan
                  </h3>
                  <p className="mb-4">
                    The presence of collateral can significantly influence loan
                    terms. A secured business loan with collateral might have an
                    interest rate of 7%, compared to 13% for an unsecured
                    business loan. For a ₹50 lakh loan, the difference in annual
                    interest payments is ₹3 lakh.
                  </p>
                </section>

                <br />
                <section
                  id="14"
                  ref={(el) =>
                    (sectionRefs.current[sectionRefs.current.length] = el)
                  }
                >
                  <h2 className="text-xl font-semibold mb-3">
                    Additional Considerations
                  </h2>
                  <p className="mb-4">
                    <strong>Loan Objective and Terms: </strong> Clearly define
                    the purpose of the loan and negotiate terms that suit your
                    financial needs and repayment capacity.
                  </p>
                  <p className="mb-4">
                    <strong>Fees and Charges: </strong>Watch out for extra costs
                    like processing fees, prepayment penalties, or late payment
                    fees, which can affect the total cost of the loan.
                  </p>
                </section>
                <br />
                <section
                  id="15"
                  ref={(el) =>
                    (sectionRefs.current[sectionRefs.current.length] = el)
                  }
                >
                  <h2 className="text-xl font-semibold mb-3">Conclusion</h2>
                  <p className="mb-4">
                    Understanding the different things that affect business loan
                    interest rates can help you make smart money decisions. For
                    accurate and detailed information, always check reliable
                    sources like the Reserve Bank of India, financial
                    institutions, or talk to a financial advisor. Knowing these
                    factors well will help you get the best terms for your
                    business loan, ensuring your business&#39;s long-term
                    success and financial stability.
                  </p>
                </section>
                <br />

                <section
                  id="16"
                  ref={(el) =>
                    (sectionRefs.current[sectionRefs.current.length] = el)
                  }
                >
                  <h2 className="text-2xl font-semibold mb-3">
                    Frequently Asked Questions
                  </h2>

                  <ul className={style.listDisc}>
                    <li>
                      <strong>
                        What factors influence business loan interest rates?
                      </strong>
                      <br />
                      Business loan interest rates depend on things like the
                      type of business, your credit score, whether you provide
                      something valuable (collateral) to secure the loan, where
                      your business is located, and how the market is doing.
                    </li>
                    <li>
                      <strong>
                        How does a business&#39;s credit score affect loan
                        interest rates?
                      </strong>
                      <br />
                      If a business has a high credit score, it shows the bank
                      that the business is good at paying back money, so the
                      bank charges a lower interest rate. A low credit score
                      means the business might not always pay back on time, so
                      the bank charges a higher rate.
                    </li>
                    <li>
                      <strong>
                        What is the difference between secured and unsecured
                        business loan interest rates?
                      </strong>
                      <br />A secured loan means the business gives something
                      valuable, like property or equipment, to the bank as a
                      guarantee. Because of this, the interest rate is lower. An
                      unsecured loan doesn&#39;t have any guarantees, so the
                      interest rate is higher.
                    </li>
                    <li>
                      <strong>
                        Does location impact business loan interest rates?
                      </strong>
                      <br />
                      Yes, businesses in big cities often get lower interest
                      rates because there are more banks and financial services
                      available. Businesses in small towns or rural areas might
                      get higher rates because it&#39;s riskier for banks to
                      lend money there.
                    </li>
                    <li>
                      <strong>
                        Why do different industries face different business loan
                        interest rates?
                      </strong>
                      <br />
                      Some businesses, like technology companies, are seen as
                      safer by banks, so they get lower interest rates.
                      Businesses like manufacturing, which might need a lot of
                      money and have more risks, get higher interest rates.
                    </li>
                    <li>
                      <strong>
                        How does collateral affect business loan interest rates?
                      </strong>
                      <br />
                      Collateral is something valuable you offer to the bank to
                      get the loan. If you provide collateral, the bank feels
                      safer, so they give you a lower interest rate. Without
                      collateral, the bank charges more interest because
                      it&#39;s riskier for them.
                    </li>
                    <li>
                      <strong>
                        Can a business&#39;s financial history influence loan
                        interest rates?
                      </strong>
                      <br />
                      Yes, if a business has been earning money regularly and
                      paying back loans on time, the bank will give a lower
                      interest rate. If the business has struggled or missed
                      payments before, the bank will charge more interest.
                    </li>
                    <li>
                      <strong>
                        What are the hidden costs associated with business
                        loans?
                      </strong>
                      <br />
                      Hidden costs include extra fees that you might not notice
                      at first, like fees for processing the loan, fees if you
                      want to pay the loan back early, or fees if you make a
                      late payment.
                    </li>
                    <li>
                      <strong>
                        How does the economy affect business loan interest
                        rates?
                      </strong>
                      <br />
                      When the economy is doing well, interest rates might be
                      lower. If the economy is struggling, banks charge higher
                      interest rates because they want to make sure they
                      don&#39;t lose money.
                    </li>
                    <li>
                      <strong>
                        What should businesses consider when choosing between
                        loan terms?
                      </strong>
                      <br />
                      When choosing loan terms, businesses should think about
                      how much money they need, how quickly they can pay it
                      back, the interest rate, and what they will use the loan
                      for.
                    </li>
                  </ul>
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
