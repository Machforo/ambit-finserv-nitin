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
import image from "@/src/assets/images/msme.jpeg";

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
      label: "MSME Growth Through Digital Public Infrastructure",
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
      title: "Introduction to MSMEs in India",
    },
    { id: "1", title: "Key Takeaways" },
    { id: "3", title: "Understanding Digital Public Infrastructure (DPI)" },
    { id: "4", title: "How DPI Empowers MSME Growth" },
    { id: "5", title: "DPI as a Solution to MSME Credit Issues" },
    { id: "11", title: "Conclusion" },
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
                 <h1> MSME Growth Through Digital Public Infrastructure</h1>
                </section>
                <p className="md:ml-[0px] flex items-center gap-1 ml-10 mb-4 text-base font-medium text-gray-400">
                  <IoIosCalendar fill="gray" className="h-5 w-5" /> 29 June 2024
                </p>
                <img
                  src={image.src}
                  className="border rounded-md object-cover w-full h-96"
                />
                <SocialMediaIcons />
                <p className="mb-4">
                  Micro, Small, and Medium Enterprises (MSMEs) are the bedrock
                  of the Indian economy, contributing significantly to
                  employment, industrial output, and exports. Currently, there
                  are over 6.3 crore MSMEs in India, making it a vibrant and
                  dynamic sector of the economy. It is not only fostering
                  entrepreneurship but also generating new opportunities for
                  self-employment at a relatively lower capital cost, next only
                  to agriculture.
                </p>
                <p className="mb-4">
                  However, the sector has faced numerous challenges,
                  particularly in accessing credit and integrating into formal
                  financial systems. The advent of Digital Public Infrastructure
                  (DPI) presents a transformative opportunity to address these
                  issues and propel the MSME sector to new heights.
                </p>
                <div className="relative w-full p-4 pb-2  ">
                  <div className="absolute bottom-0 right-0 w-1/3 h-14 border-r-2 border-b-2 border-r-[#F30402] border-b-[#F30402]"></div>
                  <div className="absolute top-0 left-0 w-1/3 h-14 bg-transparent border-l-2 border-l-[#F30402] border-t-2 border-t-[#F30402]"></div>
                  <h2 className="text-2xl font-semibold mb-3">Key Takeaways</h2>
                  <ul className={style.listDisc}>
                    <li>
                    MSMEs, with over 6.3 crore units, are vital to India&#39;s economy, driving employment and exports.

                    </li>
                    <li>
                    Digital Public Infrastructure (DPI) facilitates seamless digital interactions, enhancing access to services for MSMEs.
                    </li>
                    <li>
                    DPI improves credit access for MSMEs through transparent scoring and consent-based data sharing.
                    </li>
                    <li>
                    Online marketplaces like GeM and ONDC enhance visibility and market access for MSMEs.
                    </li>
                    <li>
                    Innovations like Account Aggregator and Digilocker streamline operations, making it easier for MSMEs to secure affordable loans.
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
                    What is Digital Public Infrastructure (DPI)?
                    </h2>
                    <p className="mb-4">
                      As people increasingly rely on digital systems and
                      services, the government has created DPI, comprising
                      digital networks, platforms, and frameworks that allow
                      citizens to exchange digital information and access
                      digital services seamlessly. Just as real roads and
                      bridges help to move goods and people, DPI creates digital
                      pathways allowing people and services to interact
                      digitally.
                    </p>

                    <h3 className="text-xl font-semibold mb-2">
                    Key Components of DPI
                    </h3>
                    <ul className={style.listDecimal}>
                      <li>
                        The digital identity systems based on Aadhaar, such as
                        e-Authentication, eKYC, eSign, and Digilocker, enabling
                        secure and efficient verification processes for
                        individuals and businesses;
                      </li>
                      <li>
                        UPI (Unique Payments Interface), facilitating seamless
                        and instant transactions in a reliable payment
                        ecosystem;
                      </li>
                      <li>
                        Data exchange frameworks ensuring efficient access to
                        data and market intelligence based on a consent
                        mechanism.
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
                  Benefits of DPI for MSMEs
                  </h2>
                  <p className="mb-4">
                    It offers MSMEs a pathway to overcome traditional challenges
                    and create new opportunities for growth. By embracing DPI,
                    MSMEs can streamline operations, access finance, reach new
                    markets, and ultimately contribute to a more inclusive and
                    robust economy.
                  </p>

                  <ol className={style.listDisc}>
                    <li>
                      <strong>Addressing Credit Issues:</strong> DPI facilitates
                      transparent and efficient credit scoring, reducing the
                      risk for lenders and making it easier for MSMEs to obtain
                      affordable loans. It provides a framework for
                      consent-based sharing of KYC and digital financial data.
                    </li>
                    <li>
                      <strong>Online Marketplaces:</strong> Platforms like
                      Government e-Marketplace (GeM) and ONDC (Open Network for
                      Digital Commerce) offer MSMEs greater market visibility
                      and a level playing field to sell their products and
                      services.
                    </li>
                    <li>
                      <strong>Greater Efficiency and Productivity:</strong>{" "}
                      Automation and digital tools streamline operations, boost
                      productivity, and reduce operational costs.
                    </li>
                  </ol>

                  <p className="mb-4">
                    According to the Economic Survey 2023, the bouquet of DPI
                    products such as e-RUPI, EWay Bill, and TReDS has created
                    significant value for MSMEs and reduced their compliance
                    burden.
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
                  How is DPI solving credit issues of MSMEs?
                  </h2>
                  <p className="mb-4">
                    DPI addresses multiple issues that hinder MSME’s access to
                    affordable credit by providing credible data points through
                    a consent-based mechanism.
                  </p>

                  <ul className={style.listDecimal}>
                    <li>
                      <strong>Easy access to financial data:</strong> The
                      Account Aggregator (AA) framework by RBI has enabled
                      consent-based access to financial information. Lenders can
                      now access cash flow-related data of the borrowers and
                      quickly assess the financial health of borrowers.
                    </li>
                    <li>
                      <strong>Quick access to ancillary data points:</strong>{" "}
                      DPI enables consent-based access to GST filings, Income
                      Tax returns, MCA filings, and Credit Bureau scores
                      allowing lenders to assess the creditworthiness of
                      borrowers.
                    </li>
                    <li>
                      <strong>Access to a central repository of data:</strong>{" "}
                      DPI allows uploading and accessing data to central
                      repositories such as CERSAI and CKYC portal. This ensures
                      transparency and reduces risk for borrowers and lenders.
                    </li>
                    <li>
                      <strong>Ease of operations:</strong> Instruments like
                      eNACH mandates take care of repayments/collections as the
                      borrower’s account gets debited on the due date,
                      eliminating the need for manual follow-ups with the
                      business owner.
                    </li>
                  </ul>

                  <p className="mb-4">
                    Furthermore, the use of Digilocker and Video KYC has enabled
                    remote verification of KYC.
                  </p>

                  <p>
                    All these factors have led to a more inclusive credit
                    underwriting approach and a low-cost credit delivery
                    mechanism, making it easier for MSMEs to obtain affordable
                    loans. We at Ambit Finvest are committed to supporting MSMEs
                    in navigating this digital transformation and harnessing the
                    full potential of DPI for sustained growth and job creation.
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
