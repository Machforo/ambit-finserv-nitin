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
import image from "@/src/assets/images/msme.png";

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
    { id: "1", title: "What Does UDYAM Registration Mean?" },
    { id: "2", title: "What Does Udyam Registration Include?" },
    { id: "3", title: "Eligibility Criteria for UDYAM registration" },
    { id: "4", title: "Key Benefits of UDYAM Registration" },
    { id: "5", title: "Key Considerations for UDYAM Registration" },
    { id: "6", title: "Our Take" },
    { id: "7", title: "FAQs" },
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
                  alt="UDYAM Registration Guide for MSMEs"
                  className="border rounded-md object-cover w-full h-96"
                />
                <SocialMediaIcons />
                <p className="mb-4">
                  MSMEs are the backbone of the Indian economy and they
                  contribute to 30% of the country&#39;s GDP. The government
                  also realizes this, and hence, taking steps to formalize the
                  MSME sector in India.
                </p>

                <p className="mb-4">
                  UDYAM registration is a government initiative that identifies
                  micro, small, and medium enterprises and allows them to access
                  numerous benefits. According to the May 2025 SIDBI report,
                  there are over 6.2 Crores UDYAM-registered MSMEs in India.
                </p>

                <p className="mb-4">
                  Let&apos;s understand more about UDYAM registration and steps
                  to register your MSME business under it.
                </p>
                <div className="relative w-full p-4 pb-2  ">
                  <div className="absolute bottom-0 right-0 w-1/3 h-14 border-r-2 border-b-2 border-r-[#F30402] border-b-[#F30402]"></div>
                  <div className="absolute top-0 left-0 w-1/3 h-14 bg-transparent border-l-2 border-l-[#F30402] border-t-2 border-t-[#F30402]"></div>
                  <h2 className="text-2xl font-semibold mb-3">Key Takeaways</h2>
                  <ul className={style.listDisc}>
                    <li>
                      <strong>Official MSME Recognition:</strong> UDYAM is the
                      government&#39;s free, completely online system to
                      register your business as an MSME. It&apos;s now the
                      mandatory portal, replacing the old Udyog Aadhar.
                    </li>
                    <li>
                      <strong>Unlock Major Benefits:</strong> Registration gives
                      you access to low-interest loans, government subsidies,
                      participation in tenders, tax rebates, and legal
                      protection against delayed payments.
                    </li>
                    <li>
                      <strong>Simple & Permanent:</strong> The process is
                      paperless, requiring only your Aadhaar and PAN details.
                      The certificate has lifetime validity and does not need
                      renewal.
                    </li>
                    <li>
                      <strong>Revised Classification:</strong> The revised
                      criteria for classifying a business as Micro, Small, or
                      Medium, based on investment and turnover, are effective
                      from April 1, 2025.
                    </li>
                    <li>
                      <strong>Re-registration on UDYAM portal:</strong>{" "}
                      Businesses registered under Udyog aadhar should
                      re-register their businesses on UDYAM portal to be
                      re-classified as per the revisions.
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
                      What Does UDYAM Registration Mean?
                    </h2>
                    <p className="mb-4">
                      UDYAM registration is a government initiative that
                      identifies micro, small, and medium enterprises, enabling
                      them to access various financial and operational benefits.
                    </p>
                    <p className="mb-4">
                      It is a paperless, self-declared online registration
                      process for registering MSMEs to become legal entities. An
                      enterprise, once registered with Udyam, gets an
                      e-certificate consisting of a 16-digit alphanumeric
                      registration number.
                    </p>
                    <p className="mb-4">
                      The UDYAM registration certificate is necessary for MSMEs
                      to obtain loans from banks and NBFCs. It also makes them
                      eligible for different government schemes and benefits
                      launched solely to help MSMEs succeed.
                    </p>
                    <p className="mb-4">
                      Udyam Registration is a free and fully online process
                      introduced by the Government of India for Micro, Small,
                      and Medium Enterprises (MSMEs). Under this
                      self-declaration system, business owners can register
                      their enterprise online and receive an e-certificate
                      called the Udyam Certificate.
                    </p>
                    <p className="mb-4">
                      Launched in July 2020 by the Ministry of MSME, it replaced
                      the earlier Udyog Aadhaar system. The primary goal of
                      Udyam Registration is to simplify the MSME registration
                      process, make compliance easier, and provide official
                      recognition to enterprises based on their investment and
                      turnover.
                    </p>
                    <p className="mb-4">
                      With the Udyam Certificate, MSMEs become eligible for
                      several benefits. These include easy access to government
                      schemes such as low-interest collateral-free business
                      loans, direct participation in government tenders, and
                      priority sector lending from banks and NBFCs.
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
                  id="2"
                  ref={(el) =>
                    (sectionRefs.current[sectionRefs.current.length] = el)
                  }
                >
                  <h2 className="text-xl font-semibold mb-3">
                    What Does Udyam Registration Include?
                  </h2>
                  <p className="mb-4">
                    When you complete Udyam Registration, you receive an
                    official Udyam Certificate issued by the Ministry of MSME.
                    This digital certificate serves as proof of your MSME status
                    and contains all the essential details of your enterprise.
                  </p>
                  <p className="mb-4">
                    The Udyam Certificate typically includes:
                  </p>
                  <ul className={style.listDisc}>
                    <li>A 16-digit unique Udyam Registration Number (URN)</li>
                    <li>A scannable QR code for instant verification</li>
                    <li>
                      Basic details of the enterprise, such as name, type of
                      organization, and official address
                    </li>
                    <li>Information about the owner/authorized signatory</li>
                    <li>
                      Classification of the business as Micro, Small, or Medium
                      Enterprise based on investment and turnover
                    </li>
                  </ul>
                  <p className="mb-4">
                    Another important point to note is that the Udyam
                    Certificate has no expiry and does not require renewal. Once
                    an enterprise is registered, the URN remains valid for a
                    lifetime. The only requirement is to update the details on
                    the Udyam portal if there are any changes in turnover,
                    investment, or ownership.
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
                    Eligibility Criteria for UDYAM registration
                  </h2>
                  <p className="mb-4">
                    Effective 1st April, 2025, the MSMEs will be classified
                    based on the new classification introduced in the budget
                    2025-2026 by the Finance Minister.
                  </p>
                  <p className="mb-4">
                    Here we have summarized the latest classification of MSMEs
                    based on investment limit and turnover:
                  </p>

                  <table className="table-auto w-full mb-4 border-collapse">
                    <thead>
                      <tr className="bg-[#853047] text-white">
                        <th className="p-2 border">Enterprise Type</th>
                        <th className="p-2 border">Investment Limit</th>
                        <th className="p-2 border">Turnover Limit</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="">
                        <td className="p-4 border font-semibold">MICRO</td>
                        <td className="p-4 border">up to Rs. 2.5 crore</td>
                        <td className="p-4 border">up to Rs. 10 crore</td>
                      </tr>
                      <tr className="">
                        <td className="p-4 border font-semibold">SMALL</td>
                        <td className="p-4 border">up to Rs. 25 crore</td>
                        <td className="p-4 border">up to Rs. 100 crore</td>
                      </tr>
                      <tr className="">
                        <td className="p-4 border font-semibold">MEDIUM</td>
                        <td className="p-4 border">up to Rs. 125 crore</td>
                        <td className="p-4 border">up to Rs. 500 crore</td>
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
                    Complete Online UDYAM Registration Guide
                  </h2>
                  <p className="mb-4">
                    Completing your Udyam Registration online is a simple,
                    paperless process that requires only your Aadhaar details,
                    as the system is directly linked with Income Tax and GST
                    databases. According to the official Udyam Portal, the
                    entire Udyam Certificate process is free, fully online, and
                    based on self-declaration, with no need to upload physical
                    documents.
                  </p>
                  <p className="mb-4">
                    For your convenience, here is the step-by-step guide to the
                    complete Udyam Registration process:
                  </p>

                  <ol className={style.listDisc}>
                    <li>
                      <strong>STEP 1:</strong> Visit the official UDYAM
                      Registration portal
                    </li>
                    <li>
                      <strong>STEP 2:</strong> Click on &quot;For New Enterprise
                      who are not Registered yet as MSME or those with
                      EM-II&quot;
                    </li>
                    <li>
                      <strong>STEP 3:</strong> Enter the Aadhar number and name
                      of the entrepreneur as per the Aadhar card. Click on
                      &quot;Validate & generate OTP&quot;.
                    </li>
                    <li>
                      <strong>STEP 4:</strong> Once the Aadhar is validated,
                      proceed to the PAN verification page. Enter PAN number,
                      Type of Organisation, and click on the
                      &quot;Validate&quot; button. Indicate whether you have a
                      valid GSTIN and previous year&apos;s ITR.
                    </li>
                    <li>
                      <strong>STEP 5:</strong> Fill in the bank account details
                      including IFSC code and bank account number, of the
                      enterprise.
                    </li>
                    <li>
                      <strong>STEP 6:</strong> Provide details of your business
                      activity, including National Industrial Classification
                      code (NIC codes).
                    </li>
                    <li>
                      <strong>STEP 7:</strong> Confirm the submitted information
                      for correctness and click submit.
                    </li>
                    <li>
                      <strong>STEP 8:</strong> Check your registered email and
                      phone number. You should have received the Udyam
                      Registration Number (URN).
                    </li>
                    <li>
                      <strong>STEP 9:</strong> Now you can download your Udyam
                      registration certificate. To download/print your Udyam
                      registration, you can go to the Print/Verify option in the
                      top menu. In the drop down, select Print Udyam
                      Certificate. Enter URN, mobile no. and validate the OTP.
                      You should see the certificate appear on the screen. Now
                      you can save or print it as per the requirement.
                    </li>
                  </ol>
                </section>
                <br />
                <section
                  id=""
                  ref={(el) =>
                    (sectionRefs.current[sectionRefs.current.length] = el)
                  }
                >
                  <div className="relative w-full p-4 pb-2 bg-gray-50 border-l-4 border-[#853047] mb-4">
                    <h3 className="text-lg font-semibold mb-3">
                      What is the Use of NIC Code in India?
                    </h3>
                    <p className="mb-4">
                      The National Industrial Classification (NIC) code is a
                      unique 5-digit code assigned by the government to classify
                      and identify business activities in India. It shows the
                      type of work a business does, such as manufacturing,
                      services, or trading. This code is required for
                      registrations like Udyam, GST and company incorporation
                      and helps the government properly categorise businesses
                      for compliance, schemes, and records.
                    </p>
                  </div>
                </section>
                <br />
                <section
                  id=""
                  ref={(el) =>
                    (sectionRefs.current[sectionRefs.current.length] = el)
                  }
                >
                  <h2 className="text-xl font-semibold mb-3">
                    Documents required for UDYAM Registration
                  </h2>
                  <p className="mb-4">
                    The UDYAM registration process is simple, completely
                    paperless and 100% online. You will need the following
                    documents for online UDYAM registration.
                  </p>
                  <ul className={style.listDisc}>
                    <li>
                      Enterprise owner&apos;s or Authorised signatory&apos;s
                      Aadhar number
                    </li>
                    <li>PAN Card of the enterprise</li>
                    <li>GSTIN, if applicable</li>
                    <li>
                      Business address proof such as electricity bills,
                      telephone bills etc.
                    </li>
                    <li>Bank account details</li>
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
                    Key Benefits of UDYAM Registration for MSMEs
                  </h2>
                  <p className="mb-4">
                    UDYAM registration provides several advantages that help
                    MSMEs grow and sustain their businesses. Some key benefits
                    include:
                  </p>
                  <ul className={style.listDecimal}>
                    <li>
                      <strong>Financial Benefits:</strong> MSMEs can avail of
                      low-interest loans, collateral-free credit from banks and
                      financial institutions, and tax benefits, rebates,
                      commissions and other financial aid.
                    </li>
                    <li>
                      <strong>Government Schemes:</strong> Eligible businesses
                      can participate in government tenders and schemes, and
                      receive subsidies.
                    </li>
                    <li>
                      <strong>Market Access:</strong> Registered MSMEs receive
                      market development assistance, easier access to
                      international trade benefits, and protection under the
                      delayed payment act.
                    </li>
                    <li>
                      <strong>Ease of Doing Business:</strong> With a unique
                      UDYAM certificate, businesses gain market credibility,
                      leading to better partnerships and opportunities both in
                      India and globally.
                    </li>
                    <li>
                      <strong>Protection:</strong> The MSME can get legal
                      protection against delayed payments under the MSME Delayed
                      Payments Act and receives faster dispute resolution.
                    </li>
                    <li>
                      <strong>Hassle-free:</strong> This is a complete online,
                      paperless process without any fees and no renewals
                      required since it is a permanent registration, with
                      simplified compliance and legal support; however, any
                      change in your business will need to be updated on the
                      portal. The certificate is available online for easy
                      access from anywhere.
                    </li>
                    <li>
                      <strong>Other support:</strong> The MSME also mentorship
                      and incubation support.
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
                  <h2 className="text-xl font-semibold mb-3">Our Take</h2>
                  <p className="mb-4">
                    This straightforward process can significantly enhance
                    business growth and opportunities. Remember, UDYAM
                    registration is not just a certificate; it is a gateway to a
                    brighter future for every MSME business.
                  </p>

                  <p className="mb-4">
                    So, have you registered your business with UDYAM
                    registration? If not, do it right now and start enjoying its
                    benefits.
                  </p>
                </section>
                <br />

                <section
                  id="7"
                  ref={(el) =>
                    (sectionRefs.current[sectionRefs.current.length] = el)
                  }
                >
                  <h2 className="text-2xl font-semibold mb-4">FAQs</h2>

                  <div className="space-y-4">
                    <div>
                      <h3 className="text-lg font-semibold mb-2">
                        Is UDYAM registration free?
                      </h3>
                      <p className="mb-4">
                        Yes, UDYAM registration is completely free of cost.
                      </p>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold mb-2">
                        How is UDYAM different from Udyog Aadhar?
                      </h3>
                      <p className="mb-4">
                        Udyam is the current mandatory registration for MSMEs,
                        replacing the discontinued Udyog Aadhar. Unlike its
                        predecessor, UDYAM is a fully online, paperless process
                        automatically verified with Income Tax and GST data.
                      </p>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold mb-2">
                        What is the use of UDYAM for MSMEs?
                      </h3>
                      <p className="mb-4">
                        It provides recognition, financial support, tax
                        benefits, and access to government contracts.
                      </p>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold mb-2">
                        Is Udyam Registration mandatory for a company?
                      </h3>
                      <p className="mb-4">
                        No, Udyam registration is not mandatory for a company.
                        It is mandatory for companies or businesses who want to
                        be classified as Micro, Small, Medium Enterprise (MSME)
                        to take advantage of government policies, benefits,
                        subsidies etc.
                      </p>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold mb-2">
                        Who is eligible for UDYAM registration?
                      </h3>
                      <p className="mb-4">
                        Any company or business that meets the
                        government-defined turnover and investment criteria are
                        eligible for UDYAM registration. These include various
                        business structures like proprietorship, LLPs and
                        Trusts.
                      </p>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold mb-2">
                        Is Udyog Aadhar still valid?
                      </h3>
                      <p className="mb-4">
                        No, enterprises registered under Udyog Aadhar need to
                        migrate to UDYAM.
                      </p>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold mb-2">
                        What are the benefits of an UDYAM certificate?
                      </h3>
                      <p className="mb-4">
                        Lower interest rates, government schemes, easier access
                        to credit, and market development support.
                      </p>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold mb-2">
                        What documents are required for UDYAM registration?
                      </h3>
                      <p className="mb-4">
                        Only Aadhaar and PAN details are required; other data is
                        auto-fetched from linked databases.
                      </p>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold mb-2">
                        Can I register for UDYAM online?
                      </h3>
                      <p className="mb-4">
                        Yes, UDYAM registration is a 100% online process through
                        the government portal.
                      </p>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold mb-2">
                        Which domain is free for MSMEs?
                      </h3>
                      <p className="mb-4">
                        The government offers various MSME support programs, but
                        domain name registration is not included.
                      </p>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold mb-2">
                        Is Udyog Aadhar and Aadhaar the same?
                      </h3>
                      <p className="mb-4">
                        No, Udyog Aadhar and Aadhar are not the same. Udyog
                        aadhar provides information about your businesses and
                        acts as an identity card of the MSMEs. Aadhar, on the
                        other hand, is an individual&apos;s ID proof that
                        consists of their address, name and photograph.
                      </p>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold mb-2">
                        What is the full form of NIC in Udyam?
                      </h3>
                      <p className="mb-4">
                        NIC stands for National Industrial Classification Code,
                        in Udyam. It is a unique 5-digit code that classifies
                        businesses based on their economic activities.
                      </p>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold mb-2">
                        What is the full form of URN in Udyam?
                      </h3>
                      <p className="mb-4">
                        The full-form of URN in UDYAM stands for Udyam
                        Registration Number. It is a 19-digit unique identity
                        code assigned to businesses after they are registered on
                        MSME Udyam portal.
                      </p>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold mb-2">
                        How can I download a Udyam certificate?
                      </h3>
                      <p className="mb-4">
                        To download Udyam certificate, follow the following
                        steps:
                      </p>
                      <ul className={style.listDisc}>
                        <li>Go to the official Udyam registration website</li>
                        <li>
                          On the top menu, you&apos;ll see an option that says
                          &quot;Print & Verify&quot;. Click on it.
                        </li>
                        <li>
                          Choose &quot;Print Udyam Certificate&quot; in the
                          dropdown menu and click on it.
                        </li>
                        <li>
                          Enter Your Details: The site will now ask for two
                          things: Your 19-digit Udyam Registration Number (URN)
                          and Your mobile number (the one linked to your
                          registration).
                        </li>
                        <li>
                          Enter the OTP you received on your registered mobile
                          number in the box provided.
                        </li>
                        <li>
                          You can now view and download your Udyam certificate.
                          Click the &quot;Print&quot; or &quot;Download&quot;
                          button to save it as a PDF on your phone or computer.
                        </li>
                      </ul>
                    </div>
                  </div>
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
