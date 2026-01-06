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
import image from "../../../../assets/images/gst.jpeg";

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
  // const image =
  //   "https://ambittestbucket.s3.eu-north-1.amazonaws.com/images/1722533372560.jpeg";

  const crumbs = [
    { label: "Home", path: "/" },
    { label: "Blog", path: `/blog?page=${page}` },
    {
      label: "The Significance of GST Registration in India",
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
      title: "Why GST Registration is Important for Businesses",
    },
    { id: "1", title: "Key Takeaways" },
    { id: "3", title: "Ease of Doing Business with GST" },
    { id: "4", title: "How GST Simplifies Taxation" },
    { id: "5", title: "Step-by-Step GST Registration Process" },
    { id: "6", title: "Overcoming Hurdles in the GST Registration Process" },
    { id: "7", title: "Benefits of GST for Stakeholders" },
    { id: "8", title: "The Future of GST in India" },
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
                  <h1>The Significance of GST Registration in India</h1>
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
                  Exactly seven years ago, on July 1st, 2017, a single taxation
                  regime was introduced in India – The Goods & Services Tax that
                  we commonly call GST was levied for businesses with an annual
                  turnover of Rs. 20 lakhs and above (Rs. 10 lakhs for Northeast
                  and hill states). This 15-digit GST Identification Number has
                  indeed brought in a lot of structure and efficiency in the
                  system since earlier there were multiple indirect taxes
                  applicable for state and central both such as VAT, service
                  tax, excise duty, and more.
                </p>
                <p className="mb-4">
                  When you are a start-up or a young entrepreneur, this can be a
                  bit overwhelming due to lack of awareness or clarity. This
                  blog will breakdown the details in a simplified manner and
                  help you understand the significance of GST, advantages,
                  challenges, registration process, required documents, and its
                  role in business growth.
                </p>
                <div className="relative w-full p-4 pb-2  ">
                  <div className="absolute bottom-0 right-0 w-1/3 h-14 border-r-2 border-b-2 border-r-[#F30402] border-b-[#F30402]"></div>
                  <div className="absolute top-0 left-0 w-1/3 h-14 bg-transparent border-l-2 border-l-[#F30402] border-t-2 border-t-[#F30402]"></div>
                  <h2 className="text-2xl font-semibold mb-3">Key Takeaways</h2>
                  <ul className={style.listDisc}>
                    <li>
                      GST, launched on July 1, 2017, consolidates multiple
                      indirect taxes for businesses over Rs. 20 lakhs.
                    </li>
                    <li>
                      GST registration boosts credibility and transparency,
                      enhancing stakeholder trust.
                    </li>
                    <li>
                      The online registration simplifies tax compliance for all
                      business sizes.
                    </li>
                    <li>
                      GST eliminates the &#39;tax on tax&#39; system, benefiting
                      both organised and unorganised sectors.
                    </li>
                    <li>
                      Future AI and blockchain integration will enhance GST
                      accuracy and customer experience.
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
                    What are the benefits of GST Registration in India?
                    </h2>
                    <p className="mb-4">
                      In today&#39;s digital era, everyone prefers the ease of
                      managing things from the comfort of their homes and
                      offices, then how could tax compliance be left behind.
                      This centralized platform helps businesses eliminate
                      complexities that come with multiple tax registrations
                      which facilitates ease of compliance and adherence to
                      regulatory requirements, and the best part is that
                      it&#39;s online!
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
                  <h3 className="text-xl font-semibold mb-3">
                    Taxation Simplified
                  </h3>
                  <ul className={style.listDisc}>
                    <li>
                      GST registration makes your business legit, leading to
                      greater trust and transparency among stakeholders,
                      resulting in better credibility in the marketplace.
                    </li>
                    <li>
                      The unified tax system has opened more opportunities for
                      businesses to expand in other states without bothering
                      about different tax regulations.
                    </li>
                    <li>
                      The accessibility of online registration has brought in
                      more inclusivity as it caters to businesses of all sizes
                      and sectors, regardless of the location or resources.
                    </li>
                    <li>
                      The flexibility of online registration eliminates
                      geographical barriers and empowers entrepreneurs to manage
                      their tax affairs with ease.
                    </li>
                    <li>
                      GST has led to a proper billing system for the purchase of
                      any goods or services, leading to significant reduction in
                      corruption and black money.
                    </li>
                  </ul>
                </section>
                <br />
                <section
                  id="4"
                  ref={(el) =>
                    (sectionRefs.current[sectionRefs.current.length] = el)
                  }
                >
                  <h2 className="text-xl font-semibold mb-3">
                    2. Improved Cash Flow Management
                  </h2>
                  <p className="mb-4">
                    Cash flow is the lifeblood of any small business. Even if a
                    business is making money, it can still run into trouble if
                    payments are delayed or unexpected costs come up. A business
                    loan helps fix these cash flow problems by providing extra
                    money to cover everyday costs, pay workers, and handle other
                    expenses without any breaks. For a small manufacturing unit
                    in Mumbai, a business loan can bridge the gap between
                    delayed payments from clients and the need to pay suppliers
                    and employees on time, preventing disruptions in operations
                    and maintaining steady growth.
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
                  How to do GST Registration online?
                  </h2>
                  <ol className={style.listDecimal}>
                    <li>
                      Visit the official GST Portal –{" "}
                      <a
                        href="https://www.gst.gov.in"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-500 underline"
                        aria-label="gst-portal"
                      >
                        www.gst.gov.in
                      </a>
                    </li>
                    <li>
                      On the homepage, select “Services” and choose
                      “Registration” from the dropdown menu.
                    </li>
                    <li>
                      Click on “New Registration” under the “Registration”
                      section.
                    </li>
                    <li>Choose the “Taxpayer” category to proceed.</li>
                    <li>
                      Fill out the GST REG-01 form with key details like PAN,
                      mobile, email etc. to complete the registration.
                    </li>
                    <li>
                      An OTP will be sent to the mobile number and email
                      provided for verification.
                    </li>
                    <li>
                      Upload the required documents – PAN & AADHAR card, proof
                      of business registration (deed/certificate), address proof
                      of business operations (rent agreement/electricity bill),
                      bank account details (cancelled cheque/bank statement),
                      digital signature (for companies and LLPs)
                    </li>
                    <li>
                      After submission, you will receive an ARN (Application
                      Reference Number) to track your application status.
                    </li>
                    <li>
                      Once the application is processed, you will receive your
                      15-digit GSTIN.
                    </li>
                  </ol>
                </section>
                <br />
                <section
                  id="6"
                  ref={(el) =>
                    (sectionRefs.current[sectionRefs.current.length] = el)
                  }
                >
                  <h2 className="text-xl font-semibold mb-3">
                    4. Upgrading Technology and Equipment
                  </h2>
                  <p className="mb-4">
                    In today&#39;s fast-moving world, businesses need to use the
                    latest technology and equipment to stay ahead. A business
                    loan can help you buy new machines, upgrade your computers,
                    or get the best software, so your business stays modern and
                    works well. For instance, a small dairy farm in Punjab might
                    use a business loan to invest in modern milking machines and
                    refrigeration systems. This increases production efficiency
                    helping the farm meet growing demand and grow profits.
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
                  How to manage hurdles in GST Registration?
                  </h2>
                  <p className="mb-4">
                    Understanding new systems and processes can be a bit
                    cumbersome initially. There could be some technical glitches
                    or documentation errors leading to delays and rejections but
                    that’s the case with a lot of platforms. Seeking assistance
                    from support channels can mitigate this challenge and
                    ensuring the submission of right documents will minimize
                    this risk of errors.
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
                  Benefits of GST Registration for government and common man
                  </h2>
                  <table className="w-full text-left mb-4 border border-black">
                    <thead className="border border-black">
                      <tr className="border border-black w-[50%]">
                        <th className="border border-black p-2">
                          What’s in it for the government?
                        </th>
                        <th className="border border-black p-2 w-[50%]">
                          What’s in it for the common man?
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="border border-black p-2">
                          The unified tax system creates confidence in the
                          international market, thereby increasing the
                          opportunity for foreign investment, enabling a higher
                          import & export market.
                        </td>
                        <td className="border border-black p-2">
                          It eliminates the ‘tax on tax’ system as GST is a
                          one-time tax, and the unorganized sector is far more
                          regulated.
                          <br /> Not only is the registration process simplified
                          but the number of compliances are also fewer.
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </section>
                <br />
                <section
                  id="9"
                  ref={(el) =>
                    (sectionRefs.current[sectionRefs.current.length] = el)
                  }
                >
                  <h2 className="text-xl font-semibold mb-3">
                  Future of GST is bright

                  </h2>
                  <p>
                    GST has revolutionized the Indian tax system and given a
                    boost to business efficiency. With integration of artificial
                    intelligence and blockchain, it will further enhance the
                    accuracy and deliver a superior customer experience.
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
