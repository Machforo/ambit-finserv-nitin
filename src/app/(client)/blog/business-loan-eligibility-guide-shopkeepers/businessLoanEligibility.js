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
import image from "../../../../assets/images/LoanEligibility.png";

export default function BusinessLoanEligibilityBlogPage() {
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
      title: "Document Required for Unsecured Business loan",
      link: "/unsecured-business-loan",
    },
  ];

  const crumbs = [
    { label: "Home", path: "/" },
    { label: "Blog", path: `/blog?page=${page}` },
    {
      label: "Business Loan Eligibility Guide for Shopkeepers",
      path: "",
    },
  ];

  const topics = [
    "Business Loan Eligibility",
    "CIBIL Score",
    "Business Documentation",
    "Loan Application Process",
  ];

  const headings = [
    {
      id: "0",
      title: "Understanding Your Business Loan Eligibility",
    },
    { id: "1", title: "What is loan eligibility?" },
    { id: "2", title: "How do business loans benefit shopkeepers?" },
    { id: "3", title: "5 Main Factors That Decide Your Eligibility" },
    { id: "4", title: "Business Stability & Age" },
    { id: "5", title: "Your Business's Income" },
    { id: "6", title: "Your Credit History (CIBIL Score)" },
    { id: "7", title: "Existing Loans & Debts" },
    { id: "8", title: "Business Documents & Registration" },
    { id: "9", title: "Quick Tips to Improve Your Loan Eligibility" },
    { id: "10", title: "Conclusion" },
    { id: "11", title: "FAQs" },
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
                  Understanding Your Business Loan Eligibility: A Simple Guide
                  for Shopkeepers
                </section>
                <p className="md:ml-[0px] flex items-center gap-1 ml-10 mb-4 text-base font-medium text-gray-400">
                  <IoIosCalendar fill="gray" className="h-5 w-5" /> January 15,
                  2025
                </p>
                <img
                  src={image.src}
                  className="border rounded-md object-cover w-full h-96"
                  alt="Business Loan Eligibility Guide for Shopkeepers"
                />
                <SocialMediaIcons />

                <p className="mb-4">
                  Are you someone looking to grow/expand your business, restock
                  for the festive demand, or hire support staff to handle the
                  festive rush? Business loans can help you do that. The real
                  question stands, whether you will be eligible for a business
                  loan or not?
                </p>

                <p className="mb-4">
                  The business loan application process can be confusing and
                  lengthy. Most shopkeepers and MSME owners are worried that
                  they will spend more time completing the paperwork and loan
                  process, less time growing their business. The stress of the
                  loan not getting approved is again another bigger issue.
                  Sometimes, shopkeepers are unaware of what the lenders are
                  looking for.
                </p>

                <p className="mb-4">
                  We have put together a simple guide to help you understand
                  what loan eligibility is, how to check it, the documents
                  required and various other factors that qualify you for a
                  business loan. Let&apos;s get you up to speed.
                </p>

                <div className="relative w-full p-4 pb-2  ">
                  <div className="absolute bottom-0 right-0 w-1/3 h-14 border-r-2 border-b-2 border-r-[#F30402] border-b-[#F30402]"></div>
                  <div className="absolute top-0 left-0 w-1/3 h-14 bg-transparent border-l-2 border-l-[#F30402] border-t-2 border-t-[#F30402]"></div>
                  <h2 className="text-2xl font-semibold mb-3">Key Takeaways</h2>
                  <ul className={style.listDisc}>
                    <li>
                      <strong>
                        Loan eligibility is a lender&apos;s way of ensuring that
                        the application is a low-risk profile.
                      </strong>
                    </li>
                    <li>
                      <strong>
                        Business loans can help with business expansion, bulk
                        restocking, and resolving cash flow issues.
                      </strong>
                    </li>
                    <li>
                      <strong>
                        Business documentation helps prove the legal and
                        physical presence of your business.
                      </strong>
                    </li>
                    <li>
                      <strong>
                        Financial statements enable lenders to assess your
                        financial stability, cash flow, and other key factors.
                      </strong>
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
                      What is loan eligibility?
                    </h2>
                    <p className="mb-4">
                      Loan eligibility is simply the lender&apos;s calculation
                      of whether you are a &quot;safe&quot; person to lend money
                      to. They want to ensure you can comfortably repay the loan
                      on time.
                    </p>

                    <p className="mb-4">
                      The eligibility checks are carried out based on various
                      factors including CIBIL score, documents, business age,
                      which we will discuss in detail, in the upcoming sections.
                    </p>

                    <p className="mb-4">
                      Based on these factors, lenders find out how much EMI you
                      can afford, based on your current financial health and
                      business history.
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
                  <h2 className="text-2xl font-semibold mb-3">
                    How do business loans benefit shopkeepers?
                  </h2>
                  <p className="mb-4">
                    Business loans can be a significant advantage to shopkeepers
                    during the festive season. With the introduction of new GST
                    2.0 reforms, shopkeepers can expect to see more consumers
                    walking in. Our blog on GST 2.0 reforms can help you
                    understand the rate changes and their importance.
                  </p>

                  <p className="mb-4">
                    Let&apos;s understand how shopkeepers can benefit from
                    business loans:
                  </p>

                  <ul className={style.listDisc}>
                    <li>
                      <strong>Business expansion:</strong> It helps grow your
                      shop, and add a new section for different products, or
                      even renovate for a more modern look.
                    </li>
                    <li>
                      <strong>Bulk restocking:</strong> It enables purchasing
                      inventory in bulk, especially before festivals, to meet
                      customer demand and secure better prices from suppliers.
                    </li>
                    <li>
                      <strong>Improve cash flow:</strong> A loan can help you
                      manage your daily expenses (like rent, salaries,
                      electricity bills) without stress, especially during
                      slower business periods.
                    </li>
                    <li>
                      <strong>Upgrade equipment & technology:</strong> Invest in
                      a new refrigerator, better shelving, or a modern
                      computerised billing system to improve your efficiency and
                      customer service.
                    </li>
                    <li>
                      <strong>Build a good credit history:</strong> When you
                      take a business loan and repay it on time, you build a
                      positive credit history for your business. This makes it
                      easier to secure larger loans on more favourable terms in
                      the future.
                    </li>
                  </ul>
                </section>
                <br />

                <section
                  id="3"
                  ref={(el) =>
                    (sectionRefs.current[sectionRefs.current.length] = el)
                  }
                >
                  <h2 className="text-2xl font-semibold mb-3">
                    5 Main Factors That Decide Your Eligibility
                  </h2>
                  <p className="mb-4">
                    Business loan eligibility is decided based on various
                    factors and documents. Since the lending company will offer
                    you financial assistance, they will assess your
                    qualifications, and then the loan will be disbursed.
                  </p>

                  <p className="mb-4">
                    Now, let&apos;s discuss the eligibility criteria and reasons
                    why lenders base their decisions on these.
                  </p>
                </section>
                <br />

                <section
                  id="4"
                  ref={(el) =>
                    (sectionRefs.current[sectionRefs.current.length] = el)
                  }
                >
                  <h2 className="text-2xl font-semibold mb-3">
                    Business Stability & Age
                  </h2>
                  <p className="mb-4">
                    The first factor that lenders will consider is the
                    business&apos;s stability and age. Lenders prefer
                    shops/companies that are operational for at least 2-3 years.
                  </p>

                  <p className="mb-4">
                    Businesses that have been operating in the market for more
                    than 2-3 years have proven that their idea works, and they
                    have customers coming in. These businesses have also managed
                    their day-to-day operations and survived the initial
                    challenges.
                  </p>

                  <p className="mb-4">
                    If you have been operating a shop at the same location for a
                    considerable number of years, it means that you have
                    established trust and built a loyal customer base. Having
                    loyal customers showcases a reliable business model and is a
                    low-risk indicator.
                  </p>
                </section>
                <br />

                <section
                  id="5"
                  ref={(el) =>
                    (sectionRefs.current[sectionRefs.current.length] = el)
                  }
                >
                  <h2 className="text-2xl font-semibold mb-3">
                    Your Business&apos;s Income
                  </h2>
                  <p className="mb-4">
                    Now that your presence has been verified, it is time for the
                    lenders to review your income. In most cases, shopkeepers
                    will have a consistent income, but the belief should align
                    with your bank statements.
                  </p>

                  <p className="mb-4">
                    Lenders will review your bank statements to identify
                    patterns that indicate consistent income. Lenders will check
                    your average monthly balance and total sales turnover.
                  </p>

                  <p className="mb-4">
                    A regular income gives lenders an assurance that you can pay
                    your loan EMIs on time. Hence, building more confidence to
                    approve your loan application.
                  </p>
                </section>
                <br />

                <section
                  id="6"
                  ref={(el) =>
                    (sectionRefs.current[sectionRefs.current.length] = el)
                  }
                >
                  <h2 className="text-2xl font-semibold mb-3">
                    Your Credit History (CIBIL Score)
                  </h2>
                  <p className="mb-4">
                    Credit history is going to make or break your application.
                    When it comes to a loan, eligibility goes through various
                    stages. One of them is checking your loan repayment history.
                  </p>

                  <p className="mb-4">
                    CIBIL score is the best measure of your loan repayment
                    history. The score ranges from 300 to 900, where 300 is the
                    lowest and 900 is the highest. On this scale, the higher
                    your CIBIL score, the more chances you have of getting
                    eligible for a business loan.
                  </p>

                  <p className="mb-4">
                    Whether it&apos;s a secured business loan or an{" "}
                    <a
                      className="text-[#853047] underline font-bold"
                      href="https://finvest.ambit.co/unsecured-business-loan"
                    >
                      unsecured business loan
                    </a>
                    , the credit score plays a crucial role.
                  </p>

                  <p className="mb-4">
                    You should aim for a score of 700 to qualify for a business
                    loan, as this is the minimum requirement set by all lenders.
                  </p>

                  <p className="mb-4">
                    Your CIBIL score demonstrates your creditworthiness to
                    lenders and significantly impacts your chances of securing a
                    business loan, as well as the interest rates you are
                    offered. A higher score indicates responsible financial
                    habits, while lower scores can lead to rejected loan
                    applications.
                  </p>

                  <p className="mb-4">
                    You can read about the CIBIL score and know more about it{" "}
                    <a
                      className="text-[#853047] underline font-bold"
                      href="https://finvest.ambit.co/blog/how-to-improve-cibil-score-quickly-2024-tips"
                    >
                      here
                    </a>
                    .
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
                    Existing Loans & Debts
                  </h2>
                  <p className="mb-4">
                    Lenders will review your current EMIs to determine if your
                    income can support additional EMIs. If not, the lender will
                    reject your loan. Lenders can find all your loan-related
                    information in your CIBIL report. You should declare all the
                    existing liabilities and EMIs to maintain transparency.
                  </p>

                  <p className="mb-4">
                    If you declare false information in the business loan
                    application, the lender is undoubtedly going to reject your
                    loan request. If you have too many EMIs, lenders may think
                    another loan can become a burden on you and you won&apos;t
                    be able to pay it back.
                  </p>

                  <p className="mb-4">
                    To ensure that all information is presented accurately, take
                    your time while completing the application.
                  </p>
                </section>
                <br />

                <section
                  id="8"
                  ref={(el) =>
                    (sectionRefs.current[sectionRefs.current.length] = el)
                  }
                >
                  <h2 className="text-2xl font-semibold mb-3">
                    Business Documents & Registration
                  </h2>
                  <p className="mb-4">
                    Coming to the critical aspect of the business loan
                    application, the documentation. For many shopkeepers, this
                    is a confusing part. However, let us help you understand the
                    required documentation and why it is needed.
                  </p>

                  <h3 className="text-xl font-semibold mb-3">
                    KYC of the applicant
                  </h3>
                  <p className="mb-4">
                    The owners&apos; PAN and Aadhar card helps the lender
                    confirm the identity of the applicant. These documents seem
                    like an additional layer of paperwork, but it is more than
                    that.
                  </p>

                  <p className="mb-4">
                    RBI has mandated financial institutions, including business
                    loan lenders, to collect applicants&apos; KYC documents.
                    This is important to ensure that the applicant is who they
                    claim to be. It also helps in preventing identity theft and
                    financial fraud.
                  </p>

                  <p className="mb-4">
                    These are government documents that help lenders understand
                    applicants&apos; financial history and dealings.
                  </p>

                  <h3 className="text-xl font-semibold mb-3">
                    Business registration documents
                  </h3>
                  <p className="mb-4">
                    These documents, at a fundamental level, provide proof of
                    the business&apos;s legal existence. They let the lenders
                    know that the company is a legally recognised entity.
                  </p>

                  <p className="mb-4">
                    If these documents are clear, your business passes the first
                    level of checks, allowing lenders to understand your
                    business&apos;s legal presence, legitimacy, and structure,
                    as well as other inherent risks associated with a potential
                    borrower.
                  </p>

                  <p className="mb-4">
                    While the first pass checks are passed, these documents
                    delve deeper into the legal structure and liability of the
                    business. Let&apos;s understand them in one line:
                  </p>

                  <ul className={style.listDisc}>
                    <li>
                      <strong>Sole Proprietorship:</strong> Registration
                      documents showcase that the business and the owner are
                      legally the same entity. This means that the
                      business&apos;s liability is concentrated in a single
                      entity, and its personal assets will be at risk in the
                      event of default.
                    </li>
                    <li>
                      <strong>Partnership firm:</strong> A partnership deed
                      outlines the roles and responsibilities of each partner,
                      profit-sharing ratios, and other relevant details. It also
                      clarifies whether the partners have unlimited or limited
                      liability.
                    </li>
                    <li>
                      <strong>Private company or LLP:</strong> The certificate
                      of incorporation and the Memorandum of Association
                      highlight the business as a separate legal entity. This
                      bestows limited liability on the owner, meaning that the
                      personal assets of the owner or shareholder are generally
                      protected from business debts.
                    </li>
                  </ul>

                  <p className="mb-4">
                    Business registration documents help lenders understand the
                    nature of the business, the structure of the industry, the
                    liability information and the legitimacy of the company. To
                    understand the business documents, please check the table
                    below:
                  </p>

                  <div className="overflow-x-auto mb-4">
                    <table
                      className={`${style.documentTable} w-full text-left border border-gray-300`}
                    >
                      <thead className="bg-gray-100">
                        <tr>
                          <th className="border border-gray-300 p-2 font-semibold">
                            Document Category
                          </th>
                          <th className="border border-gray-300 p-2 font-semibold">
                            Specific Document
                          </th>
                          <th className="border border-gray-300 p-2 font-semibold">
                            Purpose & Importance
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td
                            className="border border-gray-300 p-2 font-semibold"
                            rowSpan="2"
                          >
                            Personal KYC Documents
                          </td>
                          <td className="border border-gray-300 p-2">
                            Proof of Identity: PAN Card (Mandatory), Aadhaar
                            Card, Passport, Voter&apos;s ID, Driving License
                          </td>
                          <td className="border border-gray-300 p-2">
                            To verify the personal identity of the shop&apos;s
                            owner (proprietor). Required for all legal and
                            financial processes.
                          </td>
                        </tr>
                        <tr>
                          <td className="border border-gray-300 p-2">
                            Proof of Address: Aadhaar Card, Recent Utility Bills
                            (Electricity, Water), Passport, Voter&apos;s ID
                          </td>
                          <td className="border border-gray-300 p-2">
                            To verify the residential address of the owner.
                            Necessary for opening bank accounts and
                            registrations.
                          </td>
                        </tr>
                        <tr>
                          <td className="border border-gray-300 p-2 font-semibold">
                            Business Entity Documents
                          </td>
                          <td className="border border-gray-300 p-2">
                            For a Sole Proprietorship: No formal business
                            registration document. The business is legally tied
                            to the owner.
                          </td>
                          <td className="border border-gray-300 p-2">
                            The business is identified through the owner&apos;s
                            identity and the licenses obtained in the
                            business&apos;s name.
                          </td>
                        </tr>
                        <tr>
                          <td
                            className="border border-gray-300 p-2 font-semibold"
                            rowSpan="2"
                          >
                            Shop Premises Documents
                          </td>
                          <td className="border border-gray-300 p-2">
                            If you own the shop: Property Deeds, Sale Agreement,
                            or recent Property Tax Receipts.
                          </td>
                          <td className="border border-gray-300 p-2">
                            Establishes the legal ownership of the commercial
                            space where the shop is located.
                          </td>
                        </tr>
                        <tr>
                          <td className="border border-gray-300 p-2">
                            If you have rented the shop: Rent Agreement/Lease
                            Deed and a No Objection Certificate (NOC) from the
                            landlord.
                          </td>
                          <td className="border border-gray-300 p-2">
                            Proves your legal right to conduct business from the
                            rented premises.
                          </td>
                        </tr>
                        <tr>
                          <td
                            className="border border-gray-300 p-2 font-semibold"
                            rowSpan="4"
                          >
                            Mandatory Licenses & Registrations
                          </td>
                          <td className="border border-gray-300 p-2">
                            Gumasta License (Shop and Establishment
                            Registration)
                          </td>
                          <td className="border border-gray-300 p-2">
                            Mandatory in Mumbai. Issued by the BMC, it legally
                            permits you to operate a commercial establishment
                            and regulates working conditions.
                          </td>
                        </tr>
                        <tr>
                          <td className="border border-gray-300 p-2">
                            GST Registration Certificate
                          </td>
                          <td className="border border-gray-300 p-2">
                            Mandatory if annual turnover exceeds ₹40 lakh for
                            goods. Allows you to legally collect GST and claim
                            input tax credits.
                          </td>
                        </tr>
                        <tr>
                          <td className="border border-gray-300 p-2">
                            Udyam Registration (formerly MSME Registration)
                          </td>
                          <td className="border border-gray-300 p-2">
                            Highly Recommended. Provides access to government
                            schemes, priority bank lending, and other benefits
                            for small businesses.
                          </td>
                        </tr>
                        <tr>
                          <td className="border border-gray-300 p-2">
                            Trade License
                          </td>
                          <td className="border border-gray-300 p-2">
                            May be required by the BMC depending on the specific
                            type of goods you sell. It ensures the business
                            complies with public health and safety norms.
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>

                  <h3 className="text-xl font-semibold mb-3">
                    Bank statements
                  </h3>
                  <p className="mb-4">
                    Your bank statements from the last 1-2 years, as of the
                    application date, are crucial for lenders to understand your
                    transactions, dealings, spending, and financial performance.
                  </p>

                  <p className="mb-4">
                    Based on the transactions, the lenders can understand your
                    income, whether it is consistent every month or has a trend.
                    It also provides a clear understanding of your cash flow. A
                    consistent cash flow indicates that the shopkeeper has a
                    loyal customer base and stable demand.
                  </p>

                  <p className="mb-4">
                    All these factors provide lenders with a fair understanding
                    of the borrower&apos;s risk profile. When the cash flow is
                    good and fund utilisation is as expected, it showcases a
                    stable financial history, making the profile a low-risk one.
                    This translates into more favourable interest rates and
                    repayment terms, helping reduce EMI burden.
                  </p>

                  <h3 className="text-xl font-semibold mb-3">
                    GST registration & fillings
                  </h3>
                  <p className="mb-4">
                    GST registration is one of the crucial documents required
                    for business registration and proving the physical presence
                    of the business. While GST registration might not be
                    mandatory, it is good to have a document. If you are filing
                    GST returns, this document helps build credibility in the
                    eyes of lenders.
                  </p>

                  <p className="mb-4">
                    By analysing a series of monthly or quarterly GST returns,
                    lenders identify growth in turnover, seasonal patterns, and
                    assess overall stability in the revenue stream.
                  </p>
                </section>
                <br />

                <section
                  id="9"
                  ref={(el) =>
                    (sectionRefs.current[sectionRefs.current.length] = el)
                  }
                >
                  <h2 className="text-2xl font-semibold mb-3">
                    Quick Tips to Improve Your Loan Eligibility
                  </h2>
                  <p className="mb-4">
                    So far, you might have realized the requirements to become
                    eligible for a business loan, the factors and documents
                    considered to check eligibility of a borrower. Now, let us
                    give you some one-liner quick tips to improve your loan
                    eligibility.
                  </p>

                  <ul className={style.listDisc}>
                    <li>
                      <strong>Maintain a healthy bank balance:</strong> Avoid
                      letting your business account balance drop to zero.
                    </li>
                    <li>
                      <strong>Pay EMIs on time:</strong> This is the best way to
                      build a strong CIBIL score.
                    </li>
                    <li>
                      <strong>File your ITR and GST regularly:</strong> This
                      creates an official record of your income.
                    </li>
                    <li>
                      <strong>Prepare a simple plan:</strong> Write down exactly
                      how you will use the loan money (e.g., &quot;₹50,000 for
                      new stock, ₹20,000 for marketing&quot;). This shows the
                      lender you are serious.
                    </li>
                    <li>
                      <strong>
                        Don&apos;t apply for too many loans at once:
                      </strong>{" "}
                      Each application inquiry can slightly lower your credit
                      score.
                    </li>
                    <li>
                      <strong>Start with a smaller loan:</strong> If you&apos;re
                      new to business loans, consider taking out a smaller
                      amount first and repaying it on time to establish a good
                      credit history.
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
                  <h2 className="text-2xl font-semibold mb-3">Conclusion</h2>
                  <p className="mb-4">
                    Understanding{" "}
                    <a
                      className="text-[#853047] underline font-bold"
                      href="https://finvest.ambit.co/blog/business-loans-types-eligibility-documents"
                    >
                      business loan eligibility
                    </a>{" "}
                    can be challenging
                    at times, but our comprehensive guide should help you grasp
                    the details of becoming eligible for a business loan. Keep
                    your documents ready, ensure you understand the business
                    loan requirements, and then choose a trusted partner to help
                    you get eligible for a business loan without any hassles.
                  </p>
                </section>
                <br />

                <section
                  id="11"
                  ref={(el) =>
                    (sectionRefs.current[sectionRefs.current.length] = el)
                  }
                >
                  <h2 className="text-2xl font-semibold mb-4">
                    Frequently Asked Questions (FAQs)
                  </h2>

                  <div className="space-y-4">
                    <div>
                      <h3 className="text-lg font-semibold mb-2">
                        What is a good CIBIL score to get a business loan for my
                        shop?
                      </h3>
                      <p className="mb-4">
                        A good CIBIL score to get a business loan for your shop
                        should be 675 and above. A score above this indicates
                        that you are a reliable borrower, which increases your
                        chances of approval and potentially secures better
                        interest rates.
                      </p>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold mb-2">
                        Can I get a business loan without providing ITR (Income
                        Tax Returns)?
                      </h3>
                      <p className="mb-4">
                        Yes, you can get a business loan without providing ITR,
                        but you will likely face higher interest rates.
                        Providing ITR makes your application much stronger. You
                        should also offer other bank documents, such as the bank
                        statement and GST return. The more, the better.
                      </p>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold mb-2">
                        How much business loan can I get based on my shop&apos;s
                        daily sales?
                      </h3>
                      <p className="mb-4">
                        The business loan amount you can get based on your
                        shop&apos;s daily sales will depend on the lender and
                        your business&apos;s specific financial history.
                        Typically, you can get business loans ranging from ₹5
                        Lakh to ₹3 crores.
                      </p>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold mb-2">
                        How quickly can my business loan be approved and
                        disbursed?
                      </h3>
                      <p className="mb-4">
                        The approval and disbursement times for business loans
                        vary from lender to lender. Several factors contribute
                        to these differences in timelines. The completeness of
                        your application, creditworthiness, and other factors
                        will determine the time required for business loan
                        approval and disbursement.
                      </p>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold mb-2">
                        Does applying for a business loan affect my CIBIL score?
                      </h3>
                      <p className="mb-4">
                        Yes, applying for a business loan might affect your
                        CIBIL score. When you apply for a business loan, the
                        lender makes a &quot;hard inquiry&quot; on your credit
                        report, which can temporarily lower your score by a few
                        points. Therefore, you should not apply for a business
                        loan with different lenders at the same time.
                      </p>
                    </div>
                  </div>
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
