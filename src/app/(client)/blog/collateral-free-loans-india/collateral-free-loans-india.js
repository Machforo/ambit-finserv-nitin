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
import image from "../../../../assets/images/collat.jpg";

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
      label: "Collateral-Free Loans in India",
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
        "Collateral-Free Loans in India: How to Apply and Grow Your Business",
    },
    { id: "1", title: "Key Takeaways" },
    {
      id: "3",
      title: "What Are Collateral-Free Loans",
    },
    {
      id: "4",
      title: "How Do They Differ From Secured Loans",
    },
    {
      id: "5",
      title: "How important are Collateral-Free Loans in India",
    },
    { id: "6", title: "Different Types of Collateral-Free Loans in India" },
    { id: "7", title: "What are the eligibility criteria for Unsecured loans" },
    {
      id: "8",
      title: "Eligibility Criteria for MSMEs Loans",
    },
    { id: "9", title: "Eligibility for Startups and New Businesses" },
    { id: "10", title: "Application Process for unsecured loans" },
    { id: "11", title: "Documents Are Required for Unsecured loans" },
    { id: "12", title: "Collateral-Free Loan vs. Secured Loans" },
    { id: "13", title: "Frequently Asked Questions (FAQs)" },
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
                    Collateral-Free Loans in India: How to Apply and Grow Your Business
                  </h1>
                </section>
                <p className="md:ml-[0px] flex items-center gap-1 ml-10 mb-4 text-base font-medium text-gray-400">
                  <IoIosCalendar fill="gray" className="h-5 w-5" /> 20 November
                  2024
                </p>
                <img
                  src={image.src}
                  className="border rounded-md object-cover w-full h-96"
                />
                <SocialMediaIcons />
                <p className="my-4">
                  Collateral-free loans in India are a cornerstone of financial
                  empowerment for entrepreneurs, startups, and MSMEs (Micro,
                  Small, and Medium Enterprises). These loans enable businesses
                  to access capital without the burden of pledging assets as
                  collateral, fostering growth, innovation, and economic
                  inclusion.
                </p>
                <p className="my-4">
                  In this guide, we explore everything you need to know about
                  collateral-free loans, including their benefits, eligibility
                  criteria, application process, and government schemes.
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
                        <strong>Risk-Free Financing: </strong>
                        Collateral-free loans allow business owners to access
                        funds without risking personal or business assets,
                        making them a safer option for many entrepreneurs.
                      </li>
                      <li>
                        <strong>Risk-Free Financing: </strong>
                        Promotes Financial Inclusion: These loans enable small
                        businesses and startups, which often lack substantial
                        assets, to tap into the formal credit system, fostering
                        economic growth.{" "}
                      </li>
                      <li>
                        <strong>Government Initiatives: </strong>
                        Several government-backed schemes are in place to
                        support collateral-free loans, providing guarantees to
                        lenders and encouraging them to lend to MSMEs.{" "}
                      </li>
                      <li>
                        <strong>Quick Approval Process: </strong>
                        The application and approval process for collateral-free
                        loans is typically faster than secured loans, allowing
                        businesses to obtain funds promptly.{" "}
                      </li>
                      <li>
                        <strong>Flexible Repayment Options: </strong>
                        Collateral-free loans often come with adaptable
                        repayment schedules, making it easier for businesses to
                        manage cash flow and obligations.{" "}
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
                    What Are Collateral-Free Loans?
                  </h2>
                  <p className="mb-4">
                    A collateral-free loan is a type of unsecured financing
                    where borrowers are not required to pledge any personal or
                    business assets. These loans are primarily granted based on
                    the borrower&#39;s creditworthiness, revenue potential, and
                    financial health.
                  </p>
                  <p className="mb-4">
                    Unlike secured loans, collateral-free loans eliminate the
                    risk of losing property or other valuable assets in case of
                    repayment issues. This makes them a popular choice for MSMEs
                    and startups lacking substantial resources but possessing
                    high growth potential.
                  </p>

                  <p className="mb-4">
                    For instance,{" "}
                    <a
                      href="https://finvest.ambit.co/unsecured-business-loan"
                      className="text-[#853047] underline font-bold"
                    >
                      unsecured business
                    </a>{" "}
                    loan are tailored to meet the unique needs of MSMEs and
                    small businesses without collateral requirements.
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
                    How Do They Differ From Secured Loans?
                  </h2>
                  <p className="mb-4">
                    Collateral-free loans rely on creditworthiness and business
                    potential, whereas secured loans require tangible assets as
                    security, such as property or machinery.
                    <br />
                    If you&#39;re exploring which loan type is best for your
                    needs, check out our detailed guide on{" "}
                    <a
                      href="https://finvest.ambit.co/blog/types-of-business-loans-secured-vs-unsecured"
                      className="text-[#853047] underline font-bold"
                    >
                      Secured and Unsecured Business Loans
                    </a>
                    . It provides a comprehensive comparison of the advantages,
                    risks, and ideal use cases for both options.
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
                    How important are Collateral-Free Loans in India?
                  </h2>
                  <p className="mb-4">
                    In India, the business landscape is driven by Micro, Small,
                    and Medium Enterprises (MSMEs) and startups, which
                    contribute significantly to the country&#39;s economic
                    growth. Despite their contribution, these businesses often
                    face barriers in accessing capital due to the lack of
                    tangible assets for securing loans. This is where
                    collateral-free loans play a pivotal role.
                    {/* <br />
                    For Example, a business in Mumbai might secure a loan at
                    9.5% due to better financial infrastructure, whereas a
                    similar business in a rural area might get a loan at 11%.
                    For a ₹30 lakh loan, the annual interest difference would be
                    ₹45,000. */}
                  </p>
                  <ul className={style.listDecimal}>
                    <li>
                      <strong>Financial Inclusion: </strong>
                      Collateral-free loans promote financial inclusion by
                      enabling businesses with limited resources to access
                      formal credit.
                    </li>

                    <li>
                      <strong>Economic Growth: </strong>
                      They stimulate growth by empowering businesses to expand,
                      innovate, and generate employment.
                    </li>

                    <li>
                      <strong>Government Support: </strong>
                      The Indian government has launched several initiatives to
                      promote collateral-free financing, particularly for MSMEs
                      and startups, thereby fostering entrepreneurship and
                      innovation.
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
                    What Are the Different Types of Collateral-Free Loans
                    Available?
                  </h2>
                  <h3 className="text-lg font-semibold mb-3">
                    1. Unsecured Business Loans
                  </h3>
                  <p className="mb-4">
                    India offers a variety of collateral-free loan options
                    designed to meet the diverse needs of entrepreneurs,
                    startups, and MSMEs. Here&#39;s a breakdown of the most
                    popular options:
                    <br />A retail store in a large urban market may receive an
                    interest rate of 10%, while a niche business in a smaller
                    town might get a rate of 12%. On a ₹20 lakh loan, the
                    difference in annual interest would be ₹40,000.
                  </p>

                  <h3 className="text-lg font-semibold mb-3">2. MSME Loans</h3>
                  <p className="mb-4">
                    Tailored for Micro, Small, and Medium Enterprises, MSME
                    loans support daily operations, equipment purchases, or
                    scaling efforts. These loans are a lifeline for businesses
                    looking to enhance productivity and competitiveness.
                  </p>
                  <h3 className="text-lg font-semibold mb-3">
                    3. Government-Backed Schemes
                  </h3>
                  <p className="mb-4">
                    Several government initiatives provide{" "}
                    <a
                      href="https://www.psbloansin59minutes.com/collateral-free-loan-under-cgtmse-scheme"
                      className="text-[#853047] underline font-bold"
                    >
                      collateral-free loans{" "}
                    </a>
                    to boost entrepreneurship:
                  </p>
                  <ul className={style.listDisc}>
                    <li>
                      <strong>Pradhan Mantri Mudra Yojana (PMMY): </strong>
                      Offers loans in three categories (Shishu, Kishor, and
                      Tarun) to support businesses at different stages.
                    </li>
                    <li>
                      <strong>CGTMSE: </strong>
                      Provides credit guarantees on loans for MSMEs, ensuring
                      financial inclusion.
                    </li>
                    <li>
                      <strong>Stand-Up India Scheme: </strong>
                      Focuses on empowering women and SC/ST entrepreneurs to
                      establish greenfield enterprises.
                    </li>
                  </ul>
                  {/* <p className="mb-4">
                    Looking for a reliable option?{" "}
                    <a className="text-[#853047] underline font-bold">
                      Apply now for a Collateral-Free Loan
                    </a>{" "}
                    to unlock growth opportunities for your business.
                  </p> */}
                </section>
                <br />
                <section
                  id="7"
                  ref={(el) =>
                    (sectionRefs.current[sectionRefs.current.length] = el)
                  }
                >
                  <h2 className="text-xl font-semibold mb-3">
                    What are the eligibility criteria for Unsecured loans?
                  </h2>
                  <p className="mb-4">
                    To qualify for a collateral-free loan, businesses must meet
                    certain basic eligibility criteria.
                  </p>
                  <ul className={style.listDecimal}>
                    <li>
                      <strong>Credit Score: </strong>A strong credit history is
                      crucial, as it helps lenders assess the borrower&#39;s
                      ability to repay.
                    </li>
                    <li>
                      <strong>Business History: </strong>
                      Established businesses with consistent revenue streams are
                      more likely to secure a loan.
                    </li>
                    <li>
                      <strong>Annual Turnover: </strong>
                      Lenders often look at the business&#39;s financial
                      performance, including revenue and profits.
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
                    Eligibility Criteria for MSMEs
                  </h2>
                  <p>
                    MSMEs are a cornerstone of India&#39;s economy, driving
                    innovation and employment. To support their financial
                    growth, specific eligibility criteria have been established
                    for businesses seeking collateral-free loans:
                  </p>
                  <ul className={style.listDecimal}>
                    <li>
                      <strong>Business Size: </strong>
                      MSMEs are classified based on their investment in
                      equipment and annual turnover, as per the MSME Act.
                    </li>
                    <li>
                      <strong>Ownership Structure: </strong>
                      The business must be registered with recognized government
                      authorities, such as the Ministry of Micro, Small & Medium
                      Enterprises
                    </li>
                    <li>
                      <strong>Compliance: </strong>
                      Proper tax filings, financial statements, and adherence to
                      regulatory requirements are necessary.
                    </li>
                  </ul>
                  <p className="mb-4">
                    Looking to grow your MSME?{" "}
                    <a
                      href="https://finvest.ambit.co/apply/unsecured-business-loan"
                      className="text-[#853047] underline font-bold"
                    >
                      Apply for unsecured loans
                    </a>{" "}
                    with minimal documentation and a simplified process,
                    designed to help businesses scale effectively.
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
                    Eligibility for Startups and New Businesses
                  </h2>
                  <p className="mb-4">
                    Startups, especially those without a proven track record,
                    often face challenges in securing finance. However,
                    collateral-free loans can be an excellent option. Some key
                    criteria include:
                  </p>
                  <ul className={style.listDecimal}>
                    <li>
                      <strong>Business Plan: </strong>A strong business model,
                      backed by a strategic short, medium and long-term plan,
                      improves the chances of loan approval.
                    </li>
                    <li>
                      <strong>Revenue Potential: </strong>
                      Startups with high growth potential and market demand are
                      more likely to qualify.
                    </li>
                    <li>
                      <strong>Government Schemes: </strong>
                      Initiatives like Startup India also support startups with
                      easier access to collateral-free loans.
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
                    What is the Application Process for Collateral-Free Loans?
                  </h2>
                  <p className="mb-4">
                    Applying for a collateral-free loan is a straightforward
                    process. Follow these steps to secure funding quickly:
                  </p>
                  <ul className={style.listDecimal}>
                    <li>
                      <strong>Identify Loan Type: </strong>
                      Assess your business needs and determine whether you
                      require an MSME loan, working capital loan, or an
                      unsecured business loan.
                    </li>
                    <li>
                      <strong>Research Lenders: </strong>
                      Compare lenders based on interest rates, loan terms, and
                      eligibility requirements to find the best fit for your
                      business.
                    </li>
                    <li>
                      <strong>Complete the Application Form: </strong>
                      Provide accurate details in the loan application,
                      available through both online and offline channels.
                    </li>
                    <li>
                      <strong>Submit Required Documentation: </strong>
                      Ensure all necessary documents, such as identity proof and
                      financial records, are ready.
                    </li>
                    <li>
                      <strong>Await Approval: </strong>
                      Once submitted, lenders will review your application and
                      process the loan within a few days, especially if done
                      online.
                    </li>
                  </ul>
                </section>
                <br />
                <section
                  id="11"
                  ref={(el) =>
                    (sectionRefs.current[sectionRefs.current.length] = el)
                  }
                >
                  <h2 className="text-xl font-semibold mb-3">
                    What Documents Are Required for Unsecured loans?
                  </h2>
                  <p className="mb-4">
                    To apply, you typically need to provide the following
                    documents. You can also check your unsecured business loan
                    eligibility easily with our{" "}
                    <a
                      className="text-[#853047] underline font-bold"
                      href="https://finvest.ambit.co/unsecured-business-loan"
                    >
                      Eligibility Calculator.
                    </a>
                  </p>
                  <ul className={style.listDisc}>
                    <li>
                      <strong>Identity Proof: </strong>
                      PAN card, Aadhaar card, or similar.
                    </li>
                    <li>
                      <strong>Business Registration: </strong>
                      Documents proving incorporation or registration.
                    </li>
                    <li>
                      <strong>Financial Statements: </strong>
                      Balance sheet, profit and loss statement, and bank
                      statements.
                    </li>
                    <li>
                      <strong>Tax Filings: </strong>
                      Past income tax returns (ITRs).
                    </li>
                    <p className="mb-4">
                      Ensuring accurate and complete documentation helps speed
                      up the approval process.
                    </p>
                  </ul>
                </section>
                <br />
                <section
                  id="12"
                  ref={(el) =>
                    (sectionRefs.current[sectionRefs.current.length] = el)
                  }
                >
                  <h2 className="text-xl font-semibold mb-3">
                    How Long Does It Take to Get Approved?
                  </h2>
                  <p className="mb-4">
                    Collateral-free loans often have faster processing times
                    compared to secured loans. With digital applications, funds
                    can be disbursed within a few days, giving businesses timely
                    access to essential capital.
                  </p>
                </section>
                <br />
                <section
                  id="13"
                  ref={(el) =>
                    (sectionRefs.current[sectionRefs.current.length] = el)
                  }
                >
                  <h2 className="text-xl font-semibold mb-3">
                    What are the benefits of Unsecured loans?
                  </h2>
                  <ul className={style.listDisc}>
                    <li>
                      <strong>No Asset Requirement: </strong>
                      Borrowers don&#39;t need to pledge any assets, reducing
                      the risk of losing personal or business property in case
                      of non-repayment.
                    </li>
                    <li>
                      <strong>Accessibility for Small Businesses: </strong>
                      These loans are accessible to MSMEs and startups that lack
                      substantial assets but have strong business potential.
                    </li>
                    <li>
                      <strong>Flexible Repayment Options: </strong>
                      Many collateral-free loans come with flexible repayment
                      schedules, making them easier for businesses to manage
                      their cash flow.
                    </li>
                    <li>
                      <strong>Boosting Financial Inclusion: </strong>
                      Collateral-free loans contribute to financial inclusion by
                      allowing underserved businesses to participate in the
                      formal credit system.
                    </li>
                  </ul>
                </section>

                <br />
                <section
                  id="14"
                  ref={(el) =>
                    (sectionRefs.current[sectionRefs.current.length] = el)
                  }
                >
                  <h2 className="text-xl font-semibold mb-3">
                    Collateral-Free Loan vs. Secured Loans
                  </h2>
                  <table className="table-auto w-full mb-4 border-collapse">
                    <thead>
                      <tr className="">
                        <th className="p-2 border">Feature</th>
                        <th className="p-2 border">Collateral-Free Loans</th>
                        <th className="p-2 border">Secured Loans</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="">
                        <td className="p-4 border">Collateral</td>
                        <td className="p-4 border">Not Required</td>
                        <td className="p-4 border">Required</td>
                      </tr>
                      <tr className="">
                        <td className="p-4 border">Risk</td>
                        <td className="p-4 border">Higher risk for lenders</td>
                        <td className="p-4 border">Lower risk for lenders</td>
                      </tr>

                      <tr className="">
                        <td className="p-4 border">Loan Amount</td>
                        <td className="p-4 border">Generally lower</td>
                        <td className="p-4 border">Higher</td>
                      </tr>

                      <tr className="">
                        <td className="p-4 border">Interest Rates</td>
                        <td className="p-4 border">Higher</td>
                        <td className="p-4 border">Lower</td>
                      </tr>
                    </tbody>
                  </table>
                  <p className="mb-4">
                    Find out which option suits your needs best in our
                    comprehensive guide on{" "}
                    <a href="https://finvest.ambit.co/blog/types-of-business-loans-in-india" className="text-[#853047] underline font-bold">
                      Types of Business Loans in India.
                    </a>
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
                    Frequently Asked Questions (FAQs)
                  </h2>
                  <br />
                  <h3>
                    <strong>
                      What are the interest rates for collateral-free loans?
                    </strong>
                  </h3>
                  Interest rates vary based on the lender and borrower&#39;s
                  profile but are generally higher than secured loans.
                  <br />
                  <br />
                  <h3>
                    <strong>
                      Can a startup apply for a collateral-free loan?
                    </strong>
                  </h3>
                  Yes, startups can apply, especially if they have a strong
                  business plan and growth potential.
                  <br />
                  <br />
                  <h3>
                    <strong>
                      How does the government support collateral-free loans?
                    </strong>
                  </h3>
                  Government schemes like{" "}
                  <a
                    className="text-[#853047] underline font-bold"
                    href="https://www.mudra.org.in/"
                  >
                    PMMY
                  </a>{" "}
                  and{" "}
                  <a
                    className="text-[#853047] underline font-bold"
                    href="https://www.cgtmse.in/"
                  >
                    CGTMSE
                  </a>{" "}
                  offer guarantees on loans for MSMEs, reducing risk for
                  lenders.
                  <br />
                  <br />
                  <h3>
                    <strong>
                      What happens if I default on a collateral-free loan?
                    </strong>
                  </h3>
                  Defaulting could lead to legal actions, and it negatively
                  impacts your credit score.
                  <br />
                  <br />
                  <h3>
                    <strong>
                      Are there any hidden fees associated with collateral-free
                      loans?
                    </strong>
                  </h3>
                  Ensure you understand all fees before applying.
                  <br />
                  <br />
                  <h3>
                    <strong>
                      How can Ambit Finvest help me get a collateral-free loan?
                    </strong>
                  </h3>
                  Ambit Finvest offers personalized support, from application to
                  disbursement, ensuring a hassle-free experience for business
                  owners.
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
