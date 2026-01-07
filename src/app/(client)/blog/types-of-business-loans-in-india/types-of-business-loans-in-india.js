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
import image from "../../../../assets/images/new-loan.svg";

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

  const crumbs = [
    { label: "Home", path: "/" },
    { label: "Blog", path: `/blog?page=${page}` },
    {
      label: "Types of Business loans in India",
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
    { id: "0", title: "Business Loans in India" },
    { id: "1", title: "8 Major Types of Business Loans Available in India" },
    { id: "3", title: "Term Loans" },
    { id: "4", title: "Working Capital Loans" },
    { id: "5", title: "Equipment Finance" },
    { id: "6", title: "Business Loan Against Property (LAP)" },
    { id: "7", title: "Cash Credit Facility" },
    { id: "8", title: "Overdraft Facility" },
    { id: "9", title: "Letter of Credit" },
    { id: "10", title: "Government-Backed Business Loan Schemes Conclusion" },
    { id: "11", title: "Frequently Asked Questions (FAQs)" },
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
                    8 Essential Types of Business Loans in India
                  </h1>
                </section>
                <p className="md:ml-[0px] flex items-center gap-1 ml-10 mb-4 text-base font-medium text-gray-400">
                  <IoIosCalendar fill="gray" className="h-5 w-5" /> 05 November
                  2024
                </p>
                <img
                  src={image.src}
                  className="border rounded-md object-cover w-full h-96"
                />
                <SocialMediaIcons />
                <p className="mb-4">
                  To successfully grow a business, whether it&#39;s a small
                  shop, a new startup, or a well-established company, you often
                  need additional funds. This could be for expanding operations,
                  hiring new staff, acquiring inventory, purchasing new
                  equipment, or enhancing overall processes. All of these
                  typically require extra funding.
                </p>
                <p className="mb-4">
                  Business loans are a reliable solution to meet these financial
                  needs. However, it&#39;s essential to understand{" "}
                  <a
                    className="text-[#853047] underline font-bold"
                    href="https://finvest.ambit.co/blog/how-to-choose-the-right-business-loan-in-india"
                  >
                    how to choose the best business loan
                  </a>{" "}
                  by exploring the different types of loans approved by banks
                  and lending institutions in India before selecting the right
                  one for your needs. This will help you determine which option
                  best aligns with your goals. In this blog, we will explore
                  various business loan options offered by financial providers
                  in India to help you make a well-informed decision and drive
                  your business&#39;s growth.
                </p>

                <section
                  id="1"
                  ref={(el) =>
                    (sectionRefs.current[sectionRefs.current.length] = el)
                  }
                  className="z-10"
                >
                  <div className="relative w-full p-4 pb-2  ">
                    <h2 className="text-2xl font-semibold mb-3">
                      8 Major Types of Business Loans Available in India
                    </h2>
                    <p>
                      <ol className={style.listDisc}>
                        <li>Term Loans</li>
                        <li>Working Capital Loan</li>
                        <li>Equipment Finance</li>
                        <li>Business Loan Against Property (LAP)</li>
                        <li>Cash Credit</li>
                        <li>Overdraft Facility</li>
                        <li>Letter of Credit</li>
                        <li>Loans Under Government Schemes</li>
                      </ol>
                    </p>
                  </div>
                </section>
                <br />

                <section
                  id="2"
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
                        Term loans are great for large purchases, like equipment
                        or property, with fixed monthly payments. You can choose
                        from secured or unsecured business loans, but a good
                        credit score is often needed.
                      </li>
                      <li>
                        Working capital loans help with daily expenses like
                        payroll and stock. These loans keep cash flow steady but
                        may come with higher interest.
                      </li>
                      <li>
                        Equipment finance lets you buy or upgrade machinery with
                        lower upfront costs. The machinery itself is used as
                        collateral.
                      </li>
                      <li>
                        Loans against property give you large funds using
                        property as collateral. These often have lower interest,
                        but there&#39;s a risk of property loss if loan is not
                        repaid.
                      </li>
                      <li>
                        Government-backed loan schemes in India, such as the
                        Pradhan Mantri Mudra Yojana (PMMY) and the Credit
                        Guarantee Fund Trust for Micro and Small Enterprises
                        (CGTMSE), provide SMEs and startups with access to
                        affordable financing options, featuring lower interest
                        rates and less stringent collateral requirements.
                      </li>
                    </ul>
                  </div>
                </section>

                <section
                  id="3"
                  ref={(el) =>
                    (sectionRefs.current[sectionRefs.current.length] = el)
                  }
                >
                  <h2 className="text-xl font-semibold mb-3">1. Term Loans</h2>
                  <p className="mb-4">
                    A term loan is a loan in which you receive a specific amount
                    of money for a set period, and you repay it in regular
                    installments with interest. They can be secured or
                    unsecured. The loans are categorized based on duration:
                  </p>
                  <ol className={style.listDisc}>
                    <li>
                      <strong>Short-Term Loan:</strong> Up to 1 year.
                    </li>
                    <li>
                      <strong>Intermediate-Term Loan:</strong> 1 to 3 years
                    </li>
                    <li>
                      <strong>Long-Term Loan:</strong> Over 3 years.
                    </li>
                  </ol>
                  <p className="mb-4">
                    Long-term loans often require collateral, like real estate
                    or equipment, to secure the loan.
                  </p>

                  <p className="mb-4">
                    <strong>Pros of Term Loans:</strong>
                    <ol className={style.listDisc}>
                      <li>Predictable monthly payments make budgeting easy</li>
                      <li>
                        Can be secured or unsecured, offering flexibility.
                      </li>
                      <li>
                        Long-term loans generally have lower interest rates due
                        to collateral.
                      </li>
                    </ol>
                  </p>

                  <p className="mb-4">
                    <strong>Cons of Term Loans:</strong>
                    <ol className={style.listDisc}>
                      <li>Requires solid credit history for approval.</li>
                      <li>
                        Long-term loans may involve significant collateral.
                      </li>
                      <li>Early repayment penalties may apply.</li>
                    </ol>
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
                    2. Working Capital Loan
                  </h2>
                  <p className="mb-4">
                    A working capital loan is a short-term loan that helps
                    businesses fund their day-to-day operations, from paying
                    employee wages and covering rent to managing cash flow
                    fluctuations and purchasing inventory.
                  </p>
                  <p className="mb-4">
                    For businesses seeking funding without collateral,{" "}
                    <a
                      className="text-[#853047] underline font-bold"
                      href="https://finvest.ambit.co/unsecured-business-loan"
                    >
                      unsecured business loans
                    </a>{" "}
                    are a valuable option. These loans provide flexible
                    financing solutions for immediate needs, allowing companies
                    to access the funds they require without pledging assets.
                  </p>
                  <p className="mb-4">
                    <strong>Pros of Working Capital Loan:</strong>
                    <ol className={style.listDisc}>
                      <li>Quick access to funds for operational needs.</li>
                      <li>Typically unsecured, no collateral required.</li>
                      <li>Flexible use of funds.</li>
                    </ol>
                  </p>

                  <p className="mb-4">
                    <strong>Cons of Working Capital Loan:</strong>
                    <ol className={style.listDisc}>
                      <li>
                        Higher interest rates compared to long-term loans.
                      </li>
                      <li>
                        Short repayment periods may put pressure on businesses
                        to repay quickly.
                      </li>
                      <li>
                        Repeated borrowing can lead to dependency on loans.
                      </li>
                    </ol>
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
                    3. Equipment Finance
                  </h2>
                  <p className="mb-4">
                    Equipment finance loans allow businesses to purchase or
                    upgrade machinery by using the equipment as collateral. This
                    loan type supports cash flow management while enabling
                    businesses to expand their operational capacity.
                  </p>
                  <p className="mb-4">
                    <strong>Pros of Equipment Finance:</strong>
                    <ol className={style.listDisc}>
                      <li>
                        Keeps cash flow stable while upgrading essential tools.
                      </li>
                      <li>
                        The equipment purchased acts as collateral, minimizing
                        other asset risks.
                      </li>
                      <li>Tax benefits may apply through depreciation.</li>
                    </ol>
                  </p>

                  <p className="mb-4">
                    <strong>Cons of Equipment Finance:</strong>
                    <ol className={style.listDisc}>
                      <li>May require a down payment.</li>
                      <li>Higher risk if equipment depreciates quickly.</li>
                      <li>
                        Could have higher interest rates than traditional term
                        loans.
                      </li>
                    </ol>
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
                    4. Business Loan Against Property
                  </h2>
                  <p className="mb-4">
                    A{" "}
                    <a
                      className="text-[#853047] underline font-bold"
                      href="https://finvest.ambit.co/secured-business-loan"
                    >
                      business loan against property
                    </a>{" "}
                    allows businesses to use commercial or residential property
                    as collateral to secure a significant loan. These loans
                    generally have lower interest rates due to the secured
                    nature of the loan.
                  </p>
                  <p className="mb-4">
                    With lower interest rates and substantial loan amounts, a{" "}
                    <a
                      className="text-[#853047] underline font-bold"
                      href="https://finvest.ambit.co/apply/secured-business-loan"
                    >
                      secured business loan{" "}
                    </a>
                    could be the ideal financing solution to drive your business
                    goals forward.
                  </p>

                  <p className="mb-4">
                    <strong>Pros of Business Loan Against Property:</strong>
                    <ol className={style.listDisc}>
                      <li>
                        Access to large funds for expansion or investment.
                      </li>
                      <li>Lower interest rates compared to unsecured loans.</li>
                      <li>Flexible repayment terms.</li>
                    </ol>
                  </p>

                  <p className="mb-4">
                    <strong>Cons of Business Loan Against Property:</strong>
                    <ol className={style.listDisc}>
                      <li>Property is at risk if loan repayment fails.</li>
                      <li>
                        Approval process may take more time due to property
                        evaluation.
                      </li>
                      <li>
                        More paperwork and legal formalities as compared to
                        collateral-free loans.
                      </li>
                    </ol>
                  </p>
                </section>
                <br />
                <section
                  id="7"
                  ref={(el) =>
                    (sectionRefs.current[sectionRefs.current.length] = el)
                  }
                >
                  <h2 className="text-xl font-semibold mb-3">5. Cash Credit</h2>
                  <p className="mb-4">
                    Cash credit is a working capital loan allowing businesses to
                    withdraw funds up to a set limit, with interest charged only
                    on the amount used. It requires collateral and is ideal for
                    managing seasonal or fluctuating income.
                  </p>
                  <p className="mb-4">
                    <strong>Pros of Cash Credit:</strong>
                    <ol className={style.listDisc}>
                      <li>Interest is charged only on the amount utilized.</li>
                      <li>Ideal for businesses with fluctuating cash flow.</li>
                      <li>Provides a flexible funding solution.</li>
                    </ol>
                  </p>

                  <p className="mb-4">
                    <strong>Cons of Cash Credit:</strong>
                    <ol className={style.listDisc}>
                      <li>
                        Requires collateral like raw materials or fixed assets.
                      </li>
                      <li>Higher interest rates on utilized amounts.</li>
                      <li>Strict eligibility criteria.</li>
                    </ol>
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
                    6. Overdraft Facility
                  </h2>
                  <p className="mb-4">
                    An overdraft facility lets a business withdraw more money
                    than it has in its bank account, up to a set limit. This can
                    help cover sudden expenses or cash flow gaps when funds are
                    low.
                  </p>
                  <p className="mb-4">
                    <strong>Pros of Overdraft Facility:</strong>
                    <ol className={style.listDisc}>
                      <li>Immediate access to funds.</li>
                      <li>Interest charged only on the utilized amount.</li>
                      <li>No fixed repayment schedule.</li>
                    </ol>
                  </p>
                  <p className="mb-4">
                    <strong>Cons of Overdraft Facility:</strong>
                    <ol className={style.listDisc}>
                      <li>
                        Higher interest rates compared to traditional loans.
                      </li>
                      <li>Limited to a predefined limit.</li>
                      <li>Risk of overspending and higher fees.</li>
                    </ol>
                  </p>
                  <p className="mb-4">
                    <strong>Example:</strong>
                    Imagine Raj has a small textile shop and needs ₹50,000 to
                    buy materials for a large order, but he only has ₹20,000 in
                    his account. With an overdraft facility, Raj can still
                    access the extra ₹30,000 needed, which he&#39;ll repay later
                    when his cash flow improves.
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
                    7. Letter of Credit
                  </h2>
                  <p className="mb-4">
                    A Letter of Credit is a guarantee from a buyer&#39;s bank to
                    pay the seller once specific shipping documents are
                    presented. Commonly used in international trade, it reduces
                    payment risks for exporters, ensuring secure transactions
                    when goods are shipped and verified.
                  </p>
                  <p className="mb-4">
                    <strong>Pros of Letter of Credit:</strong>
                    <ol className={style.listDisc}>
                      <li>
                        Reduces payment risk in international transactions.
                      </li>
                      <li>Boosts business credibility.</li>
                      <li>Secures payment and delivery terms.</li>
                    </ol>
                  </p>
                  <p className="mb-4">
                    <strong>Cons of Letter of Credit:</strong>
                    <ol className={style.listDisc}>
                      <li>Bank charges a fee.</li>
                      <li>Involves detailed paperwork.</li>
                      <li>Limited flexibility in contract terms</li>
                    </ol>
                  </p>
                </section>
                <br />
                <section
                  id="10"
                  ref={(el) =>
                    (sectionRefs.current[sectionRefs.current.length] = el)
                  }
                >
                  <h2 className="text-xl font-semibold mb-3">
                    8. Loans Under Government Schemes
                  </h2>
                  <p className="mb-4">
                    Government-backed loans schemes and funding options are
                    designed to help small and medium enterprises (SMEs) and
                    startups in India by providing favorable terms like less
                    stringent collateral requirements and lower interest rates.
                  </p>
                  <p className="mb-4">
                    Pradhan Mantri Mudra Yojana (PMMY) - This scheme offers
                    Mudra Loans specifically designed to support
                    micro-enterprises. The loans are provided by various banks
                    and financial institutions.
                  </p>
                  <p className="mb-4">
                    These loans are categorized into three types based on
                    business needs:
                  </p>
                  <p className="mb-4">
                    <ol className={style.listDisc}>
                      <li>Shishu - loans up to ₹50,000</li>
                      <li>Kishore - loans from ₹50,001 to ₹5 lakh</li>
                      <li>Tarun - loans from ₹5 lakh to ₹10 lakh</li>
                    </ol>
                  </p>
                  <p className="mb-4">
                    <strong>
                      Credit Guarantee Fund Trust for Micro and Small
                      Enterprises (CGTMSE)
                    </strong>
                    - Under this scheme, the CGTMSE offers credit guarantees to
                    lending institutions, allowing them to extend
                    collateral-free loans up to ₹2 crore to eligible MSMEs.
                  </p>
                  <p className="mb-4">
                    You can also explore more such schemes and options like{" "}
                    <a
                      className="text-[#853047] underline font-bold"
                      href="http://www.standupmitra.in/"
                    >
                      Stand-Up India
                    </a>
                    ,{" "}
                    <a
                      className="text-[#853047] underline font-bold"
                      href="https://www.psbloansin59minutes.com/home"
                    >
                      {" "}PSB Loans in 59 Minutes
                    </a>
                    , and subsidies from the{" "}
                    <a
                      className="text-[#853047] underline font-bold"
                      href="https://www.nsic.co.in/"
                    >
                      {" "}National Small Industries Corporation (NSIC)
                    </a>{" "}
                    , each catering to specific business needs and sectors.
                  </p>
                  <p className="mb-4">
                    <strong>Pros of Government Scheme Loans:</strong>
                    <ol className={style.listDisc}>
                      <li>Lower interest rates due to government support</li>
                      <li>Minimal collateral requirements.</li>
                      <li>Encourages startups and small businesses.</li>
                    </ol>
                  </p>
                  <p className="mb-4">
                    <strong>Cons of Government Scheme Loans:</strong>
                    <ol className={style.listDisc}>
                      <li>Limited funding based on specific criteria.</li>
                      <li>Application process may be lengthy.</li>
                      <li>Often subject to political or economic shifts.</li>
                    </ol>
                  </p>
                </section>
                <br />
                <section
                  id="11"
                  ref={(el) =>
                    (sectionRefs.current[sectionRefs.current.length] = el)
                  }
                >
                  <h2 className="text-xl font-semibold mb-3">Final Take</h2>
                  <p className="mb-4">
                    We have covered the major types of business loans available
                    in India, along with their key advantages and potential
                    drawbacks. By now, you should have a clear sense of which
                    loan types might best suit your business needs. From
                    versatile options like term loans to specialized government
                    schemes, we&#39;ve provided a comprehensive overview to help you
                    make an informed decision and choose the financing that
                    aligns with your growth goals.
                  </p>
                </section>
                <br />
                <section
                  id="13"
                  ref={(el) =>
                    (sectionRefs.current[sectionRefs.current.length] = el)
                  }
                >
                  <h2 className="text-xl font-semibold mb-3">FAQs</h2>
                  <h3 className="text-xl font-semibold mb-3">
                    What is the difference between a term loan and a normal
                    loan?
                  </h3>
                  <p className="mb-4">
                    A term loan is repaid over a fixed period with set
                    installments, typically for large purchases, while a normal
                    loan may refer to any type of loan, including short-term or
                    revolving credit, without specific repayment schedules.
                  </p>
                  <h3 className="text-xl font-semibold mb-3">
                    What is a term loan and CC loan?
                  </h3>
                  <p className="mb-4">
                    A term loan is a lump-sum loan repaid over a specific
                    period, while a CC (Cash Credit) loan provides a borrowing
                    limit against collateral, allowing businesses to draw funds
                    as needed up to that limit.
                  </p>
                  <h3 className="text-xl font-semibold mb-3">
                    What is the limit of a working capital loan?
                  </h3>
                  <p className="mb-4">
                    The limit for a working capital loan depends on factors like
                    business turnover, creditworthiness, and lender policies,
                    typically ranging from 20% to 25% of the annual turnover.
                  </p>
                  <h3 className="text-xl font-semibold mb-3">
                    What is the difference between a term loan and a working
                    capital term loan?
                  </h3>
                  <p className="mb-4">
                    A term loan is for long-term investments, like buying
                    equipment, while a working capital term loan is short-term,
                    aimed at covering daily operational costs with regular
                    repayments.
                  </p>

                  <h3 className="text-xl font-semibold mb-3">
                    Can I get a business loan against property?
                  </h3>
                  <p className="mb-4">
                    Yes, you can{" "}
                    <a
                      className="text-[#853047] underline font-bold"
                      href="https://finvest.ambit.co/secured-business-loan"
                    >
                      secure a business loan
                    </a>{" "}
                    against property, using commercial or residential property
                    as collateral to access larger loan amounts with lower
                    interest rates.
                  </p>

                  <h3 className="text-xl font-semibold mb-3">
                    How much loan can I get against property?
                  </h3>
                  <p className="mb-4">
                    The loan amount against property generally ranges from 50%
                    to 70% of the property&#39;s market value, depending on the
                    lender&#39;s terms and the property&#39;s valuation. To see
                    how much you may qualify for, check your eligibility and
                    discover the secured amount you can access using our secured
                    business loan{" "}
                    <a
                      className="text-[#853047] underline font-bold"
                      href="https://finvest.ambit.co/secured-business-loan"
                    >
                      eligibility calculator.
                    </a>
                  </p>

                  <h3 className="text-xl font-semibold mb-3">
                    What is CC and OD in banking?
                  </h3>
                  <p className="mb-4">
                    CC (Cash Credit) allows businesses to borrow against
                    inventory or receivables up to a limit, while OD (Overdraft)
                    permits withdrawing beyond the account balance, up to a set
                    limit, for short-term needs
                  </p>

                  <h3 className="text-xl font-semibold mb-3">
                    Is an overdraft loan good or bad?
                  </h3>
                  <p className="mb-4">
                    An overdraft loan is helpful for managing short-term cash
                    flow gaps but can be costly if used frequently, as it
                    usually has higher interest rates.
                  </p>
                  <h3 className="text-xl font-semibold mb-3">
                    What is the difference between LC and BG?
                  </h3>
                  <p className="mb-4">
                    An LC (Letter of Credit) guarantees payment to a seller upon
                    meeting conditions, typically in trade. A BG (Bank
                    Guarantee) assures that the bank will cover losses if the
                    borrower defaults on contractual obligations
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
