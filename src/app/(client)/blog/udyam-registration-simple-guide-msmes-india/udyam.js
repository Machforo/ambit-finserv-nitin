"use client";
import BackToTop from "@/src/components/BackToTop";
import NewsLetter from "@/src/components/newsLetter";
import { useRouter } from "next/navigation";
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
import image from "@/src/assets/images/udyam.jpeg";

export default function BlogDetailPage() {
  const router = useRouter();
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
  // const image =
  //   "https://ambittestbucket.s3.eu-north-1.amazonaws.com/images/1722533372560.jpeg";

  const crumbs = [
    { label: "Home", path: "/" },
    { label: "Blog", path: "/blog" },
    {
      label: "UDYAM Registration: A Simple Guide for MSMEs in India",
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
      title: "UDYAM Registration Guide",
    },
    { id: "1", title: "What is UDYAM Registration?" },
    { id: "3", title: "Who is Eligible for UDYAM Registration" },
    { id: "4", title: "Benefits of UDYAM Registration" },
    { id: "5", title: "Key Considerations for UDYAM Registration" },
    { id: "6", title: "Conclusion: Why Register?" },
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
                  UDYAM Registration: A Simple Guide for MSMEs in India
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
                  MSMEs have been the backbone of the Indian economy,
                  contributing approximately 30% of the country’s GDP, 45% of
                  manufacturing output, and providing employment to 11 crore of
                  India’s population.
                </p>

                <p className="mb-4">
                  It is therefore imperative for them to be brought under the
                  formal ambit and be recognized by the government to help them
                  grow and thrive. Wondering how do we go about it? To start
                  with, it is crucial for every MSME in India to get certified
                  by the Ministry of Micro, Small and Medium Enterprises by
                  signing up for UDYAM registration. Some are already aware of
                  this, but a lot of new entrants may wonder what this is. Don’t
                  worry. There is no need to be overwhelmed. Through this blog,
                  let’s get into the basics and break it down for you.
                </p>
                <div className="relative w-full p-4 pb-2  ">
                  <div className="absolute bottom-0 right-0 w-1/3 h-14 border-r-2 border-b-2 border-r-[#F30402] border-b-[#F30402]"></div>
                  <div className="absolute top-0 left-0 w-1/3 h-14 bg-transparent border-l-2 border-l-[#F30402] border-t-2 border-t-[#F30402]"></div>
                  <h2 className="text-2xl font-semibold mb-3">Key Takeaways</h2>
                  <ul className={style.listDisc}>
                    <li>
                      UDYAM registration provides a 12-digit unique ID for
                      MSMEs, replacing Udyog Aadhar.
                    </li>
                    <li>
                      MSMEs in trading, manufacturing, or services, including
                      sole proprietors, partnership firms, HUFs, or companies,
                      can apply.
                    </li>
                    <li>
                      The process is online, paperless, and requires only Aadhar
                      details.
                    </li>
                    <li>
                      Benefits include collateral-free loans, lower interest
                      rates, tenders, and tax benefits.
                    </li>
                    <li>
                      UDYAM registration is free, with no renewal required, but
                      updates are needed for business changes.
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
                      What is UDYAM Registration?
                    </h2>
                    <p className="mb-4">
                      Launched in July 2020, UDYAM registration is a
                      government-issued certificate provided to MSMEs. It is a
                      12-digit unique identification number that helps in
                      recognizing your business as an MSME. It has replaced the
                      earlier Udyog Aadhar Memorandum Scheme.
                    </p>
                    <p className="mb-4">
                      With UDYAM registration, you&#39;re eligible for an Udyam
                      Loan—a simple way to{" "}
                      <a
                        className="text-[#853047] underline font-bold"
                        href="https://finvest.ambit.co/unsecured-business-loan"
                      >
                        access unsecured business loans
                      </a>{" "}
                      with minimal paperwork and quick approval. Whether
                      you&#39;re expanding, upgrading, or managing cash flow,{" "}
                      <a
                        className="text-[#853047] underline font-bold"
                        href="https://finvest.ambit.co/apply/unsecured-business-loan"
                      >
                        apply today
                      </a>
                      to fuel your business growth!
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
                    Who can apply for UDYAM Registration?
                  </h2>
                  <p className="mb-4">
                    Whether you are a sole proprietor, a partnership firm, a
                    Hindu Undivided Family (HUF), or a company, this
                    registration will be helpful. All trading, manufacturing,
                    and service MSMEs can apply but there is a clearly defined
                    criteria for each category.
                  </p>

                  <table className="table-auto w-full mb-4 border-collapse">
                    <thead>
                      <tr className="">
                        <th className="p-2 border">MICRO ENTERPRISES</th>
                        <th className="p-2 border">SMALL ENTERPRISES</th>
                        <th className="p-2 border">MEDIUM ENTERPRISES</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="">
                        <td className="p-4 border">
                          Asset investment of Rs. 1 cr or less with an annual
                          turnover of less than Rs. 5 cr
                        </td>
                        <td className="p-4 border">
                          Asset investment of Rs. 10 cr or less with an annual
                          turnover of less than Rs. 50 cr.
                        </td>
                        <td className="p-4 border">
                          Asset investment of Rs. 50 cr or less with an annual
                          turnover of less than Rs. 250 cr
                        </td>
                      </tr>
                    </tbody>
                  </table>

                  <p className="mb-4">
                    <strong>Note:</strong> For enterprises already registered
                    under EM–Part-II or UAM, they need to re-register on the
                    UDYAM Registration portal.
                  </p>
                </section>
                <br />
                <section
                  id=""
                  ref={(el) =>
                    (sectionRefs.current[sectionRefs.current.length] = el)
                  }
                >
                  <h2 className="text-xl font-semibold mb-3">
                    How to apply for UDYAM Registration?
                  </h2>
                  <p className="mb-4">
                    This online, paperless, hassle-free registration process
                    does not require any documents except for your Aadhar card
                    details. The remaining data will be automatically captured
                    as the portal is completely integrated with the Income Tax
                    and GSTIN systems.
                  </p>

                  <ol className={style.listDisc}>
                    <li>
                      <strong>STEP 1:</strong> Visit the official UDYAM
                      Registration portal
                    </li>
                    <li>
                      <strong>STEP 2:</strong> Fill in the application form –
                      Name, Contact Details, Bank Details, Aadhar & PAN, and a
                      bit about your enterprise.
                    </li>
                    <li>
                      <strong>STEP 3:</strong> Submit the form, which will be
                      followed by an online verification through an OTP on your
                      registered mobile number.
                    </li>
                  </ol>
                  <p className="mb-4">
                    Verification Done! Certificate Received! This is as good as
                    having a business license or an official ID card, and the
                    best part is that there are NO FEES or NO RENEWAL required;
                    however, any change in your business will need to be updated
                    on the portal.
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
                    What are the benefits of Udyam Registration?
                  </h2>
                  <ul className={style.listDecimal}>
                    <li>Credit at lower interest rates</li>
                    <li>
                      Collateral-free loans from banks and financial
                      institutions
                    </li>
                    <li>Access to government tenders and schemes</li>
                    <li>Market development assistance</li>
                    <li>Business processes simplified</li>
                    <li>
                      Tax benefits, rebates, concessions and other financial
                      aids
                    </li>
                    <li>Protection & Dispute Resolution</li>
                    <li>Incubation, mentorship, and other support</li>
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
                    What to watch out for?
                  </h2>
                  <ol className={style.listDisc}>
                    <li>An enterprise can only have one UDYAM registration.</li>
                    <li>
                      Any changes in business details must be updated promptly
                      on the portal.
                    </li>
                    <li>
                      The information provided is subject to verification and
                      audit by the government.
                    </li>
                  </ol>
                </section>
                <section
                  id="6"
                  ref={(el) =>
                    (sectionRefs.current[sectionRefs.current.length] = el)
                  }
                >
                  <p className="mb-4">
                    <strong>Our Take:</strong> This straightforward process can
                    significantly enhance business growth and opportunities.
                    Remember, UDYAM registration is not just a certificate; it
                    is a gateway to a brighter future for every MSME business.
                  </p>

                  <p className="mb-4">
                    So, have you registered your business with UDYAM
                    registration? If not, do it right now and start enjoying its
                    benefits.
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
