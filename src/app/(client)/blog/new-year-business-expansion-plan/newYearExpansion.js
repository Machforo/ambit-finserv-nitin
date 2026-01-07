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
import image from "../../../../assets/images/nutanvarsh.png";

export default function NewYearExpansionBlogPage() {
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
      title: "Business loan interest rates flat vs reducing",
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
      title: "Document Required for Unsecured Business loan",
      link: "/unsecured-business-loan",
    },
  ];

  const crumbs = [
    { label: "Home", path: "/" },
    { label: "Blog", path: `/blog?page=${page}` },
    {
      label: "New Year Business Expansion Plan",
      path: "",
    },
  ];

  const topics = [
    "Business Expansion",
    "Business Planning",
    "Business Loans",
    "Small Business Growth",
  ];

  const headings = [
    {
      id: "0",
      title: "Nutan Varsh, Vistrit Vyapar",
    },
    { id: "1", title: "Step 1: Business Expansion Loan" },
    { id: "2", title: "Step 2: Business Plan for Retail Shop" },
    { id: "3", title: "Step 3: Preparing for Growth" },
    { id: "4", title: "Step 4: How to Grow a Small Business" },
    { id: "5", title: "Conclusion" },
    { id: "6", title: "FAQs" },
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
                  <h1>Nutan Varsh, Vistrit Vyapar (New Year, Expanded Business): 3 Steps to Plan Your Business Growth</h1>
                </section>
                <p className="md:ml-[0px] flex items-center gap-1 ml-10 mb-4 text-base font-medium text-gray-400">
                  <IoIosCalendar fill="gray" className="h-5 w-5" /> January 1,
                  2025
                </p>
                <img
                  src={image.src}
                  className="border rounded-md object-cover w-full h-96"
                  alt="New Year Business Expansion Planning"
                />
                <SocialMediaIcons />

                <p className="mb-4">
                  A new year brings a fresh start, a chance to set bigger goals
                  and make your business stronger. Whether it&apos;s opening a
                  new branch, renovating your existing store, or introducing a
                  new product line, careful planning is the key to achieving
                  success.
                </p>

                <p className="mb-4">
                  Business growth doesn&apos;t happen by chance. It requires
                  the right funding, a clear strategy, and a solid plan. A
                  business expansion loan can help turn your ideas into action.
                  With trusted financing partners, whether banks, fintechs, or
                  NBFCs like Ambit Finvest, businesses can turn expansion dreams
                  into reality.
                </p>

                <p className="mb-4">
                  In this blog, we&apos;ll cover three essential steps to grow
                  your business in the coming year. We&apos;ll explain how to
                  secure the right business expansion loan, share effective
                  strategies for growing a small business in India, and guide
                  you on creating a practical business plan for retail shop
                  expansion.
                </p>

                <div className="relative w-full p-4 pb-2  ">
                  <div className="absolute bottom-0 right-0 w-1/3 h-14 border-r-2 border-b-2 border-r-[#F30402] border-b-[#F30402]"></div>
                  <div className="absolute top-0 left-0 w-1/3 h-14 bg-transparent border-l-2 border-l-[#F30402] border-t-2 border-t-[#F30402]"></div>
                  <h2 className="text-2xl font-semibold mb-3">
                    Key Takeaways
                  </h2>
                  <ul className={style.listDisc}>
                    <li>
                      <strong>Plan for Growth Strategically:</strong> A new year
                      is the perfect time to set bigger goals, whether it&apos;s
                      expanding your shop, renovating, or adding new products.
                      Careful planning is essential for success.
                    </li>
                    <li>
                      <strong>Business Expansion Loans Fuel Growth:</strong>{" "}
                      Loans from banks, NBFCs, or fintechs like Ambit Finvest
                      can provide the funding needed for renovations, new
                      inventory, staff hiring, and marketing campaigns.
                    </li>
                    <li>
                      <strong>Small Business Growth Requires Strategy:</strong>{" "}
                      Strengthening your digital presence, focusing on customer
                      service, diversifying products, and investing in staff
                      training can significantly boost growth.
                    </li>
                    <li>
                      <strong>A Detailed Business Plan is Crucial:</strong> A
                      retail shop business plan helps outline objectives, target
                      market, financial projections, operations, and long-term
                      growth strategies, while also assisting lenders in
                      understanding your vision.
                    </li>
                    <li>
                      <strong>Financing Options Make Expansion Real:</strong>{" "}
                      Loans for buying a new shop can cover property purchase,
                      renovation, inventory, and equipment, helping businesses
                      expand without straining their existing resources.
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
                      Step 1: Business Expansion – Fuel Your Growth
                    </h2>
                    <p className="mb-4">
                      Expanding your shop is more than just adding space or
                      products—it&apos;s about increasing your earning
                      potential, reaching more customers, and staying
                      competitive in your area. Expansion can help you:
                    </p>

                    <ul className={style.listDisc}>
                      <li>
                        Serve more customers during peak seasons or festivals
                      </li>
                      <li>
                        Add new product lines or services to meet changing
                        customer needs
                      </li>
                      <li>
                        Improve your store layout or facilities for a better
                        shopping experience
                      </li>
                      <li>Increase overall revenue and profit margins</li>
                    </ul>

                    <h3 className="text-xl font-semibold mb-3 mt-4">
                      When should you consider expanding?
                    </h3>
                    <p className="mb-4">Expansion makes sense when you notice:</p>

                    <ul className={style.listDisc}>
                      <li>
                        <strong>Consistent demand:</strong> Sales are growing
                        steadily or reaching capacity, and customers are asking
                        for more products or services.
                      </li>
                      <li>
                        <strong>Seasonal opportunities:</strong> Festivals like
                        Diwali, New Year, or wedding seasons bring more
                        footfall, making it an ideal time to scale up.
                      </li>
                      <li>
                        <strong>Profit potential:</strong> Your current margins
                        can support additional investment without risking the
                        existing business.
                      </li>
                      <li>
                        <strong>Operational readiness:</strong> Your staff,
                        inventory management, and daily operations are running
                        smoothly, so you can handle additional workload.
                      </li>
                    </ul>

                    <h3 className="text-xl font-semibold mb-3 mt-4">
                      Key criteria to decide on expansion:
                    </h3>
                    <ul className={style.listDisc}>
                      <li>
                        <strong>Past sales patterns:</strong> Identify which
                        products or services are in high demand and when.
                      </li>
                      <li>
                        <strong>Customer insights:</strong> Understand what your
                        customers need and want next.
                      </li>
                      <li>
                        <strong>Fixed costs:</strong> Calculate rent, equipment,
                        utilities, and other recurring expenses to know how much
                        extra investment is needed.
                      </li>
                      <li>
                        <strong>Market demand:</strong> Check competitors, local
                        market trends, and untapped opportunities in your area.
                      </li>
                      <li>
                        <strong>Profit targets:</strong> Estimate how much
                        additional revenue and profit the expansion will
                        generate.
                      </li>
                    </ul>

                    <p className="mb-4 mt-4">
                      Once these factors are clear, you can plan the funding. A{" "}
                      <a
                        className="text-[#853047] underline font-bold"
                        href="https://finvest.ambit.co/unsecured-business-loan"
                      >
                        business expansion loan
                      </a>{" "}
                      can help provide the necessary capital without straining
                      your existing cash flow. It can cover renovations, new
                      equipment, hiring staff, or marketing campaigns to attract
                      more customers.
                    </p>

                    <div className="bg-[#853047] text-white p-4 rounded-md mt-4">
                      <p className="font-semibold">
                        Want to know more about business expansion loans?{" "}
                        <a
                          href="https://finvest.ambit.co/unsecured-business-loan"
                          className="underline"
                        >
                          Learn more here
                        </a>
                        .
                      </p>
                    </div>
                  </div>
                </section>
                <br />

                <section
                  id="2"
                  ref={(el) =>
                    (sectionRefs.current[sectionRefs.current.length] = el)
                  }
                >
                  <h2 className="text-2xl font-semibold mb-3">
                    Step 2: Business Plan for Retail Shop – Step by Step
                  </h2>
                  <p className="mb-4">
                    A detailed business plan for retail shop expansion is
                    essential. It guides your decisions, helps secure loans, and
                    ensures smooth execution of growth strategies.
                  </p>

                  <h3 className="text-xl font-semibold mb-3">
                    A good plan should include:
                  </h3>
                  <ul className={style.listDisc}>
                    <li>
                      <strong>Business Objectives:</strong> Define what you aim
                      to achieve this year, new branches, renovations, or new
                      product lines.
                    </li>
                    <li>
                      <strong>Target Market:</strong> Identify your customers
                      and understand their needs.
                    </li>
                    <li>
                      <strong>Marketing Strategy:</strong> Plan how to promote
                      your products through local options like standees, store
                      banners/hoardings, and pamphlets.
                    </li>
                    <li>
                      <strong>Financial Plan:</strong> Estimate costs, revenue,
                      and profit margins.
                    </li>
                    <li>
                      <strong>Operational Plan:</strong> Staff requirements,
                      inventory management, and logistics for new products or
                      branches.
                    </li>
                    <li>
                      <strong>Growth Strategy:</strong> Outline your long-term
                      goals for expansion, including the addition of new shops,
                      services, or products.
                    </li>
                  </ul>

                  <h3 className="text-xl font-semibold mb-3 mt-4">
                    For example, if you plan to open a new store, calculate:
                  </h3>
                  <ul className={style.listDisc}>
                    <li>Cost of new shop (rent or purchase)</li>
                    <li>Renovation expenses</li>
                    <li>Initial inventory and staff salaries</li>
                    <li>Marketing budget for launch</li>
                  </ul>

                  <p className="mb-4 mt-4">
                    A solid business plan also helps lenders, be it banks,
                    fintechs, or NBFCs like Ambit Finvest, understand your
                    vision and extend the right financing support.
                  </p>
                </section>
                <br />

                <section
                  id="3"
                  ref={(el) =>
                    (sectionRefs.current[sectionRefs.current.length] = el)
                  }
                >
                  <h2 className="text-2xl font-semibold mb-3">
                    Step 3: Preparing for Growth: Start with the Basics
                  </h2>
                  <p className="mb-4">
                    Before thinking about expansion, make sure your shop runs
                    smoothly. Keep your shelves organised, ensure your staff
                    know their tasks, and make daily operations easy to manage.
                    A strong setup makes it much easier to grow later.
                  </p>

                  <p className="mb-4">
                    Once things are in order, consider what extra products or
                    services your customers might like:
                  </p>

                  <ul className={style.listDisc}>
                    <li>
                      A kirana shop could add organic foods, a ready-to-eat
                      corner, or ingredients for homemade meals.
                    </li>
                    <li>
                      A hardware store could include electrical parts, small
                      appliances, or other tools that customers often need.
                    </li>
                  </ul>

                  <p className="mb-4 mt-4">
                    Start small. Rearrange your shelves, offer a few samples, or
                    let people know about the new items in your area. Watch what
                    sells and what doesn&apos;t. This way, you can expand
                    carefully without buying too much stock or taking risks.
                  </p>

                  <p className="mb-4">
                    By keeping your shop organized and slowly adding new
                    options, you&apos;ll be ready to grow in a way that brings
                    in more customers and increases sales.
                  </p>
                </section>
                <br />

                <section
                  id="4"
                  ref={(el) =>
                    (sectionRefs.current[sectionRefs.current.length] = el)
                  }
                >
                  <h2 className="text-2xl font-semibold mb-3">
                    Step 4: How to Grow a Small Business in India
                  </h2>
                  <p className="mb-4">
                    Growing a{" "}
                    <a
                      className="text-[#853047] underline font-bold"
                      href="https://finvest.ambit.co/unsecured-business-loan"
                    >
                      small business in India
                    </a>{" "}
                    requires more than just
                    money; it necessitates smart planning and effective
                    strategy. Here are practical steps to help you expand
                    effectively:
                  </p>

                  <h3 className="text-xl font-semibold mb-3">
                    1. Strengthen Your Digital Presence
                  </h3>
                  <p className="mb-4">
                    Most customers research online before buying. Having a
                    website, social media pages, or even a small online store
                    can boost visibility. It&apos;s a simple way to attract more
                    customers to your shop or new branch.
                  </p>

                  <h3 className="text-xl font-semibold mb-3">
                    2. Focus on Customer Service
                  </h3>
                  <p className="mb-4">
                    Satisfied customers return and recommend your business.
                    Quick responses, personalised attention, and excellent
                    service build loyalty, which drives growth.
                  </p>

                  <h3 className="text-xl font-semibold mb-3">
                    3. Diversify Your Products or Services
                  </h3>
                  <p className="mb-4">
                    Adding new products or services opens fresh revenue streams.
                    For example, a clothing shop can offer accessories or
                    footwear, and a bakery can start catering or custom cakes.
                  </p>

                  <h3 className="text-xl font-semibold mb-3">
                    4. Local Marketing
                  </h3>
                  <p className="mb-4">
                    Participate in community events, partner with nearby
                    businesses, or distribute flyers to create awareness. Local
                    marketing helps build trust and recognition.
                  </p>

                  <p className="mb-4">
                    Combining these strategies with a{" "}
                    <a
                      className="text-[#853047] underline font-bold"
                      href="https://finvest.ambit.co/unsecured-business-loan"
                    >
                      business expansion loan
                    </a>{" "}
                    ensures that you can grow your current operations and plan
                    for new branches or upgrades.
                  </p>
                </section>
                <br />

                <section
                  id="5"
                  ref={(el) =>
                    (sectionRefs.current[sectionRefs.current.length] = el)
                  }
                >
                  <h2 className="text-2xl font-semibold mb-3">Conclusion</h2>
                  <p className="mb-4">
                    The New Year is the perfect time to plan for business
                    growth. Using a business expansion loan, implementing
                    strategies to grow a small business in India, and creating a
                    strong business plan for a retail shop can help you achieve
                    your goals.
                  </p>

                  <p className="mb-4">
                    Remember, business growth is about strategy, execution, and
                    consistent effort. With a business expansion loan, clear
                    planning, and actionable steps, the new year can mark the
                    beginning of your most successful chapter yet.
                  </p>

                  <p className="mb-4">
                    At Ambit Finvest, we&apos;re committed to helping businesses
                    like yours take the next leap forward.{" "}
                    <a
                      className="text-[#853047] underline font-bold"
                      href="https://finvest.ambit.co/apply/unsecured-business-loan"
                    >
                      Click here
                    </a>{" "}
                    to know more about our business expansion loan solutions and
                    how we can support your growth journey.
                  </p>
                </section>
                <br />

                <section
                  id="6"
                  ref={(el) =>
                    (sectionRefs.current[sectionRefs.current.length] = el)
                  }
                >
                  <h2 className="text-2xl font-semibold mb-4">
                    Frequently Asked Questions
                  </h2>

                  <div className="space-y-4">
                    <div>
                      <h3 className="text-lg font-semibold mb-2">
                        Q1: Can I get a business expansion loan without owning
                        property?
                      </h3>
                      <p className="mb-4">
                        Yes, many banks in India offer unsecured business loans,
                        which means you don&apos;t need to provide property as
                        collateral. Approval depends on your credit score,
                        business history, and financial documents.
                      </p>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold mb-2">
                        Q2: How can I grow a small business in India with
                        limited funds?
                      </h3>
                      <p className="mb-4">
                        You can focus on cost-effective strategies that align
                        with your business nature. If you are planning to sell
                        in your neighbourhood, you can go for simple tools like
                        pamphlets, standees, etc. If it is going to be an online
                        business like a D2C brand, utilize social media,
                        WhatsApp, connect with local store. Combining these with
                        a business expansion loan can give your business the
                        extra capital it needs to grow.
                      </p>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold mb-2">
                        Q3: What should a business plan for a retail shop
                        include?
                      </h3>
                      <p className="mb-4">
                        A strong business plan for a retail shop should cover
                        your objectives, target audience, marketing strategy,
                        finances, and long-term growth plans. It helps banks
                        understand your vision and secure funding for a business
                        expansion loan.
                      </p>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold mb-2">
                        Q4: Can a loan for buying a new shop cover renovations?
                      </h3>
                      <p className="mb-4">
                        Yes, a loan for buying a new shop can be used not only
                        to purchase the property but also to renovate or upgrade
                        it. This ensures your new branch is ready for operations
                        from day one.
                      </p>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold mb-2">
                        Q5: How long does approval for a business expansion loan
                        take?
                      </h3>
                      <p className="mb-4">
                        Approval typically takes 1–3 weeks, depending on the
                        bank and how quickly your documents, credit score, and
                        business details are verified. Once approved, funds are
                        disbursed to support your expansion plans.
                      </p>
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

