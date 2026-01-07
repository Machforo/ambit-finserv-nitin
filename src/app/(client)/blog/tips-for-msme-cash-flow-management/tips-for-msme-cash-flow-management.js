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
import image from "../../../../assets/images/cashpay.jpeg";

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
      title: "Document Required for Unecured Business loan",
      link: "/unsecured-business-loan",
    },
  ];


  const crumbs = [
    { label: "Home", path: "/" },
    { label: "Blog", path: `/blog?page=${page}` },
    {
      label: "7 Proven Strategies for Effective MSME Cash Flow Management",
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
      title: "7 Proven Strategies for Effective MSME Cash Flow Management",
    },
    { id: "1", title: "Key Takeaways" },
    { id: "2", title: "What is Cash Flow Management?" },
    { id: "3", title: "1. Financial Planning" },
    { id: "4", title: "2. Managing Working Capital" },
    { id: "5", title: "3. Synchronizing Receivables and Payables" },
    { id: "6", title: "4. Aligning Business Loans with Their Purpose" },
    { id: "7", title: "5. Understanding the Right Amount of Debt" },
    { id: "8", title: "6. EMI & Statutory Liability Reminders" },
    { id: "9", title: "7. Saving for a Rainy Day" },
    { id: "10", title: "Conclusion" },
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
                    7 Proven Strategies for Effective MSME Cash Flow Management
                  </h1>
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
                  <strong>
                    Ever wondered why some businesses do really well while
                    others struggle to stay afloat?
                  </strong>
                  The secret often lies in how they manage their cash flow. In
                  today&#39;s fast-changing business world, good cash flow
                  management and cash flow monitoring isn&#39;t just an
                  option—it&#39;s critical for success. Whether you&#39;re
                  starting a new business or running an established one,
                  understanding and controlling your cash flow can make all the
                  difference. Before diving into the 7 strategies for running a
                  successful business, let us understand what cash flow
                  management is.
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
                        Know Your Cash Flow: Track income and expenses to manage
                        daily costs and plan for growth.
                      </li>
                      <li>
                        Offer Multiple Payment Methods: More options mean faster
                        payments and increased sales.
                      </li>
                      <li>
                        Plan Finances: Use past data to project cash flow and
                        avoid shortages.
                      </li>
                      <li>
                        Watch Your Debt: Keep your debt-to-equity ratio healthy
                        to maintain financial balance.
                      </li>
                      <li>
                        Set Up a Contingency Fund: Save for unexpected costs to
                        keep your business steady.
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
                      What is Cash Flow Management?
                    </h2>
                    <p className="mb-4">
                      <strong>Cash flow management</strong> refers to the
                      process of tracking how much money is coming into your
                      business and how much is going out. For small business
                      owners, especially in the MSME sector, managing and
                      monitoring cash flow means ensuring you have enough funds
                      to cover daily expenses like rent, salaries, and supplies
                      while also planning for future growth. Effective cash flow
                      management helps you avoid shortages and allows you to
                      invest in opportunities that can grow your business.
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
                    1. Financial Planning
                  </h2>
                  <h3 className="text-xl font-semibold mb-3">
                    Tracking Expenses and Revenue Streams
                  </h3>
                  <p className="mb-4">
                    Effective financial planning involves meticulous cash flow
                    monitoring, which includes tracking both fixed and variable
                    expenses—such as rent, salaries, utilities, and inventory
                    costs. Identifying all revenue streams helps maintain a
                    realistic approach, especially when you&#39;re just starting
                    out. If you own a small retail shop, you should regularly
                    track inventory costs and employee salaries to manage these
                    expenses even during slow sales periods.
                  </p>
                  <h3 className="text-xl font-semibold mb-3">
                    Creating Cash Flow Projections
                  </h3>
                  <p className="mb-4">
                    Forecasting sales and predicting cash inflows and outflows
                    is essential for anticipating future financial needs. This
                    process involves estimating future sales based on historical
                    data, market trends, and growth plans, while also
                    considering upcoming costs.
                    <br />
                    An agricultural business may expect higher sales during
                    harvest season but should also plan for increased labour and
                    equipment maintenance expenses.
                  </p>
                  <p>
                    <strong>Tip:</strong>Use historical data and market trends
                    and a cash flow management system to make your projections
                    as accurate as possible.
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
                    2. Managing Working Capital
                  </h2>
                  <h3 className="text-xl font-semibold mb-3">
                    Timing Cash Inflows and Outflows
                  </h3>
                  <p className="mb-4">
                    Aligning cash inflows with outflow obligations is key to
                    smooth daily operations. Strategies include issuing timely
                    invoices, offering discounts for early payments, and
                    negotiating longer payment terms with suppliers. A
                    manufacturing company could negotiate 90-day payment terms
                    with suppliers while offering 60-day terms to customers to
                    balance cash flow.
                  </p>
                  <h3 className="text-xl font-semibold mb-3">
                    How Multiple Payment Options Improves Cash Flow for
                    Businesses?
                  </h3>
                  <p className="mb-4">
                    With multiple payment options you make it easier and faster
                    for customers to pay. For small business owners, providing
                    multiple payment options is a strategic way to improve cash
                    flow, avoid financial crunches, and support business growth.
                  </p>
                  <h4 className="text-lg font-semibold mb-3">
                    Here&#39;s how it can help:
                  </h4>
                  <ul className={style.listDisc}>
                    <li>
                      <strong>Increased Sales:</strong> More payment options
                      mean customers are more likely to make a purchase, leading
                      to higher sales.
                    </li>
                    <li>
                      <strong>Faster Payments:</strong> Quick and convenient
                      payment methods ensure faster receipt of payments,
                      improving cash flow and reducing gaps.
                    </li>
                    <li>
                      <strong>Customer Convenience:</strong> Catering to
                      different payment preferences boosts customer satisfaction
                      and loyalty, leading to steady cash inflow.
                    </li>
                    <li>
                      <strong>Risk Mitigation:</strong> Diversifying payment
                      channels reduces dependence on a single method, minimising
                      the risk of delayed or missed payments.
                    </li>
                  </ul>
                  <h3 className="text-xl font-semibold mb-3">
                    Online Payment Options
                  </h3>
                  <ul className={style.listDisc}>
                    <li>
                      <strong>UPI (Unified Payments Interface):</strong> Instant
                      payments directly from the customer&#39;s bank account to
                      yours with minimal fees.
                    </li>
                    <li>
                      <strong>Mobile Wallets (Paytm, PhonePe, etc.):</strong>{" "}
                      Easy and quick payments via smartphones, popular among
                      younger customers.
                    </li>
                    <li>
                      <strong>Net Banking:</strong> Secure and direct payments
                      from bank accounts, suitable for larger transactions.
                    </li>
                    <li>
                      <strong>Payment Gateways:</strong> Integrate with your
                      website for smooth online transactions, offering various
                      methods like cards, wallets, and UPI.
                    </li>
                  </ul>
                  <h3 className="text-xl font-semibold mb-3">
                    Offline Payment Options
                  </h3>
                  <ul className={style.listDisc}>
                    <li>
                      <strong>Cash Payments:</strong> Traditional method, still
                      preferred by many in India, especially in rural areas.
                    </li>
                    <li>
                      <strong>Cheque Payments:</strong> Used for larger
                      transactions, but slower due to bank processing times.
                    </li>
                    <li>
                      <strong>POS (Point of Sale) Terminals:</strong> Accept
                      card payments in-store, providing convenience for
                      customers who prefer cashless transactions.
                    </li>
                  </ul>
                  <h3 className="text-xl font-semibold mb-3">
                    Hybrid Payment Options
                  </h3>
                  <ul className={style.listDisc}>
                    <li>
                      <strong>Credit/Debit Cards:</strong> Widely used,
                      especially for online purchases, with the benefit of
                      immediate transaction confirmation
                    </li>
                    <li>
                      <strong>Buy Now, Pay Later (BNPL):</strong> Allows
                      customers to purchase immediately and pay in instalments,
                      boosting sales while ensuring you receive payments on
                      time.
                    </li>
                    <li>
                      <strong>Bank Transfers (NEFT/RTGS/IMPS): </strong> Direct
                      bank-to-bank transfers, suitable for businesses with
                      established relationships
                    </li>
                  </ul>
                  <h3 className="text-xl font-semibold mb-3">
                    Using Business Loan for MSME Cash Flow Management
                  </h3>
                  <p className="mb-4">
                    Short-term loans and working capital loans offer quick funds
                    to manage temporary cash shortfalls. They&#39;re perfect for
                    covering daily expenses like rent and salaries without
                    disrupting long-term finances. For example, a seasonal
                    business like an ice cream shop might use a short-term loan
                    to cover increased inventory costs during peak months.
                  </p>
                  <h3 className="text-xl font-semibold mb-3">
                    Immediate Relief with Unsecured Business Loans
                  </h3>
                  <ul className={style.listDisc}>
                    <li>
                      <strong>Fast Disbursement:</strong> Quick access to funds
                      when you need them most.
                    </li>
                    <li>
                      <strong>Flexible Repayment:</strong> Terms that fit your
                      cash flow cycle.
                    </li>
                    <li>
                      <strong>No Collateral Required:</strong> Get business loan
                      without putting up any assets.
                    </li>
                    <li>
                      <strong>Business Continuity:</strong> Maintain smooth
                      operations during off-peak seasons.
                    </li>
                    <li>
                      <strong>Growth Opportunities:</strong> Use the funds to
                      seize opportunities, like bulk purchasing.
                    </li>
                  </ul>
                  <br />

                  <p>
                    <strong>Takeaway:</strong> Use debt wisely to manage cash
                    flow gaps but do not over rely on it.
                  </p>
                  <br />

                  <p>
                    <strong>
                      Need a Quick Cash Flow Boost? [Get a Business Loan Today!]
                    </strong>
                    <br />
                    <br />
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
                    3. Synchronizing Receivables and Payables
                  </h2>
                  <h3 className="text-xl font-semibold mb-3">
                    Aligning Payment Terms
                  </h3>
                  <p>
                    Synchronise the payment terms offered to customers with
                    those agreed upon with suppliers to prevent cash flow
                    issues. Mismatched terms can lead to cash flow gaps.
                    <br />
                    A B2B service provider might offer 60-day payment terms to
                    clients but negotiate 90-day terms with suppliers to ensure
                    sufficient cash flow.
                    <br />
                    Regularly review and adjust payment terms to keep cash flow
                    balanced.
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
                    4. Aligning Business Loans with Their Purpose
                  </h2>
                  <h3 className="text-xl font-semibold mb-3">
                    Matching Assets and Financing
                  </h3>
                  <p>
                    To manage finances effectively, match your business loans
                    with your business needs. Use a long-term loan or secured
                    business loan for buying machinery. This spreads out the
                    cost and eases the impact on your cash flow. However, for
                    day-to-day expenses like purchasing inventory, an unsecured
                    business loan or short-term loan is ideal. It covers
                    immediate needs and is repaid quickly as the inventory turns
                    into sales.
                  </p>
                  <br />
                  <table className="w-full text-left mb-4 border border-black">
                    <thead className="border border-black">
                      <tr className="border border-black w-[50%]">
                        <th className="border border-black p-2 w-[30%]">
                          Aspect
                        </th>
                        <th className="border border-black p-2 w-[30%]">
                          Short-Term Loans
                        </th>
                        <th className="border border-black p-2 w-[50%]">
                          Long-Term Loans
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="border border-black p-2">Purpose</td>
                        <td className="border border-black p-2">
                          Cover immediate, recurring expenses
                        </td>
                        <td className="border border-black p-2">
                          Finance large, long-lasting assets
                        </td>
                      </tr>
                      <tr>
                        <td className="border border-black p-2">Collateral</td>
                        <td className="border border-black p-2">
                          Collateral free loan
                        </td>
                        <td className="border border-black p-2">
                          Asset or collateral is needed
                        </td>
                      </tr>
                      <tr>
                        <td className="border border-black p-2">Examples</td>
                        <td className="border border-black p-2">
                          Line of credit, inventory loans
                        </td>
                        <td className="border border-black p-2">
                          Term loans, equipment financing
                        </td>
                      </tr>

                      <tr>
                        <td className="border border-black p-2">
                          Repayment Period
                        </td>
                        <td className="border border-black p-2">
                          Typically within 1 to 3 years
                        </td>
                        <td className="border border-black p-2">
                          More than 3 years
                        </td>
                      </tr>
                      <tr>
                        <td className="border border-black p-2">
                          Interest Rates
                        </td>
                        <td className="border border-black p-2">
                          Generally higher, due to shorter duration
                        </td>
                        <td className="border border-black p-2">
                          Usually lower, fixed or variable rates over time
                        </td>
                      </tr>
                    </tbody>
                  </table>
                  <h3 className="text-xl font-semibold mb-3">
                    Benefits of Unsecured Business Loans for Cash Flow
                    Management:
                  </h3>
                  <ul className={style.listDisc}>
                    <li>
                      <strong>Better Cash Flow:</strong> Aligning funding with
                      asset needs keeps your cash flow steady.
                    </li>
                    <li>
                      <strong>Lower Risk:</strong> Matching financing to asset
                      life reduces financial strain.
                    </li>
                    <li>
                      <strong>Clear Planning:</strong> Structured repayments
                      make financial planning easier.
                    </li>
                  </ul>
                  <br />

                  <p>
                    <strong>Takeaway:</strong> Align funding with your assets to
                    maintain healthy cash flow and support business growth.
                  </p>
                  <br />

                  <p className="text-[#f30402]">
                    Avail collateral free loan for MSME for improving cash flow
                    management for small business.
                  </p>
                  <br />
                </section>
                <br />
                <section
                  id="7"
                  ref={(el) =>
                    (sectionRefs.current[sectionRefs.current.length] = el)
                  }
                >
                  <h2 className="text-xl font-semibold mb-3">
                    5. Understanding the Right Amount of Debt
                  </h2>
                  <p className="mb-4">
                    <strong>
                      Avoiding Debt Traps by Understanding the Debt-to-Equity
                      Ratio for Your Small Business
                    </strong>
                  </p>
                  <p>
                    The debt-to-equity ratio helps you understand how much of
                    your business is funded by debt compared to your own money
                    (equity).
                    <br />
                    <br />
                    <strong>
                      Debt-to-Equity Ratio Formula: Debt-to-Equity Ratio = Total
                      Debt/Total Equity
                    </strong>
                    <br />
                    <br />
                    For example, if your total debt (like loans) is ₹1,00,000
                    and your equity (money you&#39;ve invested in the business)
                    is ₹2,00,000, then:
                    <br />
                    Debt-to-Equity Ratio = ₹1,00,000/₹2,00,000 = 0.5
                  </p>
                  <h3 className="text-xl font-semibold mb-3 mt-3">
                    What It Means:
                  </h3>
                  <ul className={style.listDisc}>
                    <li>
                      A ratio below 1 means your business has more equity than
                      debt, which is generally safe.
                    </li>
                    <li>
                      A higher ratio means you&#39;re using more borrowed money,
                      which can be risky.
                    </li>
                  </ul>
                  <h3 className="text-xl font-semibold mb-3">
                    Maintaining a Healthy Ratio:
                  </h3>
                  <ol className={style.listDisc}>
                    <li>
                      <strong>Regular Check-ups:</strong> Calculate your ratio
                      every few months to ensure you&#39;re not taking on too
                      much debt
                    </li>
                    <li>
                      <strong>Limit Borrowing:</strong> Only borrow what you can
                      comfortably repay with your current earnings.
                    </li>
                    <li>
                      {" "}
                      <strong>Increase Equity:</strong> Invest more of your own
                      money or retain more profits in the business.
                    </li>
                  </ol>
                  <p className="mb-4">
                    <strong>Tip:</strong> By keeping your debt-to-equity ratio
                    low, you can avoid debt traps and ensure your business
                    remains financially healthy.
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
                    6. EMI & Statutory Liability Reminders
                  </h2>
                  <p className="mb-4">
                    <strong>Adhering to Payment Obligations</strong>
                  </p>
                  <p className="mb-4">
                    Set up automatic payments for EMIs, taxes, and other dues so
                    you don&#39;t miss deadlines. This helps you avoid penalties
                    and keeps your finances in good shape.
                  </p>
                  <p className="mb-4">
                    <strong>Advice:</strong> Use reminders and automatic
                    payments to keep track of deadlines and avoid financial
                    penalties.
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
                    7. Saving for a Rainy Day
                  </h2>
                  <h3 className="text-xl font-semibold mb-3">
                    Building a Contingency Fund
                  </h3>
                  <p className="mb-4">
                    Set up a contingency fund in your budget to cover surprise
                    costs or delays in payments. This extra money helps keep
                    your business steady when things get tough.
                    <br />A service business might save a part of its monthly
                    revenue to cover late client payments or unexpected repairs.
                  </p>
                  <p className="mb-4">
                    <strong>Tip:</strong> Regularly check and update your
                    contingency fund based on your business needs.
                  </p>
                </section>
                <section
                  id="10"
                  ref={(el) =>
                    (sectionRefs.current[sectionRefs.current.length] = el)
                  }
                >
                  <h2 className="text-2xl font-semibold mb-3">Conclusion</h2>
                  <p className="mb-4">
                    Effective cash flow management for small businesses is key
                    to your business&#39;s success and stability. It helps keep
                    your business running smoothly and supports growth. By using
                    good strategies and adapting to changes, you can handle your
                    finances better. Being alert in cash flow management helps
                    you overcome financial problems and generate more profits.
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
