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
import image from "../../../../assets/images/smart.png";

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
      label: "8 Smart Strategies to Grow and Scale Your Enterprise in 2024",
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
      title: "8 Smart Strategies to Grow and Scale Your Enterprise in 2024",
    },
    { id: "1", title: "Key Takeaways" },
    { id: "3", title: "Access to Capital for Expansion" },
    { id: "4", title: "Improved Cash Flow Management" },
    { id: "5", title: "Investment in Marketing and Sales" },
    { id: "6", title: "Upgrading Technology and Equipment" },
    { id: "7", title: "Hiring and Training Employees" },
    { id: "8", title: "Seizing New Opportunities" },
    { id: "9", title: "Building Business Credit" },
    { id: "10", title: "Flexibility in Loan Options" },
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
                  <h1>
                    {" "}
                    8 Smart Strategies to Grow and Scale Your Enterprise in 2024
                  </h1>
                </section>
                <p className="md:ml-[0px] flex items-center gap-1 ml-10 mb-4 text-base font-medium text-gray-400">
                  <IoIosCalendar fill="gray" className="h-5 w-5" /> 06 September
                  2024
                </p>
                <img
                  src={image.src}
                  className="border rounded-md object-cover w-full h-96"
                />
                <SocialMediaIcons />
                <p className="my-4">
                  Starting and growing an enterprise is no small feat. It
                  requires dedication, strategic planning, and, importantly,
                  capital. While many entrepreneurs may initially rely on
                  personal savings or support from friends and family, these
                  sources of funding are often insufficient for long-term growth
                  and expansion. This is where a business loan can play a
                  pivotal role. Here&#39;s how securing a business loan can help you
                  grow your enterprise.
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
                        Business loans give you money to help open new stores or
                        buy equipment.
                      </li>
                      <li>
                        You can use loan money to improve your advertising and
                        increase sales.
                      </li>
                      <li>
                        With a business loan, you can buy the latest technology
                        and tools, keeping you ahead of your competitors.
                      </li>
                      <li>
                        Having a loan lets you quickly take advantage of new
                        opportunities and improves your business credit score.
                      </li>
                      <li>
                        With a well-planned business loan you can increase your
                        credit score.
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
                  <h1 className="text-xl font-semibold mb-3">
                    1. Access to Capital for Expansion
                  </h1>
                  <p className="mb-4">
                    One of the most significant benefits of a business loan is
                    access to substantial capital. Whether you need to open a
                    new branch, purchase new equipment, or invest in a larger
                    office space, a business loan provides the financial boost
                    necessary for expansion. For instance, a textile business in
                    Surat could use a loan to open a new showroom and invest in
                    modern weaving machines. This financial support allows them
                    to reach more customers and increase production, ultimately
                    driving significant growth.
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
                    3. Investment in Marketing and Sales
                  </h2>
                  <p className="mb-4">
                    To grow a business, you often need to spend money on
                    marketing and sales. A business loan can help you pay for
                    big advertising campaigns, hire skilled salespeople, and get
                    your brand noticed. This can attract new customers and
                    increase your sales. For example, a small clothing store in
                    Bangalore might use a business loan to create ads on social
                    media and hire a marketing team. This investment can help
                    them reach more people and boost sales. According to a
                    report from the National Small Industries Corporation
                    (NSIC), many small businesses that invested in marketing saw
                    a 20-30% increase in their sales.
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
                    5. Hiring and Training Employees
                  </h2>
                  <p className="mb-4">
                    As your business grows, you&#39;ll need more skilled employees.
                    A business loan can help you pay good salaries and offer
                    benefits to attract the best workers. For instance, a small
                    IT services company in Hyderabad might use a business loan
                    to hire experienced developers and fund their ongoing
                    training. This helps the company build a strong team that
                    can handle more complex projects and support the business&#39;s
                    growth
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
                    6. Seizing New Opportunities
                  </h2>
                  <p className="mb-4">
                    <strong>Unexpected Chances:</strong> Growth opportunities,
                    like buying a competitor or launching a new product, can
                    appear suddenly. Around 42% of small businesses miss out on
                    these chances due to a lack of funds.
                    <br />
                    <strong>Act Quickly:</strong> A business loan provides the
                    capital to act fast on these opportunities. For example, a
                    loan could help a toy company buy a popular brand and boost
                    sales by 30%.
                    <br />
                    <strong>Avoid Missing Out:</strong> Without a loan, you
                    might miss these chances, which can slow your business&#39;s
                    growth. Research shows that 35% of businesses that missed
                    out reported slower growth.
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
                    7. Building Business Credit
                  </h2>
                  <p className="mb-4">
                    This creates a positive cycle of financial health and growth
                    for your enterprise. Businesses with strong credit scores
                    see 15% more approvals for loans and better terms.
                    <br />
                    <strong>Boost Your Credit Score:</strong> Repaying a loan on
                    time improves your business credit score, similar to getting
                    a good grade in school.
                    <br />
                    <strong>Easier Future Loans:</strong> A strong credit score
                    helps you get future loans more easily and often at lower
                    interest rates.
                    <br />
                    <strong>Positive Growth Cycle:</strong> Good credit allows
                    you to access more funds, supporting further business
                    growth. For an instance, a small bakery with a high credit
                    score can get a bigger loan to open new locations.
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
                    8. Flexibility in Loan Options
                  </h2>
                  <p className="mb-4">
                    <strong>Different Types:</strong> Banks and NBFCs offer
                    short-term loans, lines of credit, and long-term loans to
                    meet various needs. You can check out our secured and
                    unsecured business loans options.
                    <br />
                    <strong>Choose What Fits:</strong> Choose a loan that
                    matches your business goals. Opt for unsecured business
                    loans if you do not have collateral for smaller needs, and
                    get secured business loans if you have collateral and need a
                    larger investment. A small electronics shop in Delhi might
                    use a short-term loan to buy new stock and a long-term loan
                    to renovate their store.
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
                    Securing a business loan can provide the necessary funds to
                    grow your enterprise, ensuring long-term success and
                    stability. With the right financial support, your business
                    can seize opportunities, stay competitive, and achieve its
                    full potential.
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
