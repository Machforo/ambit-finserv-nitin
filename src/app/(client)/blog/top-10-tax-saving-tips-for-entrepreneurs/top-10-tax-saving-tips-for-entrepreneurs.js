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
import image from "../../../../assets/images/newtax.jpeg";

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
      label:
        "Top 10 Proven Tax-Saving Strategies Every Entrepreneur Should Use to Cut Costs",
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
      title:
        "10 Proven Tax-Saving Strategies for Entrepreneurs",
    },
    { id: "1", title: "1. Hiring Family Members and Relatives" },
    { id: "2", title: "2. Travelling and Accommodation Expenses" },
    { id: "3", title: "3. Business Utilities" },
    { id: "4", title: "4. Interest on Secured and Unsecured Business Loans" },
    { id: "5", title: "5. Preliminary and Regular Business Expenses" },
    { id: "6", title: "6. Marketing Investments" },
    { id: "7", title: "7. Medical Insurance" },
    { id: "8", title: "8. Correct Deduction of Tax at Source (TDS)" },
    { id: "9", title: "9. Donation to Registered Charities" },
    { id: "10", title: "10. Housing Loan Benefits" },
    { id: "11", title: "Conclusion" },
    { id: "12", title: "Frequently asked questions" },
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
                  <h1>Top 10 Proven Tax-Saving Strategies Every Entrepreneur Should
                  Use to Cut Costs</h1>
                </section>
                <p className="md:ml-[0px] flex items-center gap-1 ml-10 mb-4 text-base font-medium text-gray-400">
                  <IoIosCalendar fill="gray" className="h-5 w-5" /> 22 September
                  2024
                </p>
                <img
                  src={image.src}
                  className="border rounded-md object-cover w-full h-96"
                />
                <SocialMediaIcons />
                <p className="mb-4">
                  Running a business is both rewarding as well as challenging,
                  and one of the most significant challenges that a business
                  owner faces is the high tax outflow. Reducing tax liabilities
                  involves a strategic approach to managing your expenses,
                  deductions, and credits that can make a substantial difference
                  in your financial health. Let&#39;s deep dive to understand
                  how you can minimise the tax burden.
                </p>

                <section
                  id="1"
                  ref={(el) =>
                    (sectionRefs.current[sectionRefs.current.length] = el)
                  }
                  className="z-10"
                >
                  <div className="relative w-full p-4 pb-2  ">
                    <h2 className="text-2xl font-semibold mb-3">
                      1. Hiring Family Members and Relatives
                    </h2>
                    <p>
                      One of the most effective ways to reduce your business tax
                      outflow is by hiring family members. The salaries you pay
                      can be deducted as business expenses, lowering your
                      taxable income. However, this strategy comes with certain
                      conditions.
                      </p>
                      <ol className={style.listDisc}>
                        <li>
                          The family member must be a legitimate employee with
                          assigned duties that justify their salary.
                        </li>
                        <li>
                          Their compensation should be reasonable and in line
                          with industry standards.
                        </li>
                        <li>
                          Hiring spouses, children, or other relatives can also
                          help shift some of the income into a lower tax
                          bracket, reducing the overall tax burden for the
                          family.
                        </li>
                      </ol>
                    {/* </p> */}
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
                    2. Travelling and Accommodation Expenses
                  </h2>
                  <p className="mb-4">
                    Business travel is a legitimate expense that can be deducted
                    from your taxable income. These expenses including airfare,
                    accommodation, car rentals, meals during business trips etc
                    help in reducing your tax outflow.
                  </p>
                  <p className="mb-4">
                    To maximise this benefit, make sure to maintain detailed
                    records of your travels, including receipts and
                    documentation that prove the trip was for business purposes.
                    Avoid using personal travel as a deduction, as this can lead
                    to penalties if audited. Combining business and personal
                    trips can also be tricky, so it&#39;s best to allocate
                    expenses properly and only claim the portion related to the
                    business.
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
                    3. Business Utilities
                  </h2>
                  <p className="mb-4">
                    Certain business utility expenses can also reduce your tax
                    liabilities, such as electricity, water, internet, and phone
                    services, especially if used for business purposes, are all
                    deductible. For business owners who operate from a home
                    office, a portion of your home&#39;s utility costs can also
                    be claimed as a deduction, proportional to the percentage of
                    the space used for business activities. Similarly, vehicle
                    expenses used for business purposes are tax-deductible. If
                    your business requires frequent travel, the fuel,
                    maintenance, and depreciation of your vehicle can be
                    factored into your deductible expenses. However, be mindful
                    of maintaining proper records and ensuring that personal use
                    of utilities and vehicles is excluded from your claims.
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
                    4. Interest on Secured and Unsecured Business Loans
                  </h2>
                  <p className="mb-4">
                    The interest paid on both secured and unsecured business
                    loans is considered a business expense and can be deducted
                    from taxable income. This creates a tax shield that reduces
                    the overall tax outflow for the business. For businesses
                    looking to purchase equipment, scale operations or invest in
                    new opportunities, taking a loan not only provides immediate
                    funding but also results in significant tax savings through
                    the deduction of interest payments.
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
                    5. Preliminary and Regular Business Expenses
                  </h2>
                  <p className="mb-4">
                    Costs such as legal fees, incorporation costs, and equipment
                    purchases, although incurred before the business begins
                    operations, can be written off over a period of time.
                    Preliminary expenses are typically repaid over five years,
                    ensuring that business owners can gradually reduce their tax
                    liabilities. Regular business expenses, such as rent,
                    salaries, supplies, and operational costs, can also be
                    claimed as deductions. These are necessary to keep the
                    business running and therefore qualify as legitimate
                    business expenses in India.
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
                    6. Marketing Investments
                  </h2>
                  <p className="mb-4">
                    Investing in marketing is not only essential for business
                    growth, but it also provides tax advantages. Any expense
                    related to marketing such as advertising, online promotions,
                    social media marketing, and even branding can be deducted
                    from your taxable income. Digital marketing, in particular,
                    has become a significant area for tax savings due to the
                    rising costs of online advertising and content creation.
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
                    7. Medical Insurance
                  </h2>
                  <p className="mb-4">
                    Medical insurance premiums paid for yourself, your family,
                    and your employees can provide significant tax benefits
                    under Section 80D. Businesses can deduct the premiums as an
                    expense, while self-employed individuals can claim
                    deductions on their personal taxes. Additionally, the
                    premium payments are capped at Rs. 25,000 for individuals
                    below 60 years and Rs. 50,000 for senior citizens. These
                    deductions can go a long way in cutting down your overall
                    tax outflow.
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
                    8. Correct Deduction of Tax at Source (TDS)
                  </h2>
                  <p className="mb-4">
                    One most overlooked aspect of tax planning is ensuring that
                    taxes are deducted at the source when making payments to
                    contractors, employees, or vendors. Failure to do so can
                    result in penalties and additional tax burdens. Managing TDS
                    in the right way allows you to stay compliant and avoid
                    unexpected expenses at the end of the financial year. Ensure
                    that you regularly file TDS returns and submit the deducted
                    amounts to the tax authorities within stipulated timelines.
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
                    9. Donation to Registered Charities
                  </h2>
                  <p className="mb-4">
                    As part of CSR initiatives, donating to registered
                    charities, NGOs, health centres, political parties, and
                    relief funds like the PM&#39;s relief fund is a noble way to
                    contribute to society while also benefiting from tax
                    deductions. Under Section 80G, donations made to approved
                    institutions qualify for a deduction from your taxable
                    income, but there are certain limits and conditions that
                    apply. It is essential to retain donation receipts and
                    ensure that the recipient organisation is eligible to offer
                    tax deductions. Businesses can claim up to 50% or 100% of
                    the donated amount, depending on the institution.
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
                    10. Housing Loan Benefits
                  </h2>
                  <p className="mb-4">
                    Entrepreneurs can also take advantage of the tax benefits
                    offered under Section 80C on housing loan interest up to a
                    certain limit. This helps business owners manage their
                    personal finances while reducing their tax outflow.
                    Furthermore, first-time home buyers can claim additional
                    deductions on the interest under Section 80 EEA. This allows
                    you to maximise your tax savings while investing in real
                    estate.
                  </p>
                </section>
                <br />
                <section
                  id="11"
                  ref={(el) =>
                    (sectionRefs.current[sectionRefs.current.length] = el)
                  }
                >
                  <h2 className="text-xl font-semibold mb-3">Conclusion</h2>
                  <p className="mb-4">
                    Strategic tax planning can make a significant difference to
                    your business&#39;s financial health. By taking advantage of
                    the various deductions and credits available, business
                    owners can reduce their tax outflow and reinvest those
                    savings into growth initiatives. It is imperative to consult
                    a tax professional for your specific situation to maximise
                    your tax savings.
                  </p>
                </section>
                <section
                  id="12"
                  ref={(el) =>
                    (sectionRefs.current[sectionRefs.current.length] = el)
                  }
                >
                  <h2 className="text-xl font-semibold mb-3">FAQs</h2>
                  <h3 className="text-xl font-semibold mb-3">
                    1. What are the most common tax deductions for small
                    businesses?
                  </h3>
                  <p className="mb-4">
                    Common deductions include salaries, rent, utility expenses,
                    marketing costs, travel expenses, and depreciation of
                    assets.
                  </p>
                  <h3 className="text-xl font-semibold mb-3">
                    2. How can digital transactions help reduce tax liabilities?
                  </h3>
                  <p className="mb-4">
                    By avoiding large cash transactions and opting for digital
                    payments, businesses can stay compliant with tax laws and
                    avoid penalties.
                  </p>
                  <h3 className="text-xl font-semibold mb-3">
                    3. Can I claim tax benefits on donations made by my
                    business?
                  </h3>
                  <p className="mb-4">
                    Yes, donations to registered charities and relief funds can
                    be deducted from taxable income under Section 80G.
                  </p>
                  <h3 className="text-xl font-semibold mb-3">
                    4. What tax benefits can businesses claim on loans?
                  </h3>
                  <p className="mb-4">
                    The interest paid on secured and unsecured business loans
                    can be deducted from taxable income, reducing overall tax
                    liabilities.
                  </p>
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
