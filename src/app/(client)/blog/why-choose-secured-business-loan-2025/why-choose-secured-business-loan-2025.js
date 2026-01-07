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
import image from "../../../../assets/images/Secured-Business-loan.png";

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
      title: "Why Choose a Secured Business Loan in 2025",
      link: "/blog/why-choose-secured-business-loan-2025",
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
      label: "Why Choose a Secured Business Loan in 2025",
      path: "",
    },
  ];
  const topics = [
    "Secured Business Loans",
    "Business Financing",
    "Loan Options",
    "Business Growth",
  ];

  const headings = [
    {
      id: "0",
      title: "Why Should You Choose a Secured Business Loan in 2025",
    },
    { id: "1", title: "Top 5 Reasons to Get a Secured Business Loan" },
    { id: "2", title: "Lower interest rates = Lower cost of borrowing" },
    { id: "3", title: "Higher loan amounts for bigger growth plans" },
    { id: "4", title: "Longer repayment tenure = Easier cash flow management" },
    { id: "5", title: "Easier approval process, even with moderate credit history" },
    { id: "6", title: "Tax benefits: Save while you borrow" },
    { id: "7", title: "Let's do a comparison!" },
    { id: "8", title: "Conclusion" },
    { id: "9", title: "FAQs" },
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
                  <h1>
                    Why Should You Choose a Secured Business Loan in 2025
                  </h1>
                </section>
                <p className="md:ml-[0px] flex items-center gap-1 ml-10 mb-4 text-base font-medium text-gray-400">
                  <IoIosCalendar fill="gray" className="h-5 w-5" /> {new Date().toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric' })}
                </p>
                <img
                  src={image.src}
                  className="border rounded-md object-cover w-full h-96"
                  alt="Secured Business Loan"
                />
                <SocialMediaIcons />
                <p className="mb-4">
                  Secured business loans are collateralized loans where the applicant has to pledge their property against the loan. Most business owners or SME owners have the opportunity to grow their businesses through these loans, but they are afraid that this might lead to their property getting seized.
                </p>
                <p className="mb-4">
                  There is so much you want to do, but you can&#39;t due to lack of funds maybe, probably a cashflow problem. But <a className="text-[#853047] underline font-bold" href="https://finvest.ambit.co/secured-business-loan">secured business loans</a> help overcome all these problems and focus on real growth.
                </p>
                <p className="mb-4">
                  While we say that secured business loans are great, you can evaluate your options. But we are confident that once you understand the benefits of secured business loans, you will change your mind about it. Let&#39;s take you through them.
                </p>

                <section
                  id="1"
                  ref={(el) =>
                    (sectionRefs.current[sectionRefs.current.length] = el)
                  }
                  className="z-10 mt-4"
                >
                  <h2 className="text-2xl font-semibold mb-3">
                    Top 5 Reasons to Get a Secured Business Loan
                  </h2>
                  <p className="mb-4">
                    Secured business loans help in managing finances, taking tax benefits and building a credit history, cashflow management etc. But unsecured loans help you do the same, then why should you take a preferred loan. Let&#39;s discuss the 5 big advantages of taking a secured business loan:
                  </p>
                </section>
                <br />

                <section
                  id="2"
                  ref={(el) =>
                    (sectionRefs.current[sectionRefs.current.length] = el)
                  }
                >
                  <h2 className="text-xl font-semibold mb-3">
                    Lower interest rates = Lower cost of borrowing
                  </h2>
                  <p className="mb-4">
                    Business loans can be tricky, picking the wrong ones can drain your savings and profits into EMIs. <a className="text-[#853047] underline font-bold" href="https://finvest.ambit.co/secured-business-loan">Secured business loans</a> offer better interest rates which translates to lower cost of borrowing, in turn, increasing your profits. How, you ask? Simple, your payable EMIs against your loan go down, which can then be saved as a part of profit.
                  </p>
                  <p className="mb-4">
                    And why does it happen? Again, simple. You pledge a collateral like a house, expensive machinery, or inventory. These collaterals help banks realize that if, by chance, you default on EMIs, it can be recovered through these collaterals.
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
                    Higher loan amounts for bigger growth plans
                  </h2>
                  <p className="mb-4">
                    Business growth will always require monetary input as it is a function of bigger space, more inventory, and maybe equipment and machinery. While short-term goals can be met with healthy cashflow, you will need higher sums to meet your long-term goals.
                  </p>
                  <p className="mb-4">
                    As a business we always dream of expanding our operations or investing in cutting-edge equipment, right?
                  </p>
                  <p className="mb-4">
                    Secured loans can make those dreams a reality. By leveraging your assets as collaterals, you can access significantly larger loan amounts. Lenders are more comfortable offering large sums when there&#39;s a tangible asset as security.
                  </p>
                  <p className="mb-4">
                    For instance, with a product like 
                      Ambit Finvest Vyapar Loan, you could potentially access funding up to ₹50 crore. That&#39;s a game-changer! Unsecured loans often come with much lower caps (ranging around ₹1-2 crore), limiting your growth potential.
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
                    Longer repayment tenure = Easier cash flow management
                  </h2>
                  <p className="mb-4">
                    Secured business loans usually come with a longer repayment tenure. The reason is that you can get a bigger loan for a longer tenure, as compared to an <a className="text-[#853047] underline font-bold" href="https://finvest.ambit.co/unsecured-business-loan">unsecured business loan</a>.
                  </p>
                  <p className="mb-4">
                    Longer tenure with fixed payments can help manage your cash flow better. Longer tenures mean lower EMIs, reducing the strain on monthly cash flows and providing financial flexibility.
                  </p>
                  <p className="mb-4">
                    Once you are aware of your commitments or rather fixed commitments like EMIs, rent etc. you are in control of your business in a real sense and all strategies revolve around closing these commitments first.
                  </p>
                  <p className="mb-4">
                    Sustained investments help in capitalizing emerging trends like infrastructure growth.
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
                    Easier approval process, even with moderate credit history
                  </h2>
                  <p className="mb-4">
                    Building a solid credit history takes time, and sometimes, even promising businesses might face challenges securing funding. Collateral reduces the risk for lenders, making approval seamless. Even if your credit score isn&#39;t perfect, your assets can speak volumes. <a
                      className="text-[#853047] underline font-bold"
                      href="https://finvest.ambit.co/"
                    >
                      Ambit Finvest
                    </a>, for example, has streamlined its process to make secured loans more accessible.
                  </p>
                  <p className="mb-4">
                    What can be used as collateral? Property, equipment, fixed deposits and inventory are common forms of collateral.
                  </p>
                  <div className="mb-4">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 bg-[#853047] text-white rounded-full px-6 py-4 shadow-sm">
                      <span className="text-base font-semibold text-center md:text-left">
                        How to apply for your first business loan
                      </span>
                      <a
                        className="inline-flex items-center justify-center bg-white text-[#853047] font-semibold px-5 py-2 rounded-full hover:bg-[#fbe7ed] transition-colors duration-200 w-full md:w-auto"
                        href="https://finvest.ambit.co/blog/how-to-get-first-business-loan-india-step-by-step-guide"
                      >
                        Read more
                      </a>
                    </div>
                  </div>

                </section>
                <br />

                <section
                  id="6"
                  ref={(el) =>
                    (sectionRefs.current[sectionRefs.current.length] = el)
                  }
                >
                  <h2 className="text-xl font-semibold mb-3">
                    Tax benefits: Save while you borrow
                  </h2>
                  <p className="mb-4">
                    Did you know that you can potentially claim tax deductions on the interest paid on secured business loans? Under Section 36(1)(iii) of the Income Tax Act, you might be able to deduct interest payments. Plus, if you purchase depreciable assets with your loan, you can claim depreciation. Let&#39;s say you take a secured loan to buy new delivery vehicles. The interest you pay is deductible, and you can also claim depreciation on the vehicles, boosting your ROI.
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
                    Let&#39;s do a comparison!
                  </h2>
                  <table className="table-auto w-full mb-4 border-collapse">
                    <thead>
                      <tr className="">
                        <th className="p-2 border">Feature</th>
                        <th className="p-2 border">Secured Loans</th>
                        <th className="p-2 border">Unsecured Loans</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="">
                        <td className="p-4 border font-semibold">Interest Rates</td>
                        <td className="p-4 border">Lower</td>
                        <td className="p-4 border">Higher</td>
                      </tr>
                      <tr className="">
                        <td className="p-4 border font-semibold">Loan Amounts</td>
                        <td className="p-4 border">Higher</td>
                        <td className="p-4 border">Lower</td>
                      </tr>
                      <tr className="">
                        <td className="p-4 border font-semibold">Repayment Terms</td>
                        <td className="p-4 border">Longer</td>
                        <td className="p-4 border">Shorter</td>
                      </tr>
                      <tr className="">
                        <td className="p-4 border font-semibold">Approval</td>
                        <td className="p-4 border">Easier (with collateral)</td>
                        <td className="p-4 border">More difficult</td>
                      </tr>
                    </tbody>
                  </table>
                  <div className="mb-4">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 bg-[#853047] text-white rounded-full px-6 py-4 shadow-sm">
                      <span className="text-base font-semibold text-center md:text-left">
                        Secured business loans vs. Unsecured business loans
                      </span>
                      <a
                        className="inline-flex items-center justify-center bg-white text-[#853047] font-semibold px-5 py-2 rounded-full hover:bg-[#fbe7ed] transition-colors duration-200 w-full md:w-auto"
                        href="https://finvest.ambit.co/blog/types-of-business-loans-secured-vs-unsecured"
                      >
                        Read more
                      </a>
                    </div>
                  </div>
                </section>
                <br />

                <section
                  id="8"
                  ref={(el) =>
                    (sectionRefs.current[sectionRefs.current.length] = el)
                  }
                >
                  <h2 className="text-xl font-semibold mb-3">Conclusion</h2>
                  <p className="mb-4">
                    A secured business loan is like a strategic financial tool to help you achieve the right business outcome. It comes with lower interest rates, larger funding amount, and tax benefits. Invest in the right equipment, right talent, and in the right place to ensure that you can manage the EMIs comfortably.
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
                    Frequently Asked Questions
                  </h2>

                  <div className="space-y-4">
                    <div>
                      <h3 className="text-lg font-semibold mb-2">
                        What is a secured business loan?
                      </h3>
                      <p className="mb-4">
                        A secured business loan is a loan where the borrower pledges property, machinery, equipment against the loan amount.
                      </p>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold mb-2">
                        Why would you want a secured business loan?
                      </h3>
                      <p className="mb-4">
                        Secured loans offer affordable financing, easier approval, longer repayment periods, and tax benefits, making them ideal for growth-focused businesses.
                      </p>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold mb-2">
                        What is the purpose of secured lending?
                      </h3>
                      <p className="mb-4">
                        Secured lending helps businesses access larger funds at lower costs, reducing lender risk while enabling SMEs to scale operations.
                      </p>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold mb-2">
                        What are 3 characteristics of a secured business loan?
                      </h3>
                      <ul className={`${style.listDisc} mb-4`}>
                        <li>It requires collateral (property, inventory, or deposits)</li>
                        <li>It offers lower interest rates than unsecured loans</li>
                        <li>It offers longer repayment tenures for flexibility</li>
                      </ul>
                    </div>
                  </div>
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
                      {index < posts2.length - 1 && (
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
                      {index < posts3.length - 1 && (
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

