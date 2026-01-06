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
import LoanApplyBanner from "@/src/components/blogApplyComponent";
import TableOfContent from "@/src/components/slideTableOfContents";
import MobileDropdown from "@/src/components/mobileTableOfContents";
import abc from "@/src/assets/images/abc.png";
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


  const image =
    "https://ambittestbucket.s3.eu-north-1.amazonaws.com/images/1722533372560.jpeg";

  const crumbs = [
    { label: "Home", path: "/" },
    { label: "Blog", path: `/blog?page=${page}` },
    {
      label: "Top 5 Union Budget 2024 Highlights for MSMEs",
      path: "",
    },
  ];
  const topics = [
    "Budget",
    "MSMEs",
    "MudraLoan",
    "TReDS",
    "CreditAssessment",
    "CreditGuarantee",
    "SupportMSMEs",
    "Growth",
  ];
  const headings = [
    { id: "0", title: "Top 5 Union Budget 2024 Highlights for MSMEs" },
    { id: "1", title: "Key Takeaways" },
    // { id: "2", title: "Major Announcements and Reforms" },
    { id: "3", title: "Increased Mudra Loan Eligibility Limit" },
    { id: "4", title: "What is MUDRA?" },
    { id: "5", title: "Lowering of Turnover Threshold for TReDS Platform" },
    { id: "6", title: "What are Trade Receivables?" },
    { id: "7", title: "New Assessment Model for MSME Credit" },
    { id: "8", title: "Credit Guarantee Scheme" },
    { id: "9", title: "Support for Struggling MSMEs" },
    { id: "10", title: "The Ripple Effect on the MSME Sector" },
  ];
  const [activeId, setActiveId] = useState("0");
  const sectionRefs = useRef([]);

  // useEffect(() => {
  //   const observerOptions = {
  //     root: null, // Use the viewport
  //     rootMargin: "-250px 0px -100% 0px",
  //     threshold: 0,
  //   };

  //   const observerCallback = (entries) => {
  //     entries.forEach((entry) => {
  //       if (entry.isIntersecting) {
  //         setActiveId(entry.target.id);
  //       }
  //     });
  //   };

  //   const observer = new IntersectionObserver(
  //     observerCallback,
  //     observerOptions
  //   );

  //   const sectionElements = document.querySelectorAll(
  //     "h1[id], h2[id], h3[id], h4[id], h5[id], h6[id]"
  //   );

  //   sectionElements.forEach((el) => observer.observe(el));

  //   return () => {
  //     // Cleanup observer on component unmount
  //     sectionElements.forEach((el) => observer.unobserve(el));
  //   };
  // }, []);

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
                  <h1>Top 5 Union Budget 2024 Highlights for MSMEs</h1>
                </section>
                <p className="md:ml-[0px] flex items-center gap-1 ml-10 mb-4 text-base font-medium text-gray-400">
                  <IoIosCalendar fill="gray" className="h-5 w-5" /> 01 August
                  2024
                </p>
                <img
                  src={image}
                  className="border rounded-md object-cover w-full h-96"
                />
                <SocialMediaIcons />
                <p className="my-4">
                  Have you ever thought about how government decisions affect
                  small businesses? The Union Budget 2024, recently presented by
                  the Finance Minister, introduces big changes for Indian Micro,
                  Small, and Medium Enterprises (MSMEs). These changes are meant
                  to help these businesses grow, stay strong, and find new
                  opportunities. Curious to know how these changes could impact
                  your business? Let&#39;s find out!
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
                        <strong>Increased Mudra Loan Limit:</strong> The Mudra
                        scheme&#39;s TARUN loan limit is now doubled to ₹20
                        lakhs for MSMEs.
                      </li>
                      <li>
                        <strong>Lower Turnover Threshold for TReDS:</strong> The
                        turnover requirement for TReDS has been reduced from Rs.
                        500 crore to Rs. 250 crore.
                      </li>
                      <li>
                        <strong>New Assessment Model for MSME Credit:</strong>{" "}
                        Public Sector Banks will use a new method to evaluate
                        loans for businesses without formal accounts.
                      </li>
                      <li>
                        <strong>Credit Guarantee Scheme:</strong> A new scheme
                        with a ₹100 crore self-financing fund will offer extra
                        security for MSME loans.
                      </li>
                      <li>
                        <strong>MSME Support:</strong> The budget offers
                        government-backed guarantees to help MSMEs with
                        temporary issues get loans and stay strong
                      </li>
                    </ul>
                  </div>
                </section>

                <LoanApplyBanner />
                <br />
                <h2 id="2" className="text-2xl font-semibold mb-3">
                  Major Announcements and Reforms
                </h2>
                <br />

                <section
                  id="3"
                  ref={(el) =>
                    (sectionRefs.current[sectionRefs.current.length] = el)
                  }
                >
                  <h2 className="text-xl font-semibold mb-3">
                    1. Increased Mudra Loan Eligibility Limit
                  </h2>
                  <p className="mb-4">
                    <strong>Doubling the Loan Limit:</strong> The loan limit
                    under the Mudra scheme&#39;s TARUN category has been
                    increased from ₹10 lakhs to ₹20 lakhs. This means MSMEs can
                    now borrow more money, especially if they&#39;ve
                    successfully paid off previous loans availed under the
                    &#39;Tarun&#39; category.
                    <br />
                    <br />
                    This initiative aims to give more credit access to MSMEs.
                    The government is helping MSMEs grow their operations,
                    invest in technology and R&D, and develop new products by
                    doubling the loan limit. Access to more funds will let them
                    take on bigger projects, overcome financial challenges. This
                    will also create jobs and boost overall economic growth.
                  </p>
                </section>
                <br />
                <section
                  id="4"
                  ref={(el) =>
                    (sectionRefs.current[sectionRefs.current.length] = el)
                  }
                  className="p-2 "
                >
                  <h3 className="text-xl font-semibold mb-3">What is MUDRA?</h3>
                  <p className="mb-4">
                    MUDRA (Micro Units Development & Refinance Agency Limited)
                    is an institution that helps provide funds. It doesn&#39;t
                    lend money directly to individuals or small business owners.
                    MUDRA&#39;s main scheme, the Pradhan Mantri Mudra Yojana
                    (PMMY), offers loans in three categories: Shishu, Kishor,
                    and Tarun. You can apply for these loans at a nearby bank,
                    Non-Banking Financial Company (NBFC), or Microfinance
                    Institution (MFI).
                  </p>
                </section>
                <br />
                <br />
                <section
                  id="5"
                  ref={(el) =>
                    (sectionRefs.current[sectionRefs.current.length] = el)
                  }
                >
                  <h2 className="text-xl font-semibold mb-3">
                    2. Lowering of Turnover Threshold for TReDS Platform
                  </h2>
                  <p className="mb-4">
                    The Trade Receivables Discounting System (TReDS) is a
                    platform that helps MSMEs get working capital quickly, which
                    improves their cash flow and financial health. As announced
                    in the
                    <a href="https://www.indiabudget.gov.in/doc/Key_to_Budget_Document_2024.pdf">
                      Union Budget 2024,
                    </a>
                    a new change has been made to lower the requirement for
                    businesses to join the TReDS platform. The turnover
                    threshold has been reduced by 50%, from Rs. 500 crore to Rs.
                    250 crore. This means more businesses can now access the
                    platform more easily.
                    <br />
                    <br />
                    The change is expected to bring 22 more Central Public
                    Sector Enterprises and 7,000 additional companies onto the
                    platform, helping more MSMEs get the funds they need.
                  </p>
                </section>
                <br />
                <img src={abc.src} className="w-full h-fit object-contain " />
                <br />
                <br />
                <section
                  id="6"
                  ref={(el) =>
                    (sectionRefs.current[sectionRefs.current.length] = el)
                  }
                  className="p-2 mb-2"
                >
                  <h3 className="text-2xl font-semibold mb-3">
                    What are Trade Receivables?
                  </h3>

                  <p className="mb-4">
                    Trade receivables refer to the money its customers owe a
                    business for services or products that have been provided or
                    delivered but not yet paid for. In other words, it&#39;s
                    when a company sells something to a customer and lets them
                    pay later—this unpaid amount is called a trade receivable.
                    This is pretty common in business-to-business (B2B) deals,
                    where companies often give their customers a little time to
                    pay the bill. Trade receivables are listed as an asset on
                    the company&#39;s balance sheet because they represent money
                    that the company is expected to receive in the future.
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
                    3. New Assessment Model for MSME Credit
                  </h2>
                  <p className="mb-4">
                    <strong>Tailored Credit Assessment:</strong> Public Sector
                    Banks will develop a new way to give loans to small
                    businesses, especially those that don&#39;t have formal
                    accounts. This new method of evaluating MSME credit will
                    help small businesses get the money they need to keep
                    running, pay their employees, and manage their finances,
                    even during difficult times.
                    <br />
                    <br />
                    <strong>You can understand it this way:</strong> A small
                    family-run farm or agriculture supply store that mostly
                    deals with cash and doesn&#39;t keep formal records can now
                    get loans with the new system. This will help the store buy
                    more stock, improve services, and keep helping local
                    farmers, even in difficult times.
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
                    4. Credit Guarantee Scheme
                  </h2>
                  <p className="mb-4">
                    Enhanced Security for Loans: The introduction of a credit
                    guarantee scheme with a self-financing guarantee fund
                    covering up to ₹100 crore, adds a layer of security for
                    MSMEs seeking loans. This initiative in the Union Budget
                    2024 is designed to ease financial constraints and support
                    businesses during stress periods.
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
                    5. Support for Struggling MSMEs
                  </h2>
                  <p className="mb-4">
                    The Union Budget 2024 introduced a new plan to support MSMEs
                    during tough times. This plan includes government-backed
                    guarantees to make sure that businesses with temporary
                    problems, like those called special mention accounts (SMAs),
                    can still get loans. The aim is to stop these businesses
                    from becoming non-performing assets (NPAs) and to make them
                    stronger. A system backed by the government will be created
                    to make it easier for MSMEs to get loans.
                  </p>
                </section>
                <br />
                <section
                  id="10"
                  ref={(el) =>
                    (sectionRefs.current[sectionRefs.current.length] = el)
                  }
                >
                  <h2 className="text-xl font-semibold mb-2">
                    The Ripple Effect on the MSME Sector
                  </h2>
                  <p className="mb-2">
                    These changes are expected to benefit small businesses in
                    several ways:
                  </p>
                  <ol className={style.listDecimal}>
                    <li>
                      <strong>More Financial Support:</strong> Small businesses
                      can get bigger loans to grow their operations, invest in
                      new technology, and explore new markets.
                    </li>
                    <li>
                      <strong>Better Cash Flow:</strong> With easier access to
                      working capital through TReDS and credit schemes, small
                      businesses can manage their money more effectively.
                    </li>
                    <li>
                      <strong>Stronger Competition:</strong> These reforms will
                      help small businesses grow and innovate, making them more
                      competitive in both Indian and global markets.
                    </li>
                  </ol>
                </section>
                <br />
                <p className="mb-4">
                  Overall, these changes will help small businesses thrive,
                  create jobs, and boost India&#39;s economy. If you want to
                  grow your business and increase profits, check out our options
                  for
                  <a href="https://finvest.ambit.co/apply/unsecured-business-loan">
                    &nbsp;secured and unsecured business loans.
                  </a>
                </p>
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
