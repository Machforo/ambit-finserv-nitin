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
import Link from "next/link";
import Image from "next/image";
import TableOfContent from "@/src/components/slideTableOfContents";
import MobileDropdown from "@/src/components/mobileTableOfContents";
import image from "../../../../assets/images/gst-2.jpg";
import gstSlabsImage from "../../../../assets/images/gst-2.0.png";

export default function GSTReformsBlog() {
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
  }, [getQuery]);

  const posts = [
    {
      title: "GST 2.0 Reforms: Everything You Need to Know",
      link: "/blog/gst-2-0-reform-bill-new-rates-2025",
    },
    {
      title: "Union Budget 2025: Key Reforms and Opportunities for MSMEs",
      link: "/blog/union-budget-2025-msme-updates-reforms-benefits",
    },
    {
      title: "GST Registration Process and Benefits in India",
      link: "/blog/gst-registration-process-benefits-india",
    },
    {
      title: "Top 10 Tax-Saving Tips for Entrepreneurs",
      link: "/blog/top-10-tax-saving-tips-for-entrepreneurs",
    },
    {
      title: "UDYAM Registration: A Simple Guide for MSMEs",
      link: "/blog/udyam-registration-simple-guide-msmes-india",
    },
    {
      title: "Top 5 Union Budget 2024 Highlights for MSMEs",
      link: "/blog/top-5-changes-union-budget-2024-impacting-msmes",
    },
    {
      title: "How to Get Your First Business Loan in India",
      link: "/blog/how-to-get-first-business-loan-india-step-by-step-guide",
    },
    {
      title: "8 Essential Types of Business Loans in India",
      link: "/blog/types-of-business-loans-in-india",
    },
    {
      title: "Unsecured Business Loan - All You Need To Know",
      link: "/blog/unsecured-business-loan-everything-you-need-to-know",
    },
    {
      title: "Business Loan Interest Rates: Flat vs Reducing",
      link: "/blog/business-loan-interest-rates-flat-vs-reducing-how-to-choose",
    },
    {
      title: "How to Choose the Right Business Loan",
      link: "/blog/how-to-choose-the-right-business-loan-in-india",
    },
    {
      title: "CIBIL Score: 5 Essential Tips to Boost Your Credit",
      link: "/blog/how-to-improve-cibil-score-quickly-2024-tips",
    },
    {
      title: "Collateral-Free Loans in India: How to Apply",
      link: "/blog/collateral-free-loans-india",
    },
    {
      title: "Used Car Loans: Meaning, Eligibility Criteria",
      link: "/blog/used-car-loans-meaning-eligibility-benefits",
    },
    {
      title: "7 Proven Strategies for MSME Cash Flow Management",
      link: "/blog/tips-for-msme-cash-flow-management",
    },
  ];

  const headings = [
    {
      id: "0",
      title: "GST 2.0 Reforms: Everything You Need to Know",
    },
    { id: "1", title: "Key Takeaways" },
    { id: "2", title: "GST 2.0 Benefits at a Glance" },
    { id: "3", title: "Understanding the Next Generation GST Reform" },
    {
      id: "4",
      title: "Benefits of GST 2.0 Reform",
    },
    {
      id: "5",
      title: "Consumption Boost & Economic Growth",
    },
    {
      id: "6",
      title: "Tax Structure Simplified",
    },
    {
      id: "7",
      title: "Introducing a two-slab structure",
    },
    {
      id: "8",
      title: "Correcting Inverted Duty Structure",
    },
    {
      id: "9",
      title: "Long-Term Potential Impact",
    },
    {
      id: "10",
      title: "Frequently Asked Questions",
    },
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

  const crumbs = [
    { label: "Home", path: "/" },
    { label: "Blog", path: "/blog" },
    {
      label: "New GST Rates in India 2025",
      path: "",
    },
  ];

  return (
    <div className="w-screen">
      <BackToTop />
      <>
        <div
          id="parentDiv"
          className="max-w-screen my-10 mx-2 md:pt-[114px] pt-[110px]"
        >
          <MobileDropdown data={headings} activeId={activeId} />

          <div className="h-full flex flex-col lg:flex-row md:justify-center md:gap-10 items-start w-full">
            <TableOfContent data={headings} activeId={activeId} />

            <div className="md:ml-72 md:w-[596px] ml-2 mr-2 md:mx-0">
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
                  <h1>GST 2.0 Reforms: Everything You Need to Know</h1>
                </section>
                <p className="md:ml-[0px] flex items-center gap-1 ml-10 mb-4 text-base font-medium text-gray-400">
                  <IoIosCalendar fill="gray" className="h-5 w-5" />
                  06 September 2025
                </p>
                <Image
                  src={image}
                  alt="GST 2.0 Reforms 2025 - New Tax Structure and Benefits"
                  className="border rounded-md object-cover w-full h-96"
                  width={800}
                  height={400}
                />
                <SocialMediaIcons />

                <p className="my-4">
                  India&#39;s indirect taxation undergoes a structural change
                  with the introduction of the new GST 2.0 reform, also known as
                  the Next Generation GST Reform. The GST Reform Bill (popularly
                  called GST 2.0), cleared by the GST Council, will roll out
                  from 22nd September, 2025, just ahead of the festive season.
                </p>
                <p className="my-4">
                  The reforms include a more simplified tax structure with only
                  two slabs to increase consumption among the middle class.
                  Businesses will spend less time solving compliance
                  complications and focus more on business growth and expansion.
                </p>
                <p className="my-4">
                  In this article, we will speak about the critical GST reforms,
                  the problems that the GST 2.0 reforms form, and key rate cuts.
                </p>

                <section
                  id="1"
                  ref={(el) =>
                    (sectionRefs.current[sectionRefs.current.length] = el)
                  }
                  className="z-10"
                >
                  <div className="relative w-full p-4 pb-2">
                    <div className="absolute bottom-0 right-0 w-1/3 h-14 border-r-2 border-b-2 border-r-[#F30402] border-b-[#F30402]"></div>
                    <div className="absolute top-0 left-0 w-1/3 h-14 bg-transparent border-l-2 border-l-[#F30402] border-t-2 border-t-[#F30402]"></div>
                    <h2 className="text-2xl font-semibold mb-3">Key Takeaways</h2>
                    <ul className={style.listDisc}>
                      <li>
                        <strong>Simplified Tax Structure: </strong>
                        GST 2.0 introduces a simplified two-slab structure (5% and 18%) replacing the previous four-slab system, making taxation easier to understand and comply with.
                      </li>
                      <li>
                        <strong>Economic Growth Boost: </strong>
                        The new structure aims to increase consumption among the middle class by reducing tax burden on essential goods and services, stimulating economic growth.
                      </li>
                      <li>
                        <strong>Business-Friendly Reforms: </strong>
                        Reduced compliance complexity allows businesses to focus more on growth and expansion rather than tax management, improving ease of doing business.
                      </li>
                      <li>
                        <strong>Sin Goods Taxation: </strong>
                        A new 40% tax slab is introduced for sin goods and luxury items to offset revenue losses while discouraging consumption of harmful products.
                      </li>
                      <li>
                        <strong>Global Competitiveness: </strong>
                        The simplified structure brings India closer to international best practices, making Indian goods more price-competitive in global markets.
                      </li>
                    </ul>
                  </div>
                </section>
                <br />

                <section
                  id="2"
                  ref={(el) =>
                    (sectionRefs.current[sectionRefs.current.length] = el)
                  }
                  className="z-10"
                >
                  <div className="relative w-full p-4 pb-2">
                    <div className="absolute bottom-0 right-0 w-1/3 h-14 border-r-2 border-b-2 border-r-[#F30402] border-b-[#F30402]"></div>
                    <div className="absolute top-0 left-0 w-1/3 h-14 bg-transparent border-l-2 border-l-[#F30402] border-t-2 border-t-[#F30402]"></div>
                    <h2 className="text-2xl font-semibold mb-3">
                      GST 2.0 Benefits at a Glance
                    </h2>
                    <p className="mb-4">
                      The upcoming GST 2.0 reforms bring a simpler and fairer
                      tax system for both consumers and businesses. Essentials
                      get cheaper, compliance is easier, and luxury/sin goods
                      are kept under higher tax to balance the economy.
                    </p>
                    <p className="mb-4">
                      To better understand how these changes impact you,
                      let&#39;s have a look at the GST 2.0 rate slabs and their
                      benefits.
                    </p>
                    
                    <div className="mb-6">
                      <Image
                        src={gstSlabsImage}
                        alt="GST 2.0 Rate Slabs - 0%, 5%, 18%, and 40% tax structure"
                        className="w-full h-auto rounded-lg shadow-lg border border-gray-200"
                        width={800}
                        height={400}
                      />
                    </div>
 
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                      <div className="bg-green-50 border-l-4 border-green-400 p-4">
                        <h3 className="text-lg font-semibold text-green-800 mb-2">
                          0% GST Slab
                        </h3>
                        <p className="text-gray-700 text-sm">
                          Items like life & health insurance, UHT milk, Indian
                          breads, and other daily essentials are kept completely
                          tax-free. This helps families save more on routine
                          expenses and ensures wider access to health
                          protection.
                        </p>
                      </div>

                      <div className="bg-blue-50 border-l-4 border-blue-400 p-4">
                        <h3 className="text-lg font-semibold text-blue-800 mb-2">
                          5% GST Slab
                        </h3>
                        <p className="text-gray-700 text-sm">
                          Products such as shampoos, soaps, toothpaste, footwear
                          up to ₹2,500, butter, ghee, cereals, and biscuits now
                          fall under 5%. This makes common household and
                          personal care items cheaper, directly benefiting
                          middle-class households.
                        </p>
                      </div>

                      <div className="bg-orange-50 border-l-4 border-orange-400 p-4">
                        <h3 className="text-lg font-semibold text-orange-800 mb-2">
                          18% GST Slab
                        </h3>
                        <p className="text-gray-700 text-sm">
                          The standard 18% rate covers small cars, two-wheelers
                          under 350cc, TVs, cement, premium apparel above
                          ₹2,500, electronics, and services like restaurants and
                          telecom. By reducing cement and automobile GST (from
                          28% to 18%), the government boosts affordability in
                          the construction and mobility sectors.
                        </p>
                      </div>

                      <div className="bg-red-50 border-l-4 border-red-400 p-4">
                        <h3 className="text-lg font-semibold text-red-800 mb-2">
                          40% GST Slab
                        </h3>
                        <p className="text-gray-700 text-sm">
                          High-end goods like SUVs, luxury bikes above 350cc,
                          yachts, and tobacco products are taxed at 40%. This
                          discourages excessive consumption of harmful products
                          while ensuring higher revenue contribution from luxury
                          segments.
                        </p>
                      </div>
                    </div>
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
                    Understanding the Next Generation GST Reform
                  </h2>
                  <p className="mb-4">
                    The GST 2.0 reform is all about ease of living for citizens
                    and ease of doing business for all. The 56th meeting of the
                    GST Council held on 3rd September, 2025, paved the way for a
                    broad two slab GST structure.
                  </p>
                  <p className="mb-4">
                    The GST tax structure launched 8 years back had four slabs:
                    5%, 12%, 18% and 28%. It is now revised to 2 slabs: 5% and
                    18%. A merit rate of 5% and a standard rate of 18%. A
                    demerit rate of 40% applies to super luxury, sin and demerit
                    goods including tobacco and cigarettes.
                  </p>

                  <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-6">
                    <p className="text-gray-800 font-medium mb-2">
                      Did you know?
                    </p>
                    <p className="text-gray-700">
                      Sin goods are products that are considered harmful to
                      society or individual health. In the case of GST 2.0,
                      these products are pan masala, tobacco, cigarettes, coal,
                      etc.
                    </p>
                  </div>

                  <p className="mb-4">
                    The new structure will take effect from 22nd September,
                    2025. It will make taxation easier, leave more money in the
                    hands of the commoner, and help businesses streamline their
                    tax processes. Here are the highlights of the GST 2.0
                    reforms.
                  </p>
                </section>

                <section
                  id="4"
                  ref={(el) =>
                    (sectionRefs.current[sectionRefs.current.length] = el)
                  }
                >
                  <h2 className="text-xl font-semibold mb-3">
                    Benefits of GST 2.0 Reform
                  </h2>
                  <p className="mb-4">
                    GST Rationalization is a step taken by the Government to
                    reduce the tax burden on the common man. The aim is to keep
                    more money in the hands of the middle class and increase
                    consumption that was declining over the last few quarters.
                  </p>
                  <p className="mb-4">
                    Now, let&#39;s understand in detail the need for GST 2.0
                    Reform.
                  </p>
                </section>

                <section
                  id="5"
                  ref={(el) =>
                    (sectionRefs.current[sectionRefs.current.length] = el)
                  }
                >
                  <h2 className="text-xl font-semibold mb-3">
                    Consumption Boost & Economic Growth
                  </h2>
                  <p className="mb-4">
                    One of the major concerns for the Government was decreasing
                    consumption among the Indians. To boost this, the government
                    introduced changes in the GST slab structure. The reduction
                    in slab structure across various categories including,
                    insurance, education, medical, and automobile, the
                    government wants the middle class of the nation to have more
                    disposable income.
                  </p>
                  <p className="mb-4">
                    Let&#39;s understand how this will happen:
                  </p>

                  <div>
                    <h3 className="text-lg font-semibold mb-2">
                      Increased affordability
                    </h3>
                    <p className="mb-4">
                      With the new GST structure, the government has tried to
                      give back to the larger, tax-paying class of the society.
                      The two-slab structure will give a chance for the
                      &quot;aam aadmi&quot; to save more while increasing
                      consumption.
                    </p>
                    <p className="mb-4">
                      From small cars to packaged foods and personal care,
                      everything is going to get a price cut, literally,
                      everything.
                    </p>
                    <p className="mb-4">
                      To offset any expected revenue losses, an extra slab
                      introduced a 40% tax on sin goods or demerit goods such as
                      cigarettes, tobacco etc.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold mb-2">
                      Revived demand
                    </h3>
                    <p className="mb-4">
                      Sectors, especially FMCG and automobiles, which saw a fall
                      in demand over the last few quarters will now see a
                      revived demand. If you are planning to buy a new car or a
                      bike, do check out the tax revisions, before buying one.
                      The new GST slabs have been reduced to 18% for motor
                      cycles, Cars and other motor vehicles for goods.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold mb-2">
                      Multiplier effect
                    </h3>
                    <p className="mb-4">
                      With affordability, the market creates a demand due to
                      increased consumption. This will lead to increased
                      production and further strengthening GDP, and increasing
                      employment.
                    </p>
                  </div>
                </section>

                <section
                  id="6"
                  ref={(el) =>
                    (sectionRefs.current[sectionRefs.current.length] = el)
                  }
                >
                  <h2 className="text-xl font-semibold mb-3">
                    Tax Structure Simplified
                  </h2>
                  <p className="mb-4">
                    GST tax structure is now simplified. The original structure
                    had multiple slabs, namely, 5%, 12%, 18%, 28%, with a
                    complex cess structure.
                  </p>
                  <p className="mb-4">
                    With the new structure, the GST regime is more
                    straightforward, easier to understand, and reduced
                    complexity for businesses. To understand it better, go
                    through the following pointers:
                  </p>
                </section>

                <section
                  id="7"
                  ref={(el) =>
                    (sectionRefs.current[sectionRefs.current.length] = el)
                  }
                >
                  <h2 className="text-xl font-semibold mb-3">
                    Introducing a two-slab structure
                  </h2>
                  <p className="mb-4">
                    The next Generation GST reforms come with only 2 tax slabs,
                    the 5% and 18%. There will be an additional 40% slab which
                    is introduced on sin products or demerit products. Sin goods
                    or demerit products are the ones that cause health damage,
                    like tobacco.
                  </p>
                  <p className="mb-4">
                    It will help consumers understand the tax on goods and
                    services, leading to better transparency. It will also
                    eliminate the invoicing complications, resolve
                    classification disputes, and make compliance easier. It will
                    lower costs for the businesses, which can then be passed on
                    to the consumers.
                  </p>
                </section>

                <section
                  id="8"
                  ref={(el) =>
                    (sectionRefs.current[sectionRefs.current.length] = el)
                  }
                >
                  <h2 className="text-xl font-semibold mb-3">
                    Correcting Inverted Duty Structure
                  </h2>
                  <p className="mb-4">
                    Before we dive into how the inverted duty structure is
                    corrected, let&#39;s understand what is inverted duty
                    structure.
                  </p>
                  <p className="mb-4">
                    Inverted duty structure is a tax structure where the
                    finished products attract lesser tax as compared to the
                    input materials/raw materials. The ink used for printing the
                    books attracts less tax than the books themselves. This is
                    also true for the clothing industry, where the clothing
                    manufacturer pays more tax on fabric but less on the
                    finished product.
                  </p>
                  <p className="mb-4">
                    Due to higher input taxes, manufacturers faced working
                    capital stress. Also, the wait to claim these back was a
                    challenge. This challenge will now be solved as the GST
                    council has allowed provisional refunds on these requests.
                  </p>
                </section>

                <section
                  id="9"
                  ref={(el) =>
                    (sectionRefs.current[sectionRefs.current.length] = el)
                  }
                >
                  <h2 className="text-xl font-semibold mb-3">
                    Long-Term Potential Impact
                  </h2>
                  <p className="mb-4">
                    There are some long-term potential impacts of the new GST
                    slabs that are being introduced and are about to go-live on
                    22nd September, 2025. Let&#39;s understand them in detail:
                  </p>

                  <div>
                    <h3 className="text-lg font-semibold mb-2">
                      India&#39;s Economic Landscape
                    </h3>
                    <p className="mb-4">
                      The simplified tax structure is not just about reducing
                      goods prices; it encompasses much more than that. This
                      structural reform will encourage more businesses to
                      formalize, as compliance is easier to predict.
                    </p>
                    <p className="mb-4">
                      Input costs will be reduced and tax-related distortions
                      will be eliminated, boosting manufacturing
                      competitiveness. The reduced tax burden on essential items
                      will leave more disposable income in the hands of the
                      middle class and low-income households, reducing income
                      inequality.
                    </p>
                    <p className="mb-4">
                      Small and medium enterprises can now focus on core
                      business activities rather than tax management due to
                      lower compliance costs and improved cash flows.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold mb-2">
                      Competing on a global scale
                    </h3>
                    <p className="mb-4">
                      India, with the new GST structure, comes closer to
                      international best practices in terms of indirect
                      taxation. Countries like Australia have a single 10% GST
                      rate, while Canada operates at 5% federal GST with
                      provincial additions.
                    </p>
                    <p className="mb-4">
                      The two-slab system, introduced with next-generation GST
                      reforms aims to increase consumption and leave more money
                      in the hands of the middle class and the neo-middle class.
                      It will also reduce the cost of doing business, making
                      Indian goods more price-competitive in international
                      markets.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold mb-2">
                      Wrapping Things Up
                    </h3>
                    <p className="mb-4">
                      Next-Generation GST Reforms, or GST 2.0, is a structural
                      reform in the GST tax structure since its launch in 2017.
                      The new GST structure resolves the major criticism faced
                      by it, the complexity.
                    </p>
                    <p className="mb-4">
                      Consumers are likely to benefit from the move, as
                      evidenced by the tax structure and changes shared by the
                      PIB. The 0% GST on individual health and life insurance
                      will surely help penetration grow in every sector of the
                      society.
                    </p>
                    <p className="mb-4">
                      Micro, Small, and Medium Enterprises (MSMEs) will be able
                      to focus on core business activities with fewer tax
                      complications to worry about and fewer compliance issues.
                      Over and over, the GST 2.0 reform was a much needed relief
                      for both consumers and MSME owners.
                    </p>
                  </div>
                </section>

                <section
                  id="10"
                  ref={(el) =>
                    (sectionRefs.current[sectionRefs.current.length] = el)
                  }
                >
                  <h2 className="text-xl font-semibold mb-3">
                    Frequently Asked Questions
                  </h2>

                  <div className="space-y-4">
                    <div>
                      <h3 className="text-lg font-semibold mb-2">
                        What is the new GST rate list in 2025?
                      </h3>
                      <p className="mb-4">
                        The new GST rate structure has mainly three slabs: 0%
                        (exempt), 5% (merit goods), 18% (standard goods) and a
                        special 40% slab for sin and luxury goods like tobacco
                        and high-end cars. The previous 12% and 28% slabs are
                        removed to simplify taxation.
                      </p>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold mb-2">
                        Which goods had 12% GST before, and what about 2025?
                      </h3>
                      <p className="mb-4">
                        Previously, processed foods, fruit juices, butter, ghee,
                        and some other items were taxed at 12%. From 2025, the
                        12% slab is abolished—these items mostly move to either
                        5% or 18% GST slabs depending on the category.
                      </p>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold mb-2">
                        Which items come under the 18% GST slab in 2025?
                      </h3>
                      <p className="mb-4">
                        The 18% slab includes most standard goods and services
                        such as:
                        <br />• Motor vehicles (cars below 1200cc petrol, 1500cc
                        diesel), two-wheelers under 350cc
                        <br />• Electronics like TVs, refrigerators, washing
                        machines
                        <br />• Restaurant and financial services
                        <br />• Consumer durables and daily use appliances.
                      </p>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold mb-2">
                        Which items have 18% GST as per the 2025 reforms?
                      </h3>
                      <p className="mb-4">
                        Items such as standard motor vehicles (smaller cars,
                        bikes), electronics (TVs, appliances), restaurant
                        services, telecom, and many consumer goods fall under
                        the 18% slab.
                      </p>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold mb-2">
                        On which products is the GST rate reduced in 2025?
                      </h3>
                      <p className="mb-4">
                        GST rates are reduced on several items including:
                        <br />• Small cars
                        <br />• Motorcycles under 350cc
                        <br />• Packaged foods, shampoos, soaps, medicines,
                        footwear (below value threshold)
                        <br />• Air conditioners, televisions, washing machines
                      </p>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold mb-2">
                        What is the new GST rule for cars in 2025?
                      </h3>
                      <p className="mb-4">
                        Cars below defined thresholds (petrol ≤1200cc, diesel
                        ≤1500cc, length ≤4000mm) are now taxed at 18% GST, down
                        from 28% plus cess. Larger and luxury cars have a flat
                        40% GST, replacing the previous 28% + cess structure,
                        resulting in overall lower tax burden.
                      </p>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold mb-2">
                        Are cars expected to get cheaper in 2025 due to GST
                        reforms?
                      </h3>
                      <p className="mb-4">
                        Yes, many small and mid-sized cars will be cheaper as
                        the combined GST and cess tax rates are reduced under
                        the new slab system. The removal of compensation cess
                        also lowers prices despite the new 40% slab on big
                        luxury cars.
                      </p>
                    </div>
                  </div>
                </section>
              </div>
            </div>

            <div className="flex flex-col gap-6 mt-[162px] w-[300px] right-0">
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

              <table className="hidden md:inline-block table-auto border">
                <thead className="bg-[#853047] text-white">
                  <tr className="w-[360px]">
                    <th className="text-left text-lg p-2 border-b">
                      GST & Tax Related
                    </th>
                  </tr>
                </thead>
                <tbody className="w-[360px]">
                  {posts.slice(0, 6).map((post, index) => (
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
                      Business Loans
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {posts.slice(6, 12).map((post, index) => (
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
