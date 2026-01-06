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
import image from "../../../../assets/images/cibil.png";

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
      label:
        "CIBIL Score: Importance, Ranges, and 5 Essential Tips to Boost Your Credit",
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
      title: "Why CIBIL Score is Crucial for Business Loans",
    },
    { id: "3", title: "What is a CIBIL Score?" },
    { id: "4", title: "Why a Good CIBIL Score Matters for Loan Approval" },
    { id: "5", title: "CIBIL Score Ranges Explained" },
    { id: "6", title: "5 Essential Tips to Boost Your CIBIL Score" },
    { id: "7", title: "Monitor Your Credit Report" },
    { id: "8", title: "Pay Off Debts on Time" },
    { id: "9", title: "Keep Credit Utilization Low" },
    { id: "10", title: "Avoid New Credit Applications" },
    { id: "11", title: "Regularly Check Your CIBIL Score" },
    { id: "12", title: "FAQs About How to improve CIBIL Score" },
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
                    CIBIL Score: Importance, Ranges, and 5 Essential Tips to
                    Boost Your Credit
                  </h1>
                </section>
                <p className="md:ml-[0px] flex items-center gap-1 ml-10 mb-4 text-base font-medium text-gray-400">
                  <IoIosCalendar fill="gray" className="h-5 w-5" /> 2 September
                  2024
                </p>
                <img
                  src={image.src}
                  className="border rounded-md object-cover w-full h-96"
                />
                <SocialMediaIcons />
                <section
                  id="1"
                  ref={(el) =>
                    (sectionRefs.current[sectionRefs.current.length] = el)
                  }
                  className="z-10"
                >
                  <div className="relative w-full p-4 pb-2  ">
                    <p className="mb-4">
                      Ever wonder why some businesses get loans easily while
                      others hit roadblocks? The answer often comes down to a
                      strong credit score. In today&#39;s competitive business
                      environment, having a solid CIBIL score is crucial for
                      getting quick loans on terms that are favourable to you.
                    </p>
                    <p className="mb-4">
                      For MSMEs looking to grow, boosting your credit score is
                      essential. If you&#39;re also wondering how can I improve
                      my CIBIL score, this blog will guide you through it.
                      Following some simple steps will help you improve your
                      CIBIL score and increase your chances with NBFCs and
                      lenders. Let&#39;s get your credit score working for you!
                    </p>
                  </div>
                </section>
                <br />
                <div className="relative w-full p-4 pb-2  ">
                  <div className="absolute bottom-0 right-0 w-1/3 h-14 border-r-2 border-b-2 border-r-[#F30402] border-b-[#F30402]"></div>
                  <div className="absolute top-0 left-0 w-1/3 h-14 bg-transparent border-l-2 border-l-[#F30402] border-t-2 border-t-[#F30402]"></div>
                  <h2 className="text-2xl font-semibold mb-3">Key Takeaways</h2>
                  <ul className={style.listDisc}>
                    <li>
                      A higher CIBIL score increases your chances of loan
                      approval with better interest rates.
                    </li>
                    <li>
                      Regularly see your credit report for errors and correct
                      them to improve your credit score.
                    </li>
                    <li>
                      Paying outstanding debts on time is crucial for
                      maintaining a good credit score.
                    </li>
                    <li>
                      Maintain your credit utilisation below 30% to boost your
                      CIBIL score.
                    </li>
                    <li>
                      Avoid opening multiple new credit accounts to prevent a
                      drop in your score.
                    </li>
                  </ul>
                </div>

                <section
                  id="3"
                  ref={(el) =>
                    (sectionRefs.current[sectionRefs.current.length] = el)
                  }
                >
                  <h2 className="text-xl font-semibold mb-3">
                    What is a CIBIL Score?
                  </h2>
                  <p className="mb-4">
                    A CIBIL score is a number that reflects how well you manage
                    credit, such as loans or credit cards. Generated by
                    TransUnion CIBIL, a major credit bureau in India, it helps
                    lenders decide if they can trust you to repay a loan. The
                    CIBIL score ranges from 300 to 900. It&#39;s like a
                    financial report card: the higher your score, the better
                    your chances of getting loans or credit with favourable
                    terms
                  </p>
                  <p className="mb-4">
                    Use our{" "}
                    <a
                      className="text-[#853047] underline font-bold"
                      href="https://finvest.ambit.co/unsecured-business-loan"
                    >
                      Loan Eligibility Calculator
                    </a>{" "}
                    now to check how much you can borrow based on your CIBIL
                    score and unlock fast, hassle-free loan options tailored for
                    you!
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
                    Why is the CIBIL Score Important?
                  </h2>
                  <p className="mb-4">
                    For anyone in India, especially those running small
                    businesses or looking to get a loan, a good CIBIL score is
                    significant. Here&#39;s why:
                  </p>
                  <ul className={style.listDisc}>
                    <li>
                      <strong>Loan Approval:</strong> Banks and NBFCs review
                      your CIBIL score before approving loans. Your chances of
                      approval increases with a higher credit score.
                    </li>
                    <li>
                      <strong>Interest Rates:</strong> A higher score can help
                      you get loans at lower interest rates. It enables you to
                      save money in the long run.
                    </li>
                    <li>
                      <strong>Credit Limit:</strong> If your score is high, you
                      may get higher credit limits on credit cards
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
                    CIBIL Score Range and What It Means
                  </h2>
                  <table className="w-full text-left mb-4 border border-black">
                    <thead className="border border-black">
                      <tr className="border border-black w-[50%]">
                        <th className="border border-black p-2 w-[30%]">
                          CIBIL Score Range
                        </th>
                        <th className="border border-black p-2 w-[30%]">
                          Rating
                        </th>
                        <th className="border border-black p-2 w-[50%]">
                          What It Means
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="border border-black p-2">750 - 900</td>
                        <td className="border border-black p-2">Excellent</td>
                        <td className="border border-black p-2">
                          Very likely to get loan approval with the best
                          interest rates.
                        </td>
                      </tr>
                      <tr>
                        <td className="border border-black p-2">650 - 749</td>
                        <td className="border border-black p-2">Good</td>
                        <td className="border border-black p-2">
                          Good chances of approval; you may get competitive
                          interest rates.
                        </td>
                      </tr>
                      <tr>
                        <td className="border border-black p-2">550 - 649</td>
                        <td className="border border-black p-2">Average</td>
                        <td className="border border-black p-2">
                          You might face challenges in getting loans; higher
                          interest rates likely.
                        </td>
                      </tr>

                      <tr>
                        <td className="border border-black p-2">300 - 549</td>
                        <td className="border border-black p-2">Poor</td>
                        <td className="border border-black p-2">
                          High risk for lenders; very low to no chance of loan
                          approval.
                        </td>
                      </tr>
                    </tbody>
                  </table>
                  <p>
                    <strong>Key Takeaway:</strong> Aiming for a CIBIL score of
                    750 or above is ideal for getting loans easily and at lower
                    interest rates.
                  </p>
                  <p className="mb-4">
                    <strong>Additional Note:</strong> The CIBIL score is just
                    one type of credit score in India. Other credit bureaus like
                    <strong>Experian</strong>, <strong>Equifax</strong>, and{" "}
                    <strong>CRIF High Mark</strong> also generate credit scores
                    based on your financial history. Each bureau may have some
                    variations in how they calculate these scores but the main
                    factors remain the same like your payment history, length of
                    credit history, credit utilisation, and types of credit
                    used.
                  </p>
                  <p className="mb-4">
                    Want to see where you stand? Check your{" "}
                    <a
                      href="https://finvest.ambit.co/unsecured-business-loan"
                      className="text-[#853047] underline font-bold"
                    >
                      unsecured business loan eligibility
                    </a>{" "}
                    now with our easy-to-use calculator and take a step toward
                    improving your financial future!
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
                    5 important tips to improve your credit score
                  </h2>
                  <p>
                    If you are thinking about how can I increase CIBIL score,
                    follow these tips.
                  </p>
                </section>

                <section
                  id="7"
                  ref={(el) =>
                    (sectionRefs.current[sectionRefs.current.length] = el)
                  }
                >
                  <h3 className="text-xl font-semibold mb-3 mt-3">
                    1. Keep an eye on your credit report regularly
                  </h3>
                  Having an accurate and up-to-date credit profile boosts your
                  chances of getting business loans.
                  <ul className={style.listDisc}>
                    <li>
                      Check your credit report for mistakes to improve your
                      credit score.
                    </li>
                    <li>
                      Get a copy of your credit report from the CIBIL website.
                    </li>
                    <li>
                      Look through it carefully for mistakes or differences.
                    </li>
                    <li>
                      If you find any errors, raise them immediately with the
                      credit bureau.
                    </li>
                    <li>
                      Fixing errors can raise your credit score and make you a
                      more reliable borrower.
                    </li>
                  </ul>
                </section>
                <h3 className="text-xl font-semibold mb-3">
                  2. Clear any outstanding debts
                </h3>
                <p className="mb-4">
                  If your question is how to increase your CIBIL score
                  immediately, it&#39;s important to understand that building a
                  good credit score takes proper planning and time. Start by
                  clearing any pending debts and paying your credit bills on
                  time. Regularly paying off debts reduces your overall
                  liabilities and boosts your credit score. This shows lenders
                  that you&#39;re reliable to return the borrowed loan or
                  credit.
                </p>

                <section
                  id="8"
                  ref={(el) =>
                    (sectionRefs.current[sectionRefs.current.length] = el)
                  }
                >
                  <h4 className="text-lg font-semibold mb-3">
                    1. Pay Off Debts:
                  </h4>
                  <ul className={style.listDisc}>
                    <li>Start by paying off high-interest debts first.</li>
                    <li>
                      Talk to your lenders or creditors about payment plans you
                      can handle.
                    </li>
                    <li>
                      Pay at least the minimum on all debts to avoid negative
                      marks.
                    </li>
                  </ul>
                </section>

                <h4 className="text-lg font-semibold mb-3">
                  2. Pay On Time, Every Time:
                </h4>
                <ul className={style.listDisc}>
                  <li>
                    Paying bills on time shows you&#39;re good with money.
                  </li>
                  <li>Set reminders or automate payments to stay on track.</li>
                  <li>Missing payments hurts your Cibil score.</li>
                </ul>
                <h4 className="text-lg font-semibold mb-3">
                  3. Combine Your Debts:
                </h4>
                <ul className={style.listDisc}>
                  <li>Think about putting all your debts into one loan.</li>
                  <li>
                    It makes payments easier and helps you avoid missing them.
                  </li>
                </ul>
                <h4 className="text-lg font-semibold mb-3">
                  4. Have Less Debt Compared to What You Make:
                </h4>
                <ul className={style.listDisc}>
                  <li>
                    When you owe less compared to what you earn, it looks good
                    on your credit report.
                  </li>
                  <li>
                    Being responsible with your debt makes lenders trust you
                    more.
                  </li>
                </ul>

                <section
                  id="9"
                  ref={(el) =>
                    (sectionRefs.current[sectionRefs.current.length] = el)
                  }
                >
                  <h3 className="text-xl font-semibold mb-3">
                    3. Keeping Your Credit Utilisation Low
                  </h3>
                  <p className="mb-4">
                    If you are wondering how to increase your CIBIL score
                    quickly, you can start by keeping your credit utilisation
                    low. Use only a small portion of your credit limit. For
                    example, if your limit is ₹20,000, try to use less than
                    ₹6,000. If you regularly check your balances it will help
                    you manage your credit prudently and improve your score over
                    time.
                  </p>
                  <p className="mb-4">Tips to keep your credit usage low: </p>
                  <ul className={style.listDisc}>
                    <li>
                      <strong>Aim for Below 30%:</strong> Keep your credit card
                      balances under 30 to 40% of your total credit limit.
                      Higher usage can signal financial stress to lenders and
                      hurt your credit score.
                    </li>
                    <li>
                      <strong>Spread Out Your Spending:</strong> If possible,
                      distribute your spending across multiple credit cards.
                      This helps keep each card’s utilisation low.
                    </li>
                    <li>
                      <strong>Request increase in your Credit limit:</strong>{" "}
                      Consider asking for more credit limit to lower your credit
                      utilisation ratio. This can help improve how lenders see
                      your credit health.
                    </li>
                  </ul>
                </section>
                <p className="mb-4">
                  A higher credit limit is simply the maximum amount of money
                  you can borrow on your credit card. For example, if your
                  current limit is ₹20,000, and you ask for a higher limit of
                  ₹30,000, you can spend more without using too much of your
                  available credit. This helps show lenders that you’re managing
                  your credit well.
                </p>

                <section
                  id="10"
                  ref={(el) =>
                    (sectionRefs.current[sectionRefs.current.length] = el)
                  }
                >
                  <h3 className="text-xl font-semibold mb-3">
                    4. Avoid Opening Multiple New Credit Accounts
                  </h3>
                  <ul className={style.listDisc}>
                    <li>
                      <strong>Limit New Accounts:</strong> Opening too many new
                      credit accounts can lower your CIBIL score and make
                      lenders view you as a higher financial risk.
                    </li>
                    <li>
                      <strong>Hard Inquiries:</strong> Each time you apply for
                      new credit, a &#39;hard inquiry&#39; is recorded on your
                      report, causing a temporary dip in your credit score.
                    </li>
                    <li>
                      <strong>Focus on Existing Credit:</strong> Instead of
                      opening new accounts, focus on managing your current
                      credit responsibly.
                    </li>
                    <li>
                      <strong>Build Credit Carefully:</strong> Work on building
                      a strong payment history and keeping your credit
                      utilisation low. This is one way to improve your credit
                      score effectively.
                    </li>
                    <li>
                      <strong>Quality Over Quantity:</strong> It&#39;s better to
                      have a few well-managed accounts than many new ones when
                      trying to improve your credit score.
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
                    By focusing on these practices, you can naturally work on
                    how to improve your credit score over time.
                  </p>
                  <h3 className="text-xl font-semibold mb-3">
                    5. Regularly Monitor Your CIBIL Score
                  </h3>
                  <ul className={style.listDisc}>
                    <li>
                      <strong>Check Your Credit Report Often:</strong> Regularly
                      review your credit report to stay on top of your credit
                      score.
                    </li>
                    <li>
                      <strong>Catch Errors Early:</strong> If you spot any
                      mistakes, contact the credit bureau immediately to correct
                      them.
                    </li>
                    <li>
                      <strong>Track Your Progress:</strong> Monitoring your
                      score helps you see where you stand and make adjustments
                      to your spending habits if needed.
                    </li>
                  </ul>
                  <p className="mb-4">
                    If you&#39;re finding it tough to improve your CIBIL score,
                    think about getting help from a financial advisor. They can
                    provide strategies that fit your situation. It’s okay to ask
                    for help. Professional advice can improve your credit
                    quickly and help you reach your financial goals.
                  </p>
                  <p className="mb-4">
                    Boosting credit score is key to get better business loans in
                    India and that too on time. Credit score improvement can
                    lead to lower loan rates, more approvals, and greater
                    financial stability. Remember, good financial habits and
                    patience will pay off in the long run
                  </p>
                </section>
                <section id="12" ref={(el) => (sectionRefs.current[sectionRefs.current.length] = el)}>
                  <h2 className="text-xl font-semibold mb-3">
                    FAQs About How to improve CIBIL Score </h2>
                    <ol className={style.listDecimal}>
                      <li className="mb-3"> <strong>What is a CIBIL Score and why is it important?</strong> The CIBIL score is a 300–900 number that reflects your credit-worthiness in India. It's used by lenders to evaluate your loan or credit-card applications.</li>
                      <li className="mb-3"> <strong>What credit-score range is considered good or excellent?</strong> A CIBIL score of 750–900 is classed as "Excellent", offering the best chances for approval at favourable terms.</li>
                      <li className="mb-3"> <strong>How can I check and correct errors in my CIBIL report?</strong> Regularly review your CIBIL report for inaccuracies (e.g., incorrect balances or duplicate entries) and raise a dispute with the bureau to get them fixed. </li>
                      <li className="mb-3"> <strong>What are the key steps to improve my CIBIL score quickly?</strong> Clear outstanding debts, pay all bills on time, keep credit-utilisation under about 30%, avoid opening many new accounts, and monitor your credit report consistently. </li>
                      <li className="mb-3"> <strong>How soon can I expect my CIBIL score to improve after making changes?</strong> While some improvement can show in a few months, meaningful gains typically take 6-12 months of consistent positive behaviour (e.g., timely payments, low utilisation). </li>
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
