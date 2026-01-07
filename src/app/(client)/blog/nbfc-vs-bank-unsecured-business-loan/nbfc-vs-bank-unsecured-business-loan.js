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
import image from "../../../../assets/images/nbfc.jpg";

export default function NBFCvsBankBlog() {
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
      label:
        "NBFC Unsecured Business Loan: Eligibility and Application Process",
      path: "",
    },
  ];

  const topics = [
    "NBFC Business Loan",
    "Unsecured Loan Benefits",
    "NBFC vs Bank",
    "Quick Business Loan",
  ];

  const headings = [
    {
      id: "0",
      title: "Why choose NBFCs for Unsecured Business Loans in India?",
    },
    { id: "1", title: "Key Takeaways" },
    { id: "2", title: "What is an unsecured business loan in India?" },
    { id: "3", title: "Types of Unsecured Business Loans" },
    {
      id: "4",
      title: "5 Reasons you Should get Unsecured Business Loans from NBFCs",
    },
    {
      id: "5",
      title: "Quick Comparison: NBFC vs Bank for Unsecured Business Loans",
    },
    { id: "6", title: "How to Apply for an Unsecured Business Loan?" },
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
    <div className="w-screen">
      <BackToTop />
      <>
        <div
          id="parentDiv"
          className="max-w-screen my-10 mx-2 md:pt-[114px] pt-[110px]"
        >
          <MobileDropdown data={headings} activeId={activeId} />

          <div className="h-full flex flex-col lg:flex-row md:justify-center md:gap-10 items-start w-full">
            <TableOfContent data={headings} activeId={activeId} />

            <div className="md:ml-72 md:w-[596px] ml-2 mr-2 md:mx-0">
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
                    Why choose NBFCs for Unsecured Business Loans in India?
                  </h1>
                </section>

                <p className="md:ml-[0px] flex items-center gap-1 ml-10 mb-4 text-base font-medium text-gray-400">
                  <IoIosCalendar fill="gray" className="h-5 w-5" /> 10 January
                  2025
                </p>

                <img
                  src={image.src}
                  alt="NBFC vs Bank Unsecured Business Loan"
                  className="border rounded-md object-cover w-full h-96"
                />

                <SocialMediaIcons />

                <p className="my-4">
                  Taking a business loan is a crucial step in an MSME&#39;s
                  growth journey. While traditional banks offer business loans,
                  their focus on risk mitigation often creates significant
                  hurdles, demanding extensive documents and a lengthy, complex
                  process. Non-Banking Financial Companies (NBFCs) address these
                  challenges by providing simplified documentation and relaxed
                  eligibility criteria, offering a hassle-free and convenient
                  route to financing.
                </p>

                <p className="mb-4">
                  This evolving lending landscape is reshaping how businesses
                  access capital. To understand this transformation, it&#39;s
                  important to first grasp the basics of unsecured business
                  loans.
                </p>

                <section
                  id="1"
                  ref={(el) =>
                    (sectionRefs.current[sectionRefs.current.length] = el)
                  }
                  className="z-10"
                >
                  <div className="relative w-full p-4 pb-2">
                    <div className="absolute bottom-0 right-0 w-1/3 h-14 border-r-2 border-b-2 border-r-[#F30402] border-b-[#F30402]"></div>
                    <div className="absolute top-0 left-0 w-1/3 h-14 bg-transparent border-l-2 border-l-[#F30402] border-t-2 border-t-[#F30402]"></div>
                    <h2 className="text-2xl font-semibold mb-3">
                      Key Takeaways
                    </h2>
                    <ul className={style.listDisc}>
                      <li>
                        NBFCs provide easier access with flexible eligibility
                        and minimal paperwork, helping MSMEs secure quick
                        business loans without complex banking hurdles.
                      </li>
                      <li>
                        NBFCs use digital platforms for faster verification and
                        approvals, often disbursing unsecured business loans
                        within 2-3 working days compared to banks.
                      </li>
                      <li>
                        Unsecured business loans from NBFCs are collateral-free,
                        allowing entrepreneurs to fund inventory, machinery, or
                        expansion without risking assets.
                      </li>
                      <li>
                        NBFCs accept lower credit scores and shorter business
                        vintages, making them more accessible for startups and
                        small business owners.
                      </li>
                      <li>
                        NBFCs focus on financial inclusion, offering loans to
                        underserved MSMEs that drive India&#39;s growth,
                        contributing nearly 30% to the GDP.
                      </li>
                      <li>
                        Always choose an RBI-registered NBFC with transparent
                        terms to ensure safety, compliance, and fair lending
                        while taking unsecured business loans.
                      </li>
                    </ul>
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
                    What is an unsecured business loan in India?
                  </h2>
                  <p className="mb-4">
                    An unsecured business loan is the money you borrow from a
                    lender for your business. In this, you don&#39;t have to
                    pledge any collateral as security, and you can repay the
                    loan as Equated Monthly Income (EMI). But what does the
                    lender check before approving these loans?
                  </p>
                  <p className="mb-4">
                    Your credit history, repayment capabilities, and income
                    become checkpoints for the lenders. Borrowers can get
                    unsecured business loans for business expansion, machinery
                    upgrade, funding working capital, solving cashflow problems,
                    etc. Before applying, check your credit score to see whether
                    you&#39;re eligible for a collateral-free loan or not.
                  </p>
                  <p className="mb-4">
                    Typically, you will find a few common types of unsecured
                    business loans. Let&#39;s understand these types of
                    unsecured business loans.
                  </p>
                  <p className="mb-4">
                    <strong>Read Also:</strong>{" "}
                    <Link
                      href="/blog/how-to-improve-cibil-score-quickly-2024-tips"
                      className="text-red-600 hover:underline"
                    >
                      How to Improve Your CIBIL Score Quickly – A Complete Guide
                    </Link>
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
                    Types of Unsecured Business Loans
                  </h2>
                  <p className="mb-4">
                    There are various credit instruments that do not require
                    collateral. Here we will discuss a few common ones:
                  </p>
                  <p className="mb-4">
                    <strong>Term Business Loan:</strong> These are short-term
                    business loans, taken to fulfil business needs within a
                    shorter timeframe. The term loan comes with up to a 4-year
                    repayment tenure. You can get high-value business loans
                    without collateral, a guarantor, or any other security.
                  </p>
                  <p className="mb-4">
                    <strong>Overdraft (OD) Facility:</strong> In an OD, lenders
                    allow you to borrow sums of money from your business
                    accounts, such as your current account. With this line of
                    credit, you pay interest on the amount you have utilized for
                    various purposes.
                  </p>
                  <p className="mb-4">
                    <strong>Government-backed financing schemes:</strong> The
                    Government of India has taken multiple steps to stabilize
                    and formalize the MSME sector over the last few years. The
                    Make in India movement and Udyam registration were the key
                    aspects of building MSMEs in India. To encourage more
                    individuals to pursue their business dreams, the Government
                    of India has rolled out numerous credit schemes such as the
                    Pradhan Mantri MUDRA Yojana (PMMY), Stand-up India, and
                    Credit Guarantee Schemes (CGS).
                  </p>
                  <p className="mb-4">
                    <strong>Read Also:</strong>{" "}
                    <Link
                      href="/blog/types-of-business-loans-in-india"
                      className="text-red-600 hover:underline"
                    >
                      8 Types of Business Loan in India
                    </Link>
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
                    5 Reasons you Should get Unsecured Business Loans from NBFCs
                  </h2>
                  <p className="mb-4">
                    A collateral-free loan is a category where MSMEs can get
                    hassle-free business loans without requiring collateral as
                    security. NBFCs offer a more convenient and effortless route
                    for securing such loans. Here are the 5 reasons why NBFCs
                    should be your first choice:
                  </p>

                  <h3 className="text-lg font-semibold mb-3">
                    1. Minimum Documentation & Approval Process
                  </h3>
                  <p className="mb-4">
                    NBFCs have slightly more relaxed eligibility criteria as
                    compared to banks. These institutions leverage technological
                    advancements to provide a convenient documentation process
                    that brings down the required time. Once the documentation
                    is completed successfully, the status of your application is
                    determined within a few hours.
                  </p>

                  <h3 className="text-lg font-semibold mb-3">
                    2. Faster Loan Disbursals
                  </h3>
                  <p className="mb-4">
                    NBFCs are equipped with a stronger tech stack, which enables
                    them to process documents and eligibility faster. With
                    relatively relaxed eligibility criteria and a tech-friendly
                    nature of service, your loans get disbursed faster.
                  </p>

                  <h3 className="text-lg font-semibold mb-3">
                    3. Customised Business Loan Solutions
                  </h3>
                  <p className="mb-4">
                    Business loans from banks come with numerous restrictions,
                    making it difficult for entrepreneurs to make the most of
                    that loan. However, with an NBFC, small business owners can
                    decide where they want to invest to ensure the growth of
                    their business. They can use the finances to buy inventory,
                    raw material, machinery, or to upgrade infrastructure and
                    expand to a broader target audience.
                  </p>

                  <h3 className="text-lg font-semibold mb-3">
                    4. Less Stringent Eligibility Criteria
                  </h3>
                  <p className="mb-4">
                    The eligibility criteria for unsecured business loans often
                    require a high credit score (675 or above), a long business
                    history (4-5 years), and a high minimum annual turnover.
                    NBFCs, on the other hand, are often more flexible with
                    eligibility criteria, opening up more opportunities for
                    business owners to get the loan.
                  </p>
                  <p className="mb-4">
                    The interest rates are also competitive to ensure that all
                    businesses get an equal opportunity to grow.
                  </p>

                  <h3 className="text-lg font-semibold mb-3">
                    5. Focuses on Inclusion
                  </h3>
                  <p className="mb-4">
                    NBFCs are catering to an underserved audience, the MSMEs. It
                    is important to understand that MSMEs contribute to over 30%
                    of India&#39;s GDP. Therefore, these entities operate to
                    help most businesses grow and fund them with stringent
                    eligibility criteria and hassle-free approval methods.
                  </p>
                  <p className="mb-4">
                    If you are ready to expand your business,{" "}
                    <Link
                      href="/apply/unsecured-business-loan"
                      className="text-red-600 hover:underline font-semibold"
                    >
                      apply for an unsecured business loan today
                    </Link>{" "}
                    and take the first step toward growth.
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
                    Quick Comparison: NBFC vs Bank for Unsecured Business Loans
                  </h2>
                  <p className="mb-4">
                    Here is a quick comparison between NBFCs and banks for
                    unsecured business loans, highlighting key differences in
                    eligibility, documentation, processing time, and customer
                    focus.
                  </p>
                  <div className="overflow-x-auto mb-4">
                    <table className="min-w-full border border-gray-300">
                      <thead className="bg-gray-100">
                        <tr>
                          <th className="border border-gray-300 px-4 py-2 text-left font-semibold">
                            Feature
                          </th>
                          <th className="border border-gray-300 px-4 py-2 text-left font-semibold">
                            Banks
                          </th>
                          <th className="border border-gray-300 px-4 py-2 text-left font-semibold">
                            NBFCs
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td className="border border-gray-300 px-4 py-2">
                            Eligibility Criteria
                          </td>
                          <td className="border border-gray-300 px-4 py-2">
                            Strict: Requires a higher credit score (750 &
                            above), More business vintage (4+ years)
                          </td>
                          <td className="border border-gray-300 px-4 py-2">
                            Relatively Flexible: Credit score (650+) is
                            accepted, and 2-3 years of business vintage is
                            needed.
                          </td>
                        </tr>
                        <tr>
                          <td className="border border-gray-300 px-4 py-2">
                            Documentation
                          </td>
                          <td className="border border-gray-300 px-4 py-2">
                            Extensive documentation process
                          </td>
                          <td className="border border-gray-300 px-4 py-2">
                            Minimal documentation, mainly business
                            ownership-related
                          </td>
                        </tr>
                        <tr>
                          <td className="border border-gray-300 px-4 py-2">
                            Processing Time
                          </td>
                          <td className="border border-gray-300 px-4 py-2">
                            It can be slower due to the stringent documentation
                            process
                          </td>
                          <td className="border border-gray-300 px-4 py-2">
                            Relatively faster due to minimal documentation and
                            fast approval
                          </td>
                        </tr>
                        <tr>
                          <td className="border border-gray-300 px-4 py-2">
                            Customer Segment
                          </td>
                          <td className="border border-gray-300 px-4 py-2">
                            Established Businesses
                          </td>
                          <td className="border border-gray-300 px-4 py-2">
                            Underserved Segments
                          </td>
                        </tr>
                        <tr>
                          <td className="border border-gray-300 px-4 py-2">
                            Nature of Service
                          </td>
                          <td className="border border-gray-300 px-4 py-2">
                            Holistic Banking
                          </td>
                          <td className="border border-gray-300 px-4 py-2">
                            Specialized Lending
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <p className="mb-4">
                    NBFCs for unsecured business loans are a good choice in most
                    cases because:
                  </p>
                  <ul className={style.listDisc}>
                    <li>
                      They specialize in lending, hence they have a holistic
                      view of the client&#39;s needs for the product.
                    </li>
                    <li>
                      MSMEs are a financially underserved category, and NBFCs
                      are serving the category that contributes to around 30% of
                      GDP growth, overall.
                    </li>
                    <li>
                      NBFCs offer a relatively more straightforward application
                      process, faster disbursal, and more relaxed eligibility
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
                    How to Apply for an Unsecured Business Loan?
                  </h2>
                  <p className="mb-4">
                    To apply for an unsecured business loan from an
                    RBI-registered NBFC, follow these simple steps:
                  </p>
                  <ol className={style.listDecimal}>
                    <li>Visit Ambit Finvest&#39;s official website.</li>
                    <li>Click on the &#39;Apply Now&#39; button at the top.</li>
                    <li>Select the unsecured business loan option.</li>
                    <li>
                      Fill in all the essential information in the application
                      form.
                    </li>
                    <li>
                      Wait for a representative to contact you and discuss your
                      requirements.
                    </li>
                    <li>
                      Upon approval, the loan amount will be disbursed directly
                      into your preferred account.
                    </li>
                  </ol>
                  <p className="mb-4">
                    Business loans without collateral can act as a boon for
                    business owners who want to expand their businesses or look
                    at growth opportunities. NBFCs offer flexibility with
                    respect to process and approvals.
                  </p>
                  <p className="mb-4">
                    Evaluate your options from all perspectives and make a
                    decision that will help you become successful and bring more
                    growth opportunities. Use the loan responsibly to grow your
                    business faster.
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
                    Frequently Asked Questions (FAQs)
                  </h2>

                  <h3 className="text-lg font-semibold mb-2">
                    Can NBFC give unsecured business loans?
                  </h3>
                  <p className="mb-4">
                    Yes, NBFCs provide unsecured business loans typically up to
                    ₹30 to ₹50 lakh, though the exact limit depends on the
                    lender. For example, Ambit Finvest offers loans up to ₹50
                    lakh.
                  </p>

                  <h3 className="text-lg font-semibold mb-2">
                    Why do people choose NBFC over banks?
                  </h3>
                  <p className="mb-4">
                    People prefer NBFCs for business loans because they offer a
                    simpler, mostly digital application process, minimal
                    documentation, and faster approvals compared to traditional
                    banks.
                  </p>

                  <h3 className="text-lg font-semibold mb-2">
                    What are the benefits of taking a loan from an NBFC?
                  </h3>
                  <p className="mb-4">
                    NBFC loans offer flexible eligibility, easy application,
                    minimal paperwork, faster processing, and often include a
                    dedicated relationship manager for personalised support.
                  </p>

                  <h3 className="text-lg font-semibold mb-2">
                    Which NBFC is best for business loans?
                  </h3>
                  <p className="mb-4">
                    The criteria for being the best NBFC can differ from one
                    requirement to another. Someone might find NBFC A to be the
                    best, and someone else might find some other. In general
                    terms, the best NBFCs are the ones that:
                  </p>
                  <ul className={style.listDisc}>
                    <li>
                      Offer a more flexible application process and a convenient
                    </li>
                    <li>Regulated by the RBI</li>
                    <li>
                      Offers more relaxed eligibility criteria to promote
                      financial inclusion
                    </li>
                  </ul>

                  <h3 className="text-lg font-semibold mb-2 mt-4">
                    Is it safe to take a loan from an NBFC?
                  </h3>
                  <p className="mb-4">
                    Yes, it is 100% safe to take a loan from an NBFC. But you
                    should be aware of the NBFC you choose, and it should be
                    registered under and regulated by the RBI.
                  </p>

                  <h3 className="text-lg font-semibold mb-2">
                    Who is eligible for unsecured business loans?
                  </h3>
                  <p className="mb-4">
                    Business owners with at least 2 years of operational history
                    and a good CIBIL score (typically 675 or above) are
                    generally eligible for unsecured business loans. Eligibility
                    criteria vary by lender and include submitting necessary
                    financial documents and identity proofs. NBFCs and banks may
                    have different requirements, so it&#39;s important to check
                    with the specific lender.
                  </p>
                </section>
                <br />
              </div>
              <div className="ml-4 mb-10">
                <Topics topics={topics} />
              </div>
            </div>

            <div className="flex flex-col gap-6 mt-[162px] w-[300px] right-0">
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

              <table className="hidden md:inline-block table-auto border">
                <thead className="bg-[#853047] text-white">
                  <tr className="w-[360px]">
                    <th className="text-left text-lg p-2 border-b">
                      Secured Business Loan
                    </th>
                  </tr>
                </thead>
                <tbody className="w-[360px]">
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
