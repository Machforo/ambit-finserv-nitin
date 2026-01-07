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
import image from "../../../../assets/images/illus.png";

export default function CommonMythsAboutBusinessLoans() {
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
      label: "Common Myths About Business Loans",
      path: "",
    },
  ];

  const topics = [
    "Business Loan Myths",
    "MSME Financing",
    "Credit Score Requirements",
    "Loan Application Process",
  ];

  const headings = [
    {
      id: "0",
      title: "7 Common Myths About Business Loans Every Indian Entrepreneur Should Know",
    },
    { id: "1", title: "Key Takeaways" },
    { id: "2", title: "7 Business Loans Myths Debunked" },
    { id: "3", title: "Myth 1: Only Large Businesses Qualify for Loans" },
    { id: "4", title: "Myth 2: A Perfect Credit Score is Mandatory" },
    { id: "5", title: "Myth 3: Loan Processes are Lengthy and Complicated" },
    { id: "6", title: "Myth 4: Collateral is Mandatory" },
    { id: "7", title: "Myth 5: Business Loans are only for Working Capital" },
    { id: "8", title: "Myth 6: Only Banks offer Business Loans" },
    { id: "9", title: "Myth 7: Small Businesses cannot apply for Large Business Loans" },
    { id: "10", title: "Facts vs Myths about Business Loans" },
    { id: "11", title: "Conclusion" },
    { id: "12", title: "Frequently Asked Questions" },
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
                    7 Common Myths About Business Loans Every Indian Entrepreneur Should Know
                  </h1>
                </section>
                <p className="md:ml-[0px] flex items-center gap-1 ml-10 mb-4 text-base font-medium text-gray-400">
                  <IoIosCalendar fill="gray" className="h-5 w-5" /> 22 October
                  2025
                </p>
                <img
                  src={image.src}
                  className="border rounded-md object-cover w-full h-96"
                  alt="Common Myths About Business Loans"
                />
                <SocialMediaIcons />
                <p className="mb-4">
                  Business loan is a financial tool that empowers entrepreneurs to meet working capital requirements along with technology and infrastructural investments. However, misconceptions surrounding the loan process, eligibility, and repayment deter business owners from seeking financial assistance. Myths like heavy interest rates, time-consuming approval processes, and beliefs that only large corporations can avail of these loans prevent businesses from leveraging this opportunity.
                </p>
                <p className="mb-4">
                  This blog will address myths about business loans in India. We will also offer actionable advice to Indian entrepreneurs by clearing misunderstandings about the realities of financial assistance. In this article, we will debunk the common myths about business loans.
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
                        <strong>Loans for all businesses:</strong> MSMEs, startups, and individual entrepreneurs can get business loans, supported by government schemes.
                      </li>
                      <li>
                        <strong>Credit score isn&#39;t everything:</strong> While good, other factors like cash flow and growth potential are also considered.
                      </li>
                      <li>
                        <strong>Faster, simpler processes:</strong> Digital platforms have made loan applications and approvals quicker.
                      </li>
                      <li>
                        <strong>Collateral-free options:</strong> Unsecured business loans are available, often from NBFCs.
                      </li>
                      <li>
                        <strong>Versatile loan uses:</strong> Loans fund expansion, tech upgrades, equipment, and new ventures, not just working capital.
                      </li>
                      <li>
                        <strong>Diverse lenders:</strong> Banks, NBFCs, fintech, and government programs all offer business loans.
                      </li>
                      <li>
                        <strong>Size doesn&#39;t limit funding:</strong> Loan potential is based on repayment capacity and business plan, not just company size.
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
                      7 Business Loans Myths Debunked
                    </h2>
                    <p className="mb-4">
                      MSME owners, especially the ones new to business loans, have many misconceptions about business loans starting from whether they can qualify for a business loan to collateral requirement.
                    </p>
                    <p className="mb-4">
                      Let&#39;s debunk each one of them with proper reasoning and numbers.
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
                    Myth 1: Only Large Businesses Qualify for Loans
                  </h2>
                  <p className="mb-4">
                    There is a widespread belief among entrepreneurs that business loans are only for large corporations. But that is not true. In India, MSMEs, start-ups, and individual entrepreneurs have access to business loans tailored to their needs. Democratization of financial assistance now allows small businesses to secure funding. In fact, Government Schemes like MUDRA and Stand-Up India further empower small enterprises and marginalized entrepreneurs.
                  </p>

                  <table className="table-auto w-full mb-4 border-collapse">
                    <thead>
                      <tr className="">
                        <th className="p-2 border">Scheme</th>
                        <th className="p-2 border">Loan Amount</th>
                        <th className="p-2 border">Collateral Requirement</th>
                        <th className="p-2 border">Beneficiaries</th>
                        <th className="p-2 border">Total Loan Disbursed</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="">
                        <td className="p-4 border">MUDRA Scheme</td>
                        <td className="p-4 border">Up to ₹10 lakhs</td>
                        <td className="p-4 border">No collateral required</td>
                        <td className="p-4 border">Over 52 crore loans sanctioned</td>
                        <td className="p-4 border">Over ₹27 lakh crore</td>
                      </tr>
                      <tr className="">
                        <td className="p-4 border">Stand-Up India</td>
                        <td className="p-4 border">₹10 lakhs to 1 crore</td>
                        <td className="p-4 border">Option to avail credit guarantee cover</td>
                        <td className="p-4 border">Women and Marginalized entrepreneurs</td>
                        <td className="p-4 border">Over ₹50,000 crore</td>
                      </tr>
                    </tbody>
                  </table>

                  <p className="mb-4">
                    Banks were the only source of business loans, rather a trusted and more formal source of business loans for a long time. But in the last few years NBFCs have come forward to offer secured and unsecured business loans to MSMEs. And these entities are regulated by RBI itself.
                  </p>
                  <p className="mb-4">
                    You can always get in touch with NBFCs like Ambit Finvest, to get a business loan. With a tech-backed ecosystem and a more innovative approach to check eligibility, these NBFCs help you reduce the time required to process application and only require minimal, more relevant documentation to qualify you for a loan.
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
                    Myth 2: A Perfect Credit Score is Mandatory
                  </h2>
                  <p className="mb-4">
                    A good credit score, between 650-700 is an added advantage for getting approval on your business loan application. However, there are other factors too for securing a business loan, including the business cash flow, repayment history, and growth potential of the business. Businesses with not-so-perfect scores can still avail of business loans, especially under the MSME-friendly schemes.
                  </p>
                  <p className="mb-4">
                    Businesses can maintain a good credit score by checking their credit reports for discrepancies and errors, paying off existing debts, making timely loan payments, and having a robust business plan aiming for profitability and growth. This will help them improve their financial health and secure funding for growing their business.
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
                    Myth 3: Loan Processes are Lengthy and Complicated
                  </h2>
                  <p className="mb-4">
                    One of the biggest misconceptions about business loans is that they involve extensive paperwork and extended approval time, making the process complicated. Banks and NBFCs are adopting fintech innovations and digital platforms for quick business loan disbursals. Thanks to digitization, you can now fill out applications from the comfort of your home on lenders website and app.
                  </p>
                  <p className="mb-4">
                    Government-backed schemes such as the Mudra loans operate similarly, offering funding with minimal documentation and no collateral. With time, the ecosystem is becoming more inclusive, convenient and understanding of the MSME problems leading to innovative, easy-to-use solutions for the intended audience.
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
                    Myth 4: Collateral is Mandatory
                  </h2>
                  <p className="mb-4">
                    Small business owners think, no collateral means no business loans. It is true to a certain extent, but it is not set in stone. Business loans come in 2 categories: secured business loan, unsecured business loan. Collateral is mandatory for secured business loans. But with the right documentation, you will qualify for an unsecured business loan where the collateral is not a mandatory requirement.
                  </p>
                  <p className="mb-4">
                    While banks may often offer only <a className="text-[#853047] underline font-bold" href="https://finvest.ambit.co/secured-business-loan">secured business loans</a>, fintech platforms, and NBFCs offer unsecured business loans as well. Ambit Finvest has a product tailor-made for your requirements, Udyam Loans, with minimal paperwork, maximum convenience and quick processing time.
                  </p>

                  <h3 className="text-lg font-semibold mb-3">
                    Eligibility Criteria for Collateral-free Business Loans:
                  </h3>
                  <ul className={style.listDisc}>
                    <li>Business must be operational for at least 3 years</li>
                    <li>Should have a credit score of greater than 675</li>
                    <li>Demonstrate steady cash flow and profitability</li>
                    <li>Fulfill basic documentation</li>
                    <li>KYC</li>
                    <li>Bank statements</li>
                    <li>IT returns</li>
                  </ul>
                </section>
                <br />

                <section
                  id="7"
                  ref={(el) =>
                    (sectionRefs.current[sectionRefs.current.length] = el)
                  }
                >
                  <h2 className="text-xl font-semibold mb-3">
                    Myth 5: Business Loans are only for Working Capital
                  </h2>
                  <p className="mb-4">
                    Business owners are unclear about the purpose of business loans in India, so they assume these loans meet only working capital needs. However, business loans are highly versatile and help businesses to grow, innovate, and thrive.
                  </p>
                  <p className="mb-4">
                    Funds from these loans help to purchase inventory and raw materials to promote smooth production cycles. These become usable for expanding premises by either renting new premises or constructing new facilities. These loans help to upgrade technology, purchase machinery, and invest in digital tools that enhance productivity.
                  </p>
                  <p className="mb-4">
                    Businesses can also avail specialized business loans:
                  </p>
                  <ul className={style.listDisc}>
                    <li><strong>Term Loans:</strong> For long-term investments in equipment and infrastructure</li>
                    <li><strong>Equipment Financing:</strong> For purchasing machinery or technology</li>
                    <li><strong>Start-up Loans:</strong> To provide seed capital for new ventures</li>
                    <li><strong>Invoice Discounting:</strong> For businesses to manage cash flow by advancing funds against unpaid invoices</li>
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
                    Myth 6: Only Banks offer Business Loans
                  </h2>
                  <p className="mb-4">
                    While traditionally, banks have been a go-to for business loans, they are no longer the sole business loan providers. Today, NBFCs, fintech, and government programs have made funding accessible for businesses.
                  </p>
                  <p className="mb-4">
                    NBFC-sanctioned business loans have gained popularity because of the many advantages these offer over bank-sanctioned business loans. These lenders ensure faster approvals, minimal paperwork, and flexible eligibility criteria. NBFCs provide <a className="text-[#853047] underline font-bold" href="https://finvest.ambit.co/blog/collateral-free-loans-india">collateral-free business loans</a> up to ₹50 lakhs, which you can apply for{" "}
                    <a
                      className="text-[#853047] underline font-bold"
                      href="https://finvest.ambit.co/unsecured-business-loan"
                    >
                      here
                    </a>.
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
                    Myth 7: Small Businesses cannot apply for Large Business Loans
                  </h2>
                  <p className="mb-4">
                    There is a misconception that small businesses cannot avail of large business loans. However, in reality, the size of the business does not decide its funding potential. Banks and NBFCs consider repayment capacity, cash flow stability, and strength of the business plan when sanctioning business loans.
                  </p>
                  <p className="mb-4">
                    In India, large business loans for SMEs are becoming easily accessible. Lenders evaluate businesses&#39; financial health, revenue generation model, and future growth potential while offering these loans. If the business has a clear plan about the utility of funds, it can secure substantial funding. NBFCs, fintechs, and government-backed schemes further simplify processes to avail large loans, ensuring opportunities to scale and achieve significant milestones.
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
                    Facts vs Myths about Business Loans
                  </h2>
                  <table className="table-auto w-full mb-4 border-collapse">
                    <thead>
                      <tr className="">
                        <th className="p-2 border">MYTHS</th>
                        <th className="p-2 border">FACTS</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="">
                        <td className="p-4 border">1. Only large businesses can avail business loans.</td>
                        <td className="p-4 border">1. Every business irrespective of its scale and nature can avail a business loan.</td>
                      </tr>
                      <tr className="">
                        <td className="p-4 border">2. Perfect credit score is mandatory.</td>
                        <td className="p-4 border">2. A perfect credit score is an advantage.</td>
                      </tr>
                      <tr className="">
                        <td className="p-4 border">3. Loan Processes are lengthy and complicated.</td>
                        <td className="p-4 border">3. Business loans disbursement takes 24 to 48 hours.</td>
                      </tr>
                      <tr className="">
                        <td className="p-4 border">4. Collateral is mandatory for Business Loans.</td>
                        <td className="p-4 border">4. Business loans can be availed collateral-free.</td>
                      </tr>
                      <tr className="">
                        <td className="p-4 border">5. Business loans only cover working capital requirements.</td>
                        <td className="p-4 border">5. Business loans are versatile and allow funding for sustenance, growth, and innovation.</td>
                      </tr>
                      <tr className="">
                        <td className="p-4 border">6. Only banks offer business loans.</td>
                        <td className="p-4 border">6. Banks, NBFCs, Fintechs, and Government Schemes provide business loans.</td>
                      </tr>
                      <tr className="">
                        <td className="p-4 border">7. Small businesses cannot apply for large business loans.</td>
                        <td className="p-4 border">7. Size of your business does not determine your funding potential.</td>
                      </tr>
                    </tbody>
                  </table>
                </section>
                <br />

                <section
                  id="11"
                  ref={(el) =>
                    (sectionRefs.current[sectionRefs.current.length] = el)
                  }
                >
                  <h2 className="text-2xl font-semibold mb-3">Conclusion</h2>
                  <p className="mb-4">
                    Business loans are available more freely and without the hassles that old time businesses faced. Banks and NBFCs are thinking of disbursing loans faster, making the processes convenient for the end user. They also, now, understand that entrepreneurs can thrive and contribute to the nation&#39;s progress if they get fast approvals with minimal paperwork.
                  </p>
                  <p className="mb-4">
                    With so many myths debunked, we encourage you to take your business to heights with the business loan that fits your requirements the best. Here are the short and crisp key takeaways:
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
                    Frequently Asked Questions
                  </h2>
                  <br />
                  <h3>
                    <strong>Are business loans only for large corporations?</strong>
                  </h3>
                  No, business loans in India are accessible to MSMEs, startups, and individual entrepreneurs, with government schemes like MUDRA and Stand-Up India specifically empowering small enterprises.
                  <br />
                  <br />
                  <h3>
                    <strong>Is a perfect credit score absolutely necessary to get a business loan?</strong>
                  </h3>
                  While a good credit score is an advantage, it&#39;s not the only factor. Lenders also consider business cash flow, repayment history, and growth potential. Businesses with less-than-perfect scores can still secure loans, especially under MSME-friendly schemes.
                  <br />
                  <br />
                  <h3>
                    <strong>Are business loan processes lengthy and complicated?</strong>
                  </h3>
                  Not anymore. Thanks to fintech innovations and digital platforms, loan applications and approvals have become quicker, with many lenders offering online applications and faster disbursals.
                  <br />
                  <br />
                  <h3>
                    <strong>Is collateral always mandatory for business loans?</strong>
                  </h3>
                  No, collateral is not always mandatory. While secured business loans require collateral, <a className="text-[#853047] underline font-bold" href="https://finvest.ambit.co/unsecured-business-loan">unsecured business loans</a> are available from NBFCs and fintech platforms, often with minimal documentation.
                  <br />
                  <br />
                  <h3>
                    <strong>Are business loans only for working capital needs?</strong>
                  </h3>
                  This is a misconception. Business loans are versatile and can be used for various purposes, including purchasing inventory, expanding premises, upgrading technology, buying machinery, and investing in new ventures.
                  <br />
                  <br />
                  <h3>
                    <strong>Are banks the only providers of business loans?</strong>
                  </h3>
                  Traditionally, banks were the primary source, but now NBFCs, fintech companies, and government programs also offer a wide range of business loan options, often with faster approvals and flexible eligibility.
                  <br />
                  <br />
                  <h3>
                    <strong>Can small businesses apply for large business loans?</strong>
                  </h3>
                  Yes, the size of a business does not solely determine its funding potential. Lenders evaluate repayment capacity, cash flow stability, and the strength of the business plan when sanctioning large loans for SMEs.
                  <br />
                  <br />
                  <h3>
                    <strong>What are some government schemes that support small businesses in getting loans?</strong>
                  </h3>
                  Government schemes like MUDRA and Stand-Up India are designed to empower small enterprises and marginalized entrepreneurs by providing access to business loans.
                  <br />
                  <br />
                  <h3>
                    <strong>What factors, besides credit score, can help a business secure a loan?</strong>
                  </h3>
                  Factors such as strong business cash flow, a good repayment history, and a clear growth potential for the business are also crucial in securing a business loan.
                  <br />
                  <br />
                  <h3>
                    <strong>Where can I find collateral-free business loans?</strong>
                  </h3>
                  Fintech platforms and NBFCs often offer unsecured (collateral-free) business loans. For example, Ambit Finvest offers Udyam Loans.
                  <br />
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
