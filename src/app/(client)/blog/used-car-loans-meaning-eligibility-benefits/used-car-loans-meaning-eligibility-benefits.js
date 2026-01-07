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
import image from "../../../../assets/images/carBlog.svg";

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
      label: "Used Car Loans",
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
      title: "Used Car Loans: Meaning, Eligibility Criteria, and Benefits",
    },
    { id: "1", title: "3 Types of Car Loans in India" },
    { id: "3", title: "1. New Car Loan" },
    {
      id: "4",
      title: "2. Used Car Loan",
    },
    { id: "5", title: "3. Car Loan Refinancing" },
    { id: "6", title: "Top 4 Benefits of getting a Second-hand Car Loan" },
    { id: "7", title: "How to get a Used Car Loan in India?" },
    { id: "8", title: "Difference Between New Car Loan and Used Car Loan" },

    {
      id: "9",
      title: "Points to Keep in Mind Before Applying for a Used Car Loan",
    },

    { id: "10", title: "Conclusion" },

    { id: "11", title: "Frequently Asked Questions" },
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
                    Used Car Loans: Meaning, Eligibility Criteria, and Benefits
                  </h1>
                </section>
                <p className="md:ml-[0px] flex items-center gap-1 ml-10 mb-4 text-base font-medium text-gray-400">
                  <IoIosCalendar fill="gray" className="h-5 w-5" /> 09 December
                  2024
                </p>
                <img
                  src={image.src}
                  className="border rounded-md object-cover w-full h-96"
                />
                <SocialMediaIcons />
                <p className="mb-4">
                  Two in five consumers, about 44% of them, prefer buying
                  second-hand cars as per data presented by YouGov. While many
                  reasons have contributed to the popularity of buying used
                  cars, the top advantages include lower prices, base taxes and
                  registration costs. Not to forget, the advantage associated
                  with the car already having undergone steep depreciation.
                </p>
                <p className="mb-4">
                  That&#39;s not it. The lending market is dominated by great
                  financing options for used cars, more about which we&#39;ll
                  speak today particularly focussing on second-hand car loans,
                  types of car loans, the benefits of and steps involved in
                  availing a used car loan, the difference between a used car
                  loan and a new car loan, before ending with a checklist you
                  cannot miss.{" "}
                </p>

                <div className="relative w-full p-4 pb-2  ">
                  <div className="absolute bottom-0 right-0 w-1/3 h-14 border-r-2 border-b-2 border-r-[#F30402] border-b-[#F30402]"></div>
                  <div className="absolute top-0 left-0 w-1/3 h-14 bg-transparent border-l-2 border-l-[#F30402] border-t-2 border-t-[#F30402]"></div>
                  <h2 className="text-2xl font-semibold mb-3">Key Takeaways</h2>
                  <ul className={style.listDisc}>
                    <li>
                      <strong>Affordability: </strong>
                      Used car loans offer a cost-effective way to own a
                      vehicle, requiring only monthly EMIs instead of a full
                      upfront payment.
                    </li>
                    <li>
                      <strong>Flexible Terms: </strong>
                      Borrowers benefit from varied repayment schedules,
                      manageable EMIs, and options to refinance or prepay loans.
                    </li>
                    <li>
                      <strong>Eligibility Criteria: </strong>
                      Requires a CIBIL score of 650+, valid ID and address
                      proofs, and income documentation, making it accessible for
                      salaried individuals and business owners.
                    </li>
                    <li>
                      <strong>Comparative Advantage: </strong>
                      While interest rates for used car loans are slightly
                      higher than for new cars, they are tailored for
                      second-hand vehicles, considering their lower cost and
                      higher depreciation.
                    </li>
                    <li>
                      <strong>Improved Credit Score: </strong>
                      Timely EMI payments enhance credit history, aiding future
                      financial endeavors.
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
                  <h2 className="text-2xl font-semibold mb-3">
                    3 Types of Car Loans in India
                  </h2>
                  <p className="mb-4">
                    There are 3 types of car loans in India. A new car loan, a
                    second-hand car loan, and car refinancing. Banks and NBFCs
                    provide these types of car loans.{" "}
                  </p>
                </section>

                <section
                  id="2"
                  ref={(el) =>
                    (sectionRefs.current[sectionRefs.current.length] = el)
                  }
                  className="z-10"
                >
                  <h3 className="text-lg font-semibold mb-3">New Car Loan</h3>
                  <p className="mb-4">
                    You can buy a new car straight from the showroom with a new
                    car loan. Banks charge lower interest rates on this loan. In
                    this loan, you need to make a downpayment of 0 to 10%.
                    Repayment period on this loan is a maximum of 84 months
                  </p>
                </section>

                <section
                  id="3"
                  ref={(el) =>
                    (sectionRefs.current[sectionRefs.current.length] = el)
                  }
                  className="z-10"
                >
                  <h3 className="text-lg font-semibold mb-3">Used Car Loan</h3>
                  <p className="mb-4">
                    A <strong>used car loan</strong> helps you buy a second-hand
                    car without paying the full price upfront. Instead, you pay
                    monthly EMIs (Equated Monthly Installments).
                  </p>
                  <p className="mb-4">
                    You&#39;ll typically need to make a{" "}
                    <strong>down payment of 10-20% </strong>
                    of the car&#39;s cost. To qualify for this loan, your{" "}
                    <strong>CIBIL score</strong> should be{" "}
                    <strong>650 or higher.</strong>
                  </p>
                  <p className="mb-4">
                    Tip:{" "}
                    <a
                      className="text-[#853047] underline font-bold"
                      href="https://finvest.ambit.co/apply/parivahan/used-car-loan"
                    >
                      Applying for a used car loan
                    </a>{" "}
                    with an NBFC is easier and faster, requiring fewer
                    documents. You can apply online or offline based on your
                    convenience.
                  </p>
                </section>

                <section
                  id="4"
                  ref={(el) =>
                    (sectionRefs.current[sectionRefs.current.length] = el)
                  }
                  className="z-10"
                >
                  <h3 className="text-lg font-semibold mb-3">
                    Car Loan Refinancing
                  </h3>
                  <p className="mb-4">
                    Car Refinancing allows you to take a new car loan to replace
                    the existing one. Car refinancing provides lower interest
                    rates and better loan terms.
                  </p>
                </section>

                <section
                  id="5"
                  ref={(el) =>
                    (sectionRefs.current[sectionRefs.current.length] = el)
                  }
                >
                  <h2 className="text-xl font-semibold mb-3">
                    Top 4 Benefits of getting a Second-hand Car Loan
                  </h2>
                  <p className="mb-4">
                    If you want to get a second-hand car loan, you must know
                    about the pre-owned vehicle financing benefits.
                  </p>
                  <h3 className="text-lg font-semibold mb-3">
                    1. Affordable Financing on Pre-owned cars
                  </h3>
                  <p className="mb-4">
                    If you apply for a used car loan in India, you do not have
                    to pay the vehicle cost in full and instead focus on monthly
                    EMIs, which will take care of your financial planning.
                  </p>
                  <h3 className="text-lg font-semibold mb-3">
                    2. Lower Loan Disbursement
                  </h3>
                  <p className="mb-4">
                    As compared to a new car, the cost of pre-owned cars is
                    lower, which means the sanctioned loan amount will be lower
                    as well. Lower loan amount means lower monthly EMIs that is
                    no-worry of being financially overburdened.
                  </p>
                  <h3 className="text-lg font-semibold mb-3">
                    3. Flexible Provisions on the Second-hand car loan
                  </h3>
                  <p className="mb-4">
                    If you decide to buy a pre-owned car by availing a
                    second-hand car loan, you will enjoy flexibility in the loan
                    terms like longer repayment schedule, provision to make
                    multiple repayments over the course of the loan and of
                    course, down payment variations.
                  </p>
                  <h3 className="text-lg font-semibold mb-3">
                    4. Higher Credit Scores for Future Financing
                  </h3>
                  <p className="mb-4">
                    Once you decide to get a low-interest pre-owned car loan and
                    pay your EMIs on time, it will improve your credit history,
                    making it easier for you to avail of other types of loans in
                    the future.
                  </p>
                  <p className="mb-4">
                    If these advantages interest you in exploring the pre-owned
                    car benefits, proceed straight to this link and have the
                    form filled out to avail of this loan.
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
                    How to get a Used Car Loan in India?
                  </h2>
                  <p>
                    If you want to{" "}
                    <a
                      className="text-[#853047] underline font-bold"
                      href="https://finvest.ambit.co/used-commercial-vehicle-loan"
                    >
                      take a used car loan
                    </a>
                    , first you must research the lenders. Go for NBFCs or
                    digital lenders who offer the best terms.
                  </p>
                  <table className="table-auto w-full mb-4 border-collapse">
                    <thead>
                      <tr className="">
                        <th className="p-2 border">
                          Used Car Loan Eligibility
                        </th>
                        <th className="p-2 border">Salaried</th>
                        <th className="p-2 border">
                          Business Owner/Self-Employed
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="">
                        <td className="p-4 border">21 to 65 years age</td>
                        <td className="p-4 border">✔</td>
                        <td className="p-4 border">✔</td>
                      </tr>
                      <tr className="">
                        <td className="p-4 border">Cibil Score 675+</td>
                        <td className="p-4 border">✔</td>
                        <td className="p-4 border">✔</td>
                      </tr>

                      <tr className="">
                        <td className="p-4 border">
                          ID Proof: Aadhaar/PAN/Passport/Voter ID/Driving
                          License
                        </td>
                        <td className="p-4 border">✔</td>
                        <td className="p-4 border">✔</td>
                      </tr>

                      <tr className="">
                        <td className="p-4 border">Experience</td>
                        <td className="p-4 border">
                          3 yrs of work ex, 1 yr in current firm
                        </td>
                        <td className="p-4 border">2 yrs of business ex</td>
                      </tr>

                      <tr className="">
                        <td className="p-4 border">Income Proof</td>
                        <td className="p-4 border">
                          3 months’ salary slip + 6 months bank ac statements
                        </td>
                        <td className="p-4 border">
                          2 yrs IT returns + 6 months back ac statements
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </section>
                <br />
                <section
                  id="7"
                  ref={(el) =>
                    (sectionRefs.current[sectionRefs.current.length] = el)
                  }
                >
                  <h2 className="text-xl font-semibold mb-3">
                    Difference Between New Car Loan and Used Car Loan
                  </h2>
                  <p className="mb-4">
                    Using the following table, let us understand a quick car
                    loan comparison between new vs used car loan.
                  </p>

                  <table className="table-auto w-full mb-4 border-collapse">
                    <thead>
                      <tr className="">
                        <th className="p-2 border">Feature</th>
                        <th className="p-2 border">New Car Loan</th>
                        <th className="p-2 border">Used Car Loan</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="">
                        <td className="p-4 border">Rate of Interest</td>
                        <td className="p-4 border">Lower than Used Car Loan</td>
                        <td className="p-4 border">Higher than New Car Loan</td>
                      </tr>
                      <tr className="">
                        <td className="p-4 border">Loan-to-Value Ratio</td>
                        <td className="p-4 border">
                          90 to 100% of the Car’s Value
                        </td>
                        <td className="p-4 border">
                          75 to 90% of the Car’s Valuation
                        </td>
                      </tr>

                      <tr className="">
                        <td className="p-4 border">Loan Tenure</td>
                        <td className="p-4 border">
                          Longer than a used car loan; up to 7 years
                        </td>
                        <td className="p-4 border">
                          Shorter than a new car loan; up to 5 years
                        </td>
                      </tr>

                      <tr className="">
                        <td className="p-4 border">Car Valuation</td>
                        <td className="p-4 border">
                          Invoice-based i.e. based on the on road price of the
                          car
                        </td>
                        <td className="p-4 border">
                          Relies on the age and condition of the second-hand car
                        </td>
                      </tr>

                      <tr className="">
                        <td className="p-4 border">Resale Value Impact</td>
                        <td className="p-4 border">
                          Higher resale value due to lower depreciation in the
                          initial years
                        </td>
                        <td className="p-4 border">
                          Lower resale value due to higher depreciation
                        </td>
                      </tr>

                      <tr className="">
                        <td className="p-4 border">Down payment</td>
                        <td className="p-4 border">
                          Requires lower down payments that is 1 to 10%
                        </td>
                        <td className="p-4 border">
                          Needs higher down payments that is 10 to 20%
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </section>
                <br />
                <section
                  id="8"
                  ref={(el) =>
                    (sectionRefs.current[sectionRefs.current.length] = el)
                  }
                >
                  <h2 className="text-xl font-semibold mb-3">
                    Points to Keep in Mind Before Applying for a Used Car Loan
                  </h2>
                  <p>
                    If the above differentiation has motivated you to apply for
                    a used car loan, we would like to share a few used car loan
                    tips that can help you get your loan sanctioned just in
                    time.
                  </p>
                  <h3 className="text-lg font-semibold mt-3 mb-3">
                    1. Business Line of Credit:
                  </h3>
                  <ol className={style.listDisc}>
                    <li>
                      <strong>Choosing a Lender: </strong>
                      You can begin by gathering details about lenders online
                      and comparing their interest rates before finalizing on
                      one. If a lender is charging zero processing fees, this
                      adds up as an advantage.
                    </li>
                    <li>
                      <strong>Interest Rates for Pre-owned Cars: </strong>{" "}
                      Typically, the interest rate on a used car loan will range
                      between 10-15%. You can shortlist lenders using this
                      benchmark and go for the most lucrative offer.
                    </li>
                    <li>
                      <strong>
                        Know the Second-hand car&#39;s condition:{" "}
                      </strong>{" "}
                      You must ensure the car is in good working condition and
                      has been serviced on a timely basis. This can be done by
                      taking help of a trusted car valuer or dealer to get the
                      car&#39;s valuation.
                    </li>
                    <li>
                      <strong>Have documents in place: </strong> Make sure you
                      collect all the necessary personal and car documents
                      before applying for the loan. Also, try to ensure that no
                      dues are pending or disputes involved with the pre-owned
                      car you are interested in buying.
                    </li>
                  </ol>
                </section>
                <br />

                <section
                  id="9"
                  ref={(el) =>
                    (sectionRefs.current[sectionRefs.current.length] = el)
                  }
                >
                  <h2 className="text-xl font-semibold mb-3">Conclusion</h2>
                  <p className="mb-4">
                    If you are looking for attractive options to own a car and
                    not spend too much, you can buy a second-hand car by
                    availing a used car loan India. Your focus should be on
                    careful planning. In the process of planning and execution,
                    you can take the help of EMI calculators to ensure the
                    affordability and suitability of the loan you are looking to
                    avail. Remember, atlas it all comes down to your needs and
                    financial goals.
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
                    Frequently Asked Questions
                  </h2>
                  <ol className={style.listDecimal}>
                    <li>
                      <strong>
                        What is the interest rate on a used car loan?{" "}
                      </strong>
                      Most lenders charge an interest rate of 10 to 15% on used
                      car loans. These rates depend on the car&#39;s age, the
                      borrower&#39;s credit score, and the lender&#39;s terms.
                    </li>
                    <li>
                      <strong>
                        What is the maximum amount on a pre-owned car loan?{" "}
                      </strong>
                      75 to 90% of the car&#39;s valuation amount is usually
                      sanctioned by lenders as the amount on a pre-owned car
                      loan.
                    </li>
                    <li>
                      <strong>
                        How long is the tenure on used car loans?{" "}
                      </strong>
                      The tenure on used car loans is lower than new car loans,
                      ranging between 12 to 60 months.
                    </li>
                    <li>
                      <strong>
                        What documents are needed to avail of a used car loan?{" "}
                      </strong>
                      Identity proof, address proof, and income proof of the
                      borrower, along with the car documents that are the
                      ownership details, RC book, and insurance, are required to
                      avail of a used car loan.
                    </li>
                    <li>
                      <strong>
                        Is foreclosure/prepayment allowed on used car loans?{" "}
                      </strong>
                      Yes, foreclosure/prepayment is allowed on used car loans
                      but can include a penalty of 2 to 5% on the outstanding
                      loan amount.
                    </li>
                    <li>
                      <strong>
                        Is it possible to apply for used car loans online?{" "}
                      </strong>
                      Many NBFCs and digital lenders allow online applications
                      for used car loans for faster and hassle-free loan
                      processing.
                    </li>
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
