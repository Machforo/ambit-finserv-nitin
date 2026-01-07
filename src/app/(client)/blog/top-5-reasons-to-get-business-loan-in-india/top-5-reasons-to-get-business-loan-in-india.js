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
import image from "../../../../assets/images/blogBus.svg";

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
      label: "Business Loans in India",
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
        "Business Loans in India: Why Businesses Need Them and How to Apply",
    },
    { id: "1", title: "Key Takeaways" },
    { id: "2", title: "Top 5 Reasons to Get a Business Loan in India" },
    { id: "3", title: "1. Starting a New Business" },
    { id: "4", title: "2. Expanding Business Operations" },
    { id: "5", title: "3. Managing Cash Flow Issues" },
    { id: "6", title: "4. Purchasing Equipment or Inventory" },
    { id: "7", title: "5. Handling Emergency Expenses" },
    { id: "8", title: "How to Know When Your Business Needs a Loan" },
    { id: "9", title: "Unsecured Business Loans" },
    { id: "10", title: "Secured Business Loans" },
    { id: "11", title: "Steps to Apply for a Business Loan FAQs" },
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
                    Business Loans in India: Why Businesses Need Them and How to Apply
                  </h1>
                </section>
                <p className="md:ml-[0px] flex items-center gap-1 ml-10 mb-4 text-base font-medium text-gray-400">
                  <IoIosCalendar fill="gray" className="h-5 w-5" /> 27 November
                  2024
                </p>
                <img
                  src={image.src}
                  className="border rounded-md object-cover w-full h-96"
                />
                <SocialMediaIcons />
                <p className="mb-4">
                  Running a business, whether it&#39;s a budding startup or a
                  well-established company, comes with its share of financial
                  hurdles. From managing daily operations to tackling unexpected
                  expenses, financial stability is essential to thrive in
                  today&#39;s competitive market. That&#39;s where business
                  loans can be a game-changer.
                </p>
                <p className="mb-4">
                  If you&#39;ve ever wondered, &#39;Why does my business need a
                  loan?&#39; or &#39;How can borrowing help address financial
                  challenges?&#39;, this blog covers everything you need to
                  know. From identifying common reasons businesses seek loans to
                  understanding the types of loans available and how to apply,
                  we&#39;ll guide you through every step to help you make an
                  informed decision.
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
                        <strong>Recognize Financial Challenges: </strong>
                        Identify issues like cash flow gaps (due to delayed
                        payments) and emergency expenses (like equipment
                        failures) that can affect operations.
                      </li>
                      <li>
                        <strong>Understand Loan Purposes: </strong>
                        Utilize loans strategically for specific needs, such as
                        startup costs (often requiring ₹5 lakh to ₹25 lakh),
                        cash flow management, or funding expansion into new
                        markets.{" "}
                      </li>
                      <li>
                        <strong>Know Your Loan Options: </strong>
                        Choose between secured loans (backed by assets and often
                        with lower interest rates) and unsecured loans (which
                        have higher rates but quicker approval) based on your
                        risk profile (the assessment of a borrower&#39;s
                        financial stability and ability to repay a loan){" "}
                      </li>
                      <li>
                        <strong>Assess Financial Health: </strong>
                        Regularly analyse key metrics like cash flow statements
                        and profit margins to determine when you may need a
                        loan.{" "}
                      </li>
                      <li>
                        <strong>Prepare for Application: </strong>
                        Gather essential documents (such as tax returns and
                        financial statements) and compare lenders&#39; terms
                        (interest rates, repayment periods) to enhance your
                        chances of approval.{" "}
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
                      Top 5 Reasons Why Businesses Need Loans
                    </h2>
                    <p className="mb-4">
                      Business loans play a vital role in overcoming challenges
                      and fueling growth. Whether you&#39;re a startup or an
                      established enterprise, a loan can provide the financial
                      boost needed to address key hurdles.
                    </p>
                    <p className="mb-4">
                      Here are the top 5 reasons why businesses often require
                      loans:
                    </p>
                    <ul className={style.listDecimal}>
                      <li>Starting a New Business</li>
                      <li>Expanding Business Operations</li>
                      <li>Managing Cash Flow Issues</li>
                      <li>Purchasing Equipment or Inventory</li>
                      <li>Handling Emergency Expenses</li>
                    </ul>
                    <p className="mb-4">
                      Let&#39;s dive into each of these scenarios in detail.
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
                    1. Starting a New Business
                  </h2>
                  <p className="mb-4">
                    Getting a business off the ground requires substantial
                    upfront investment. Entrepreneurs need capital for various
                    essentials, such as:
                  </p>
                  <ul className={style.listDisc}>
                    <li>Renting office or store space.</li>
                    <li>Purchasing inventory and equipment.</li>
                    <li>Hiring employees and running marketing campaigns.</li>
                  </ul>
                  <p className="mb-4">
                    A <strong>startup loan</strong> bridges the gap when
                    personal savings or initial funding falls short. It provides
                    entrepreneurs with the resources to launch their ventures
                    without financial strain.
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
                    2. Expanding Business Operations
                  </h2>
                  <p className="mb-4">
                    When it&#39;s time to scale your business, additional
                    funding is often required. Expansion can include:
                  </p>
                  <ul className={style.listDisc}>
                    <li>Opening new locations.</li>
                    <li>Upgrading equipment or technology.</li>
                    <li>Hiring more staff.</li>
                  </ul>

                  <p className="mb-4">
                    These investments are crucial for growth but can be
                    expensive. A <strong>business expansion loan</strong>{" "}
                    ensures you have the necessary funds to grow without
                    disrupting existing operations{" "}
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
                    3. Managing Cash Flow Issues
                  </h2>
                  <p className="mb-4">
                    Cash flow challenges are one of the most common problems
                    businesses face, especially small and medium-sized
                    enterprises (SMEs). Causes include:{" "}
                  </p>
                  <ul className={style.listDisc}>
                    <li>Delayed payments from clients.</li>
                    <li>Seasonal fluctuations in revenue.</li>
                    <li>High operational costs exceeding immediate income.</li>
                  </ul>

                  <p className="mb-4">
                    A <strong>cash flow loan</strong> helps businesses meet
                    immediate financial obligations, such as salaries, rent, and
                    vendor payments, keeping operations running smoothly until
                    revenues stabilize.{" "}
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
                    4. Purchasing Equipment or Inventory
                  </h2>
                  <p className="mb-4">
                    Businesses often rely on equipment, machinery, or large
                    inventories to operate effectively. Common scenarios
                    include:{" "}
                  </p>
                  <ul className={style.listDisc}>
                    <li>
                      A manufacturing company needing new machinery to boost
                      production.
                    </li>
                    <li>
                      A retail business requiring bulk inventory purchases ahead
                      of peak seasons.
                    </li>
                  </ul>

                  <p className="mb-4">
                    An <strong>equipment or inventory</strong> loan allows
                    businesses to invest in these essentials without depleting
                    their cash reserves, ensuring operations remain
                    uninterrupted.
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
                    5. Handling Emergency Expenses
                  </h2>
                  <p className="mb-4">
                    Emergencies are unpredictable and can strain business
                    finances. Examples include:{" "}
                  </p>
                  <ul className={style.listDisc}>
                    <li>Sudden equipment breakdowns. </li>
                    <li>Urgent repairs or replacements.</li>
                    <li>
                      Economic disruptions impacting day-to-day operations.
                    </li>
                  </ul>

                  <p className="mb-4">
                    An <strong>emergency business loan</strong> provides quick
                    access to funds, helping businesses address unforeseen
                    expenses without compromising financial stability.{" "}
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
                    How to Know When Your Business Needs a Loan
                  </h2>
                  <p className="mb-4">
                    Running a business is no easy task, and financial challenges
                    often crop up when least expected. Whether you&#39;re just
                    starting out or scaling operations, here are some of the
                    most common hurdles businesses encounter:{" "}
                  </p>
                  <h3 className="text-lg font-semibold mb-3">
                    1. Cash Flow Gaps
                  </h3>
                  <p className="mb-4">
                    Even thriving businesses can face cash flow problems. These
                    arise due to:
                  </p>
                  <ul className={style.listDisc}>
                    <li>Delayed payments from clients. </li>
                    <li>Seasonal downturns in sales.</li>
                    <li>
                      Unexpected increases in operational costs. Such gaps make
                      it challenging to cover day-to-day expenses like salaries,
                      rent, and inventory.
                    </li>
                  </ul>
                  <h3 className="text-lg font-semibold mb-3">
                    2. Expansion Needs
                  </h3>

                  <p className="mb-4">
                    Growth is exciting, but it comes with significant costs.
                    Businesses often need funds for:{" "}
                  </p>
                  <ul className={style.listDisc}>
                    <li>Hiring new staff across all levels. </li>
                    <li>Investing in equipment or technology upgrades.</li>
                    <li>Opening new offices or expanding into new markets.</li>
                  </ul>
                  <h3 className="text-lg font-semibold mb-3">
                    3. Emergency Expenses
                  </h3>
                  <p className="mb-4">
                    Unforeseen expenses, like equipment breakdowns, urgent
                    repairs, or market disruptions, can drain your finances.
                    Without a safety net, these emergencies can impact
                    operations and customer satisfaction.
                  </p>
                  <h3 className="text-lg font-semibold mb-3">
                    4. Evaluating Financial Health and Loan Repayment Capacity
                  </h3>
                  <p className="mb-4">
                    Before taking a loan, assess your financial health by
                    analyzing:
                  </p>
                  <ul className={style.listDisc}>
                    <li>
                      <strong>Cash Flow and Revenue Stability: </strong>
                      If cash flow is consistently tight or you&#39;re missing
                      growth opportunities due to insufficient funds, it&#39;s a
                      strong indicator that a loan is needed.
                    </li>
                    <li>
                      <strong>Repayment Capacity: </strong>
                      Evaluate your ability to repay based on current revenue,
                      future income projections, and existing financial
                      obligations. Borrowing responsibly prevents unnecessary
                      strain on your finances.
                    </li>
                  </ul>
                  <h3 className="text-lg font-semibold mb-3">
                    5. Benefits of Securing a Loan
                  </h3>
                  <p className="mb-4">
                    Business loans offer several advantages that can drive
                    success:
                  </p>
                  <ul className={style.listDisc}>
                    <li>
                      <strong>Financial Flexibility: </strong>
                      Ensure liquidity for daily operations and unexpected
                      needs.
                    </li>
                    <li>
                      <strong>Growth Opportunities: </strong> Capitalize on
                      expansion, new product launches, or entering new markets.
                    </li>
                    <li>
                      <strong>Improved Cash Flow: </strong>
                      Maintain smooth operations by bridging financial gaps.
                    </li>
                    <li>
                      <strong>Building Credit: </strong>
                      Regular repayments can boost your business credit score,
                      making it easier to secure financing in the future.
                    </li>
                  </ul>
                  <p className="mb-4">
                    <a className="text-[#853047] underline font-bold" href="https://finvest.ambit.co/apply">
                      Getting a business loan
                    </a>{" "}
                    can provide the financial support needed to address these
                    challenges. It can stabilize cash flow, cover emergency
                    expenses, and fuel your growth ambitions without putting
                    pressure on existing resources.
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
                    Types of Business Loans to Consider
                  </h2>
                  <p className="mb-4">
                    Choosing the right type of business loan depends on your
                    unique financial requirements. Here&#39;s an overview of two
                    common loan options to help you make an informed decision:{" "}
                  </p>
                </section>
                <section
                  id="10"
                  ref={(el) =>
                    (sectionRefs.current[sectionRefs.current.length] = el)
                  }
                >
                  <h2 className="text-2xl font-semibold mb-3">
                    Unsecured Business Loans
                  </h2>
                  <p className="mb-4">
                    <a className="text-[#853047] underline font-bold" href="https://finvest.ambit.co/unsecured-business-loan">
                      Unsecured business loans{" "}
                    </a>
                    are an excellent choice for businesses needing quick access
                    to funds without the need to pledge assets as collateral.
                    These loans are ideal for short-term needs like managing
                    cash flow gaps or covering urgent operational costs. Since
                    these loans carry higher risk for lenders, they often come
                    with slightly higher interest rates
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
                    Secured Business Loans
                  </h2>
                  <p className="mb-4">
                    <a className="text-[#853047] underline font-bold" href="https://finvest.ambit.co/unsecured-business-loan">
                      Secured business loans,{" "}
                    </a>
                    backed by assets such as property, equipment, or inventory,
                    are ideal for long-term investments. Since these loans
                    reduce the lender&#39;s risk, they come with lower interest
                    rates and higher borrowing limits. They are perfect for
                    purposes like:{" "}
                  </p>
                  <ul className={style.listDisc}>
                    <li>Business expansion.</li>
                    <li>Purchasing high-value machinery or assets.</li>
                  </ul>
                  <p className="mb-4">
                    Deciding between secured and unsecured loans depends on your
                    business&#39;s financial situation and objectives. Unsecured
                    loans are ideal for immediate, short-term needs, while
                    secured loans provide better terms for long-term
                    investments, such as expanding operations or acquiring
                    equipment
                  </p>
                  <p>
                    To better understand{" "}
                    <a className="text-[#853047] underline font-bold" href="https://finvest.ambit.co/blog/how-to-choose-the-right-business-loan-in-india">
                      how to choose the right business loan in India,
                    </a>{" "}
                    explore practical steps that can help align your decision
                    with your business goals.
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
                    Steps to Apply for a Business Loan
                  </h2>
                  <p className="mb-4">
                    Follow these five simple steps to apply for a business loan
                    in India and secure the funding your business needs:
                  </p>
                  <ul className={style.listDisc}>
                    <li>
                      Decide whether you need a{" "}
                      <a className="text-[#853047] underline font-bold" href="https://finvest.ambit.co/apply/secured-business-loan">
                        secured business loan
                      </a>{" "}
                      for long-term investments or an{" "}
                      <a className="text-[#853047] underline font-bold" href="https://finvest.ambit.co/apply/unsecured-business-loan">
                        unsecured business loan
                      </a>{" "}
                      for short-term financial needs.
                    </li>
                    <li>
                      Check the business loan eligibility criteria and gather
                      required documents like financial statements, tax returns,
                      and proof of business operations.
                    </li>
                    <li>
                      Compare lenders to find the best{" "}
                      <a  className="text-[#853047] underline font-bold" href="https://finvest.ambit.co/blog/business-loan-interest-rates-factors">
                        business loan interest rates,
                      </a>{" "}
                      repayment terms, and loan amounts that match your
                      requirements.
                    </li>
                    <li>
                      Accurately fill out the{" "}
                      <a className="text-[#853047] underline font-bold" href="https://finvest.ambit.co/apply">
                        business loan application
                      </a>{" "}
                      and attach all necessary documents before submitting it
                      online or offline.
                    </li>
                    <li>
                      Wait for the loan approval process, which typically takes
                      3–4 working days, depending on the lender.
                    </li>
                  </ul>
                  <p>
                    For expert assistance and a hassle-free experience,{" "}
                    <a className="text-[#853047] underline font-bold" href="tel:+919115998000">give us a missed call,</a> and
                    our team will guide you through the process.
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
                    Frequently Asked Questions (FAQs)
                  </h2>
                  <br />
                  <h3>
                    <strong>Why do businesses need loans?</strong>
                  </h3>
                  Businesses need loans for various reasons like managing cash
                  flow, expanding operations, purchasing equipment, and covering
                  unexpected expenses.
                  <br />
                  <br />
                  <h3>
                    <strong>How do loans help businesses?</strong>
                  </h3>
                  Loans provide the capital necessary to maintain daily
                  operations, invest in growth opportunities, and cover
                  emergency expenses.
                  <br />
                  <br />
                  <h3>
                    <strong>
                      What types of loans are available for businesses?
                    </strong>
                  </h3>
                  Businesses can opt for secured loans, which require
                  collateral, or unsecured loans, which do not require
                  collateral but may have higher interest rates.
                  <br />
                  <br />
                  <h3>
                    <strong>
                      When should a business consider taking a loan?
                    </strong>
                  </h3>
                  A business should consider taking a loan when it faces cash
                  flow issues, needs capital for expansion, or has significant
                  one-time expenses. <br />
                  <br />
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
