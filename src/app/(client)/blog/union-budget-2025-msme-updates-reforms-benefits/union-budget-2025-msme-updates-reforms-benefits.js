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
import image from "../../../../assets/images/budget-2025.jpg";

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
      label: "Union Budget 2025-26: MSMEs Set to Soar",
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
      title: "Union Budget 2025-26: MSMEs Set to Soar",
    },
    { id: "1", title: "Key Takeaways" },
    { id: "3", title: "New MSME Classification Criteria for MSMEs" },
    { id: "4", title: "Why does this matter?" },
    { id: "5", title: "Cutting through the red tape: Ease of doing business" },
    { id: "6", title: "What’s in it for MSMEs?" },
    { id: "7", title: "Fueling growth: Bigger and better credit access" },
    { id: "8", title: "The Key Announcements:" },
    { id: "9", title: "Putting more money in consumers’ hands: Tax reforms that matter" },
    { id: "10", title: "Stability matters: Fiscal prudence and MSME growth" },
    { id: "11", title: "How this helps MSMEs:" },
    { id: "12", title: "What should MSMEs do now?" },
    { id: "13", title: "Frequently Asked Questions" },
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
                  <h1>Union Budget 2025-26: MSMEs Set to Soar</h1>
                </section>
                <p className="md:ml-[0px] flex items-center gap-1 ml-10 mb-4 text-base font-medium text-gray-400">
                  <IoIosCalendar fill="gray" className="h-5 w-5" /> 04 February
                  2025
                </p>
                <img
                  src={image.src}
                  className="border rounded-md object-cover w-full h-96"
                />
                <SocialMediaIcons />
                <p className="my-4">
                  We have all been aware that MSMEs are the backbone of India&#39;s
                  economy, contributing nearly 30% to the GDP and employing over
                  11 Crore people.
                  <br />
                  <br />
                  With the Union Budget 2025-26 presented by the honourable
                  Finance Minister on the 1st of February, the government has
                  reaffirmed its commitment to the MSME sector, recognizing it
                  as one of the most powerful engines driving economic growth.
                  By introducing policy changes, regulatory relaxations and
                  financial incentives the budget has set the stage for MSMEs to
                  scale new heights. But what do these reforms mean for
                  businesses on the ground? Can it redefine how small and medium
                  enterprises operate, scale, and compete in the Indian and
                  global markets?
                  <br />
                  <br />
                  Let us break it down and tell you what is changing, why it
                  matters, and how MSMEs can turn these reforms into real
                  opportunities.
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
                        <strong>Revised MSME Classification:</strong> The
                        government has doubled turnover thresholds and increased
                        investment limits by 2.5 times, allowing more businesses
                        to qualify as MSMEs. This will allow more companies to
                        benefit from MSME schemes and enable smoother
                        transitions for growing micro, small, and medium
                        enterprises.
                      </li>
                      <li>
                        <strong>Expanded Credit Guarantee for MSMEs:</strong>{" "}
                        The Credit Guarantee cover has been enhanced to ₹10
                        crore, unlocking ₹1.5 lakh crore in additional funding
                        for businesses over the next 5 years. Tailored credit
                        cards for micro-enterprises with a ₹5 lakh limit will
                        improve access to working capital for smaller
                        businesses.
                      </li>
                      <li>
                        <strong>Government-Backed Support for Startups:</strong>{" "}
                        The ₹10,000 crore Fund of Funds will offer additional
                        funding opportunities for startups and innovation-driven
                        MSMEs, supporting their global competitiveness and
                        scalability.
                      </li>
                      <li>
                        <strong>Ease of Doing Business Initiatives: </strong> A
                        dedicated high-level committee will simplify compliance
                        processes, reduce regulatory burdens, and improve
                        trust-based governance, creating a more
                        business-friendly environment for MSMEs.
                      </li>
                      <li>
                        <strong>Empowering Women Entrepreneurs: </strong>
                        Special initiatives for 5 lakh first-time women
                        entrepreneurs from Scheduled Castes and Scheduled Tribes
                        include up to ₹2 crore in term loans, along with online
                        training, promoting gender inclusivity in business.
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
                    New MSME Classification Criteria for MSMEs
                  </h2>
                  <p className="mb-4">
                    Do you feel your business is too large to be considered a
                    micro-enterprise but not big enough to compete with big
                    companies? The Indian government has updated the criteria
                    for Micro, Small, and Medium Enterprises (MSMEs) to help
                    businesses grow more smoothly.
                    <br />
                    As per the new criteria for MSMEs, the investment limit for
                    MSME classification will be increased 2.5 times, while the
                    turnover threshold will be doubled.
                    <br />
                    The table below summarizes the change in criteria as per the
                    new definition of MSME.
                  </p>

                  <table className="table-auto w-full mb-4 border-collapse">
                    <thead>
                      <tr className="">
                        <th className="p-2 border border-black">Enterprise Type</th>
                        <th className="p-2 border border-black">Old Turnover Limit</th>
                        <th className="p-2 border border-black">New Turnover Limit</th>
                        <th className="p-2 border border-black">Old Investment Limit</th>
                        <th className="p-2 border border-black">New Investment Limit</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="">
                        <td className="p-4 border border-black">Micro</td>
                        <td className="p-4 border border-black">₹5 Crore</td>
                        <td className="p-4 border border-black">₹10 Crore</td>
                        <td className="p-4 border border-black">₹1 Crore</td>
                        <td className="p-4 border border-black">₹2.5 Crore</td>
                      </tr>
                      <tr className="">
                        <td className="p-4 border border-black">Small</td>
                        <td className="p-4 border border-black">₹50 Crore</td>
                        <td className="p-4 border border-black">₹100 Crore</td>
                        <td className="p-4 border border-black">₹10 Crore</td>
                        <td className="p-4 border border-black">₹25 Crore</td>
                      </tr>

                      <tr className="">
                        <td className="p-4 border border-black">Medium</td>
                        <td className="p-4 border border-black">₹250 Crore</td>
                        <td className="p-4 border border-black">₹500 Crore</td>
                        <td className="p-4 border border-black">₹50 Crore</td>
                        <td className="p-4 border border-black">₹125 Crore</td>
                      </tr>
                    </tbody>
                  </table>
                  <p className="mb-4">
                    These changes will create a more inclusive growth
                    environment where businesses can transition smoothly without
                    regulatory hurdles.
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
                    Why does this matter?
                  </h2>
                  <ul className={style.listDisc}>
                    <li>
                      More businesses will now qualify as MSMEs, unlocking
                      easier access to credit, subsidies, and government
                      contracts.
                    </li>
                    <li>The government&#39;s Credit Guarantee Schemes for MSMEs will now apply to a wider range of firms, enabling easier access to both secured and{' '}
                      <a href="https://finvest.ambit.co/unsecured-business-loan" style={{ textDecoration: 'underline' }}
                      > unsecured business loans</a>.
                      </li>
                    <li>
                      Growing firms will not have to fear losing their MSME
                      benefits if they scale up.
                    </li>
                    <li>
                      Expect a ripple effect: higher job creation, greater
                      market competition, and stronger economic contributions
                      from the sector.
                    </li>
                  </ul>
                  <p className="mb-4">
                    With the MSME threshold expansion, we can potentially add
                    5-7 million more jobs in the next five years. So, if your
                    business is on the cusp of expansion, now is the perfect
                    time to re-evaluate your growth strategy and tap into new
                    benefits.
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
                    Cutting through the red tape: Ease of doing business
                  </h2>
                  <p className="mb-4">
                    Navigating the maze of regulations, licenses and
                    certifications could sometimes feel like running a marathon
                    in quicksand. A recent World Bank report on Ease of Doing
                    Business ranked India 63rd among 190 nations, with MSMEs
                    citing regulatory hurdles as a top barrier to growth. The
                    Union Budget 2025-26 aims to alter that by announcing a
                    high-level committee dedicated to simplifying regulatory
                    processes. The committee will aim to strengthen trust-based
                    economic governance, ensuring a more business-friendly
                    environment.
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
                    What&#39;s in it for MSMEs?
                  </h2>
                  <ul>
                    <li>
                      Fewer bureaucratic hurdles mean faster approvals and less
                      paperwork.
                    </li>
                    <li>
                      Reduced compliance costs free up capital for core business
                      operations.
                    </li>
                    <li>
                      More streamlined processes can encourage foreign and
                      domestic investors to partner with Indian MSMEs.
                    </li>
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
                    Fueling growth: Bigger and better credit access
                  </h2>
                  <p className="mb-4">
                    Lack of credit has long been the Achilles heel for MSMEs,
                    holding back their growth potential. But the announcements
                    made in the budget could really prove transformational.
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
                    The Key Announcements:
                  </h2>
                  <ul>
                    <li>
                      <strong>Enhanced Credit Guarantee: </strong>
                      The government has doubled the credit guarantee cover
                      under the Credit Guarantee Fund Trust for Micro and Small
                      Enterprises (CGTMSE) from currently Rs. 5 Crore to Rs. 10
                      crore, unlocking Rs. 1.5 lakh crore in additional funding
                      over the next five years. This move will encourage Banks
                      and NBFCs to provide more business loans to micro and
                      small businesses, providing them with the much-needed
                      capital for growth.
                    </li>
                    <br/>
                    <li>
                      <strong>
                        Customized Credit Card for Micro-Enterprises:{" "}
                      </strong>
                      A Rs. 5 lakh limit-tailored credit card exclusively for
                      micro-enterprises, with 10 lakh cards expected to be
                      issued in the next five years. This will provide
                      businesses with instant access to working capital,
                      fostering growth and stability.
                    </li>
                    <br/>
                    <li>
                      <strong>
                        ₹10,000 Crore Fund of Funds for Startups:{" "}
                      </strong>
                      A game-changer for innovation-driven MSMEs and Start-ups
                      looking to scale and compete globally, which complements
                      the government&#39;s existing ₹10,000 crore contribution.
                      These funds are routed through venture capital funds or
                      Private Equity Funds or some special purpose funds
                      (daughter funds). These daughter funds, invest these funds
                      along with their own capital into MSMEs and Startups in
                      the form of debt or equity or a combination of both.
                      <br/>
                      Building on the success of the existing corpus of Rs.
                      10,000 Crore which attracted investment commitment of
                      around Rs. 91,000 Crore from various funds, the government
                      announced an additional infusion of Rs. 10,000 Crore in
                      the fund of funds which is expected to boost the access to
                      growth capital for Start-ups and MSMEs.
                    </li>
                    <br/>
                    <li>
                      <strong>Empowering Women Entrepreneurs: </strong>
                      Special support for 5 lakh first-time women entrepreneurs
                      from Scheduled Castes and Scheduled Tribes, offering up to
                      ₹2 crore in term loans along with online training. This is
                      indeed a significant step towards gender inclusivity in
                      business.
                    </li>
                    <br/>
                    <li>
                      <strong>Boosting MSME Exports: </strong>A new term loan
                      scheme has been announced for offering up to ₹20 crore to
                      MSME exporters. This will strengthen their global
                      competitiveness and expand India&#39;s footprint in
                      international trade.
                    </li>
                  </ul>
                  <p className="mb-4">
                    The RBI reports that only around 16% of MSMEs in India have
                    access to formal credit in the form of business loans. With
                    these measures, the government aims to increase credit
                    penetration to at least 25% by 2028, unlocking an estimated
                    Rs.5 lakh crore in economic activity.
                  </p>
                  <h3 className="text-lg font-semibold mb-3">
                    What this means for you:
                  </h3>
                  <ul>
                    <li>
                      If you have been holding back on expansion due to a lack
                      of funds, now is the time to reconsider. Approach your
                      lenders for business loans to expand your business.
                    </li>
                    <li>
                      Women entrepreneurs can access dedicated financial and
                      educational support, making business ownership more
                      accessible.
                    </li>
                    <li>
                      Export-focused MSMEs can tap into global markets with
                      better financial backing.
                    </li>
                  </ul>
                  <br />
                </section>
                <section
                  id="9"
                  ref={(el) =>
                    (sectionRefs.current[sectionRefs.current.length] = el)
                  }
                >
                  <h2 className="text-xl font-semibold mb-3">
                    Putting more money in consumers’ hands: Tax reforms that
                    matter
                  </h2>
                  <p className="mb-4">
                    The direct tax reforms introduced in this budget would leave
                    more disposable income, estimated to be around Rs. 1 lakh
                    Crore, with the consumers. Higher disposable income with
                    consumers means higher demand for MSME goods and services.
                    This is expected to address, to some extent, the slowdown in
                    consumption witnessed amongst urban consumers over the last
                    few months.
                  </p>
                </section>
                <br />
                <section
                  id="10"
                  ref={(el) =>
                    (sectionRefs.current[sectionRefs.current.length] = el)
                  }
                >
                  <h2 className="text-xl font-semibold mb-3">
                    Stability matters: Fiscal prudence and MSME growth
                  </h2>
                  <p className="mb-4">
                    Businesses thrive in a stable macroeconomic environment. In
                    this budget, the government has reaffirmed its commitment to
                    macroeconomic stability by staying on course to
                    progressively reduce the fiscal deficit and maintain
                    inflation control. India is well on track to attain a fiscal
                    deficit to GDP ratio below 4.5% in FY 2025-26.
                  </p>
                </section>
                <br />
                <section
                  id="11"
                  ref={(el) =>
                    (sectionRefs.current[sectionRefs.current.length] = el)
                  }
                >
                  <h2 className="text-xl font-semibold mb-3">
                    How this helps MSMEs:
                  </h2>
                  <ul className={style.listDisc}>
                    <li>Stability attracts more investment into the sector.</li>
                    <li>
                      Inflation control ensures raw material costs don&#39;t
                      spiral out of control.
                    </li>
                    <li>
                      A balanced fiscal approach means better long-term economic
                      conditions for businesses.
                    </li>
                  </ul>
                  <p className="mb-4">
                    MSMEs should leverage this stability to plan long-term
                    strategies, focusing on sustainable growth rather than
                    short-term survival.
                  </p>
                </section>
                <br />
                <section
                  id="11"
                  ref={(el) =>
                    (sectionRefs.current[sectionRefs.current.length] = el)
                  }
                >
                  <h2 className="text-xl font-semibold mb-3">
                    What should MSMEs do now?
                  </h2>
                  <ul className={style.listDisc}>
                    <li>
                      <strong>Assess your MSME status: </strong>
                      If your business qualifies under the revised definition of
                      MSME, start with exploring the incentives and Credit
                      Guarantee schemes which now become available for your
                      business.
                    </li>
                    <li>
                      <strong>Adapt to regulatory changes: </strong>
                      Stay informed and leverage the upcoming reforms around
                      ease of doing business.
                    </li>
                    <li>
                      <strong>
                        Prepare to capitalize on enhanced demand:{" "}
                      </strong>
                      Especially if you are in a consumption-driven business
                      (like FMCG), you might witness an enhancement in demand
                      due to direct tax reforms announced by the government.
                      Maintain optimum stocks and keep your supply chain
                      aligned.
                    </li>
                  </ul>
                  <p className="mb-4">
                    <strong>The Big Question{" "}</strong>
                    <br/>
                    Will MSMEs fully capitalize on these reforms, or will
                    execution challenges hold them back? The answer lies in
                    proactive strategy and adaptability. What is your next move?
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
                    Frequently Asked Questions (FAQs)
                  </h2>
                  <ol className={style.listDecimal}>
                    <li>
                        <strong>What is the new classification of MSME?</strong>
                        <br/>
                      The Union Budget 2025-26 has increased MSME investment
                      limits by 2.5 times and turnover thresholds have been
                      doubled. For example,
                      <ul className={style.listDisc}>
                        <li>
                          The investment limit for micro-enterprises is now ₹2.5
                          crore, and the turnover limit is ₹10 crore.
                        </li>
                        <li>
                          The investment limit for small-enterprises is now ₹25
                          crore, and the turnover limit is ₹100 crore.
                        </li>
                        <li>
                          The investment limit for medium-enterprises is now
                          ₹125 crore, and the turnover limit is ₹500 crore.
                        </li>
                      </ul>
                      
                        This would ensure that the benefits under MSME schemes
                        would now be available for a larger number of companies.
                        This would also support a smoother transition for
                        growing businesses.
                     
                    </li>
                    <br/>
                    <li>
                      <strong>
                        What is the new credit guarantee cover for micro and
                        small enterprises in India?
                      </strong>
                      <br/>
                      The credit guarantee cover for micro and small enterprises
                      under the Credit Guarantee Fund Trust for Micro and Small
                      Enterprises (CGTMSE) has been enhanced from ₹5 crore to
                      ₹10 crore, aiming to unlock an additional ₹1.5 lakh crore
                      in credit over the next five years.
                    </li>
                    <br/>
                    <li>
                      <strong>
                        What initiative was announced for micro-enterprises in
                        terms of credit access?{" "}
                      </strong>
                      <br/>
                      Customized credit cards with a ₹5 lakh limit for
                      micro-enterprises registered on the Udyam portal will be
                      introduced, with plans to issue 10 lakh such cards in the
                      first year. This would enable easy and instant access to
                      working capital for micro-enterprises.
                    </li>
                    <br/>
                    <li>
                      <strong>
                        What new financial support was announced for startups in
                        the Union Budget 2025?
                      </strong>
                      <br/>
                      A new Fund of Funds with a government contribution of
                      ₹10,000 crore was set up to support startups, adding to
                      the existing fund of ₹10,000 crore which has attracted
                      investment commitments of over ₹91,000 crore. This would
                      provide the much needed boost to growth capital for the
                      Start-ups and MSME ecosystem.
                    </li>
                    <br/>
                    <li>
                      <strong>
                        What are the government’s initiatives for women
                        entrepreneurs in MSMEs?
                      </strong>{" "}
                      <br/>
                      A new scheme will provide term loans up to ₹2 crore to 5
                      lakh first-time women, Scheduled Castes, and Scheduled
                      Tribes entrepreneurs over the next five years, including
                      online capacity building for entrepreneurship and
                      managerial skills.
                    </li>
                    <br/>
                    <li>
                      <strong>
                        What support was announced for MSME exporters in the
                        Union Budget 2025?
                      </strong>{" "}
                      <br/>
                      A new term loan scheme has been announced for offering up
                      to ₹20 crore to MSME exporters. This will strengthen their
                      global competitiveness and expand India&#39;s footprint in
                      international trade.
                    </li>
                  </ol>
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
