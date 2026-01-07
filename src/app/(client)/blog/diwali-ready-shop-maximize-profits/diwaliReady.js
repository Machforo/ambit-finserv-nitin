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
import image from "../../../../assets/images/diwali.png";

export default function DiwaliReadyBlogPage() {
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
      label: "5 Steps to Get Your Shop Diwali Ready",
      path: "",
    },
  ];

  const topics = [
    "Festive Season Planning",
    "Retail Business",
    "Business Loans",
    "Inventory Management",
  ];

  const headings = [
    {
      id: "0",
      title: "5 Steps to Get Your Shop Diwali Ready",
    },
    { id: "1", title: "Step 1: Stocking Up for Peak Demand" },
    { id: "2", title: "Step 2: The Shelf Strategy" },
    { id: "3", title: "Step 3: Renovation & Decoration" },
    { id: "4", title: "Step 4: Streamline Operations & Customer Service" },
    { id: "5", title: "Step 5: Secure Financial Backing" },
    { id: "6", title: "Conclusion" },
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
                 <h1> 5 Steps to Get Your Shop Diwali Ready &
                  Maximise Your Profits</h1>
                </section>
                <p className="md:ml-[0px] flex items-center gap-1 ml-10 mb-4 text-base font-medium text-gray-400">
                  <IoIosCalendar fill="gray" className="h-5 w-5" /> October 15, 2025
                </p>
                <img
                  src={image.src}
                  className="border rounded-md object-cover w-full h-96"
                  alt="Diwali Shop Preparation Guide"
                />
                <SocialMediaIcons />
                
                <p className="mb-4">
                  Diwali in India is not just the festival of lights; it is also the festival of shopping. Families across the country spend generously on clothes, sweets, electronics, jewellery, home décor, and gifts. As per a report by financial express, the festive sales in India contribute anywhere between 30% to 40% of annual revenue for many retailers. For small and medium shop owners, this period can be a game-changer. The opportunity to multiply profits is huge, but so is the competition.
                </p>

                <p className="mb-4">
                  Getting ready for Diwali means keeping more products on your shelves. It is also about knowing what your customers want, keeping your store attractive, running operations smoothly, and managing money carefully. Access to extra funds during the festival can help you buy the right products, improve your store, or run simple promotions without stress.
                </p>

                <p className="mb-4">
                  In this blog, we&apos;ll explore five essential steps that every shop owner should take to get &quot;Diwali ready.&quot; From stocking up wisely to decorating your store for walk-ins, and from shelf strategies to financial preparedness, this guide covers everything you need to know.
                </p>

                <div className="relative w-full p-4 pb-2  ">
                  <div className="absolute bottom-0 right-0 w-1/3 h-14 border-r-2 border-b-2 border-r-[#F30402] border-b-[#F30402]"></div>
                  <div className="absolute top-0 left-0 w-1/3 h-14 bg-transparent border-l-2 border-l-[#F30402] border-t-2 border-t-[#F30402]"></div>
                  <h2 className="text-2xl font-semibold mb-3">Key Takeaways</h2>
                  <ul className={style.listDisc}>
                    <li>
                      <strong>Stocking Smart:</strong> Use past data, supplier input, and tech tools to avoid overstocking or understocking.
                    </li>
                    <li>
                      <strong>Effective Shelf Strategy:</strong> Design your store to encourage festive gifting.
                    </li>
                    <li>
                      <strong>Festive Ambience:</strong> Decorate your shop to create a Diwali experience for walk-in customers.
                    </li>
                    <li>
                      <strong>Operational Efficiency:</strong> Streamline billing, staffing, and digital presence for smooth service.
                    </li>
                    <li>
                      <strong>Financial Readiness:</strong> Secure a festival season business loan to fund inventory, decoration, and promotions.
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
                      Step 1: Stocking Up for Peak Demand
                    </h2>
                    <p className="mb-4">
                      Stocking inventory for Diwali is both an art and a science. If you run out of popular items, you lose customers to competitors. If you overstock, your capital gets locked in unsold goods.
                    </p>
                    
                    <h3 className="text-xl font-semibold mb-3">
                      How to Plan Stock Efficiently
                    </h3>
                    
                    <h4 className="text-lg font-semibold mb-2">
                      Analyse Historical Data
                    </h4>
                    <p className="mb-4">
                      If you&apos;ve been in business for a few years, your past sales data is your best guide. Look at last Diwali: which categories spiked, which products sold the fastest, and what offers worked best? Note patterns such as customer preference for gift hampers, budget ranges, or specific festive essentials.
                    </p>

                    <h4 className="text-lg font-semibold mb-2">
                      Watch Current Market Trends
                    </h4>
                    <p className="mb-4">
                      Consumer preferences change. In recent years, eco-friendly diyas, locally made sweets, and sustainable décor items have become popular. Similarly, many customers now buy online before walking into stores. Adding a special &quot;Diwali Collection&quot; or gift-ready bundles can give your shop an edge.
                    </p>

                    <h4 className="text-lg font-semibold mb-2">
                      Collaborate with Suppliers
                    </h4>
                    <p className="mb-4">
                      Suppliers often know what is trending in the market. Share your forecast with them early. Negotiating bulk discounts or flexible payment terms can also free up your cash flow. Some suppliers even provide extra credit lines during the festive season.
                    </p>

                    <p className="mb-4">
                      For many shop owners, stocking up requires a large upfront investment. Purchasing a wider variety of products in bigger quantities is expensive, and not all shops have cash reserves. This is where a{" "}
                      <a
                        className="text-[#853047] underline font-bold"
                        href="https://finvest.ambit.co/unsecured-business-loan"
                      >
                        festival season business loan
                      </a>{" "}
                      proves useful. It provides working capital for stock, ensuring you are fully prepared without straining your daily operations.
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
                  <h2 className="text-2xl font-semibold mb-3">
                    Step 2: The Shelf Strategy
                  </h2>
                  <p className="mb-4">
                    Festive shopping is emotion-driven. Customers often prefer gift-ready options and make unplanned purchases. For example, they might have come to buy an item for Diwali sweet preparation, but also end up buying home decor if arranged properly. How you arrange your products can influence what, and how much, they buy.
                  </p>

                  <h3 className="text-xl font-semibold mb-3">
                    Practical Shelf Strategies
                  </h3>
                  <ul className={style.listDisc}>
                    <li>
                      <strong>Festive Zones:</strong> Create separate sections for gifting items, sweets, and home décor. This makes navigation easy and creates a festive &quot;market feel.&quot;
                    </li>
                    <li>
                      <strong>Cross-Merchandising:</strong> Place related products together—for example, diyas next to rangolis, gift boxes near sweets, or premium covers near smartphones.
                    </li>
                    <li>
                      <strong>Highlight Offers:</strong> Use signage, posters, or even digital screens to promote &quot;Diwali Specials,&quot; &quot;Buy More, Save More,&quot; or limited-time discounts.
                    </li>
                    <li>
                      <strong>Eye-Level Placement:</strong> Position your fast-moving products at eye level for quick attention. Premium or aspirational items can be displayed with extra lighting.
                    </li>
                    <li>
                      <strong>Bundle Deals:</strong> Pack items like dry fruits, chocolates, or puja essentials into hampers. A ₹999 or ₹1999 &quot;Festive Hamper&quot; often sells faster than individual products.
                    </li>
                    <li>
                      <strong>Keep small treats near billing:</strong> If you have a dedicated billing counter, keeping small treats like chocolate boxes can help add to the customer&apos;s shopping cart.
                    </li>
                  </ul>

                  <h3 className="text-xl font-semibold mb-3 mt-4">
                    Why It Matters
                  </h3>
                  <p className="mb-4">
                    An effective shelf strategy not only increases sales but also improves customer experience. When shoppers feel products are arranged thoughtfully, they spend more time browsing and are more likely to buy.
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
                    Step 3: Renovation & Decoration
                  </h2>
                  <p className="mb-4">
                    During Diwali, a customer&apos;s first impression of your shop can decide whether they walk in or walk past. People are not just looking for products; they want to feel the festive energy.
                  </p>

                  <h3 className="text-xl font-semibold mb-3">
                    Create a Festive Vibe
                  </h3>
                  <ul className={style.listDisc}>
                    <li>
                      <strong>Exterior Appeal:</strong> Decorate your storefront with fairy lights, colourful lanterns, or a creative window display. Even a small rangoli at the entrance can grab attention. This will invite people to your shop as it will match their beliefs and excitement.
                    </li>
                    <li>
                      <strong>Interior Ambience:</strong> Once they enter the shop, the interior will matter. Using warm lights, floral decorations, and background music can help elevate, consumer&apos;s mood. Add light fragrances to the mix to help them feel fresh and welcomed.
                    </li>
                    <li>
                      <strong>Cleanliness:</strong> Customers notice hygiene. Make sure your floors, shelves, and counters sparkle. Repair broken fixtures or faded paint before the season starts.
                    </li>
                    <li>
                      <strong>Staff Training:</strong> Train your team not only on products but also on greeting and assisting customers. A friendly, festive tone makes shoppers feel welcomed.
                    </li>
                  </ul>

                  <p className="mb-4 mt-4">
                    Renovation and decoration may seem costly, but they directly increase footfall. If your budget feels tight, a business loan during the festive season can fund upgrades without affecting working capital.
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
                    Step 4: Streamline Operations & Customer Service
                  </h2>
                  <p className="mb-4">
                    Festive rush can put your operations under pressure. Long queues, slow billing, or unavailable payment options can frustrate buyers.
                  </p>

                  <h3 className="text-xl font-semibold mb-3">
                    How to Handle Festive Crowds
                  </h3>
                  <ul className={style.listDisc}>
                    <li>
                      <strong>Billing & Payments:</strong> Set up multiple billing counters and use a fast POS system. Offer digital wallets, UPI, cards, and cash for flexibility.
                    </li>
                    <li>
                      <strong>Staffing:</strong> Hire seasonal staff to manage peak hours. Train them on POS systems, customer handling, and product knowledge.
                    </li>
                    <li>
                      <strong>Online Integration:</strong> Even if you are primarily offline, update your social media with festive deals. Many shoppers research online before visiting stores.
                    </li>
                    <li>
                      <strong>Deliver at Home:</strong> Offer customers the option of home deliveries, as many people prefer it during the festive season, since it is convenient.
                    </li>
                  </ul>

                  <p className="mb-4 mt-4">
                    A shop that manages the rush smoothly builds trust. Customers are more likely to return when their festive shopping feels stress-free.
                  </p>
                </section>
                <br />

                <section
                  id="5"
                  ref={(el) =>
                    (sectionRefs.current[sectionRefs.current.length] = el)
                  }
                >
                  <h2 className="text-2xl font-semibold mb-3">
                    Step 5: Secure Financial Backing
                  </h2>
                  <p className="mb-4">
                    The truth is that all the above steps, stocking, decoration, promotions, and staffing, need capital. Limited cash flow can hold back growth.
                  </p>

                  <p className="mb-4">
                    This is where a festive season business loan plays a central role. These loans are designed specifically to support businesses during peak demand.
                  </p>

                  <h3 className="text-xl font-semibold mb-3">
                    How to Use Festival Season Business Loans
                  </h3>
                  <ul className={style.listDisc}>
                    <li>
                      <strong>Bulk Purchases:</strong> Buy inventory in larger quantities at wholesale rates.
                    </li>
                    <li>
                      <strong>Renovation:</strong> Upgrade your store interiors or lighting without draining your savings.
                    </li>
                    <li>
                      <strong>Festive Promotions:</strong> Use offline channels like local newspapers, banners, flyers, or WhatsApp groups and broadcasts to attract your audience.
                    </li>
                    <li>
                      <strong>Temporary Staff Hiring:</strong> Ensure you have enough manpower to serve every customer well.
                    </li>
                  </ul>

                  <p className="mb-4 mt-4">
                    With quick approvals, flexible repayment, and short tenures, these loans bridge the gap between expenses and revenues, giving your business the push it needs.
                  </p>
                </section>
                <br />

                <section
                  id="6"
                  ref={(el) =>
                    (sectionRefs.current[sectionRefs.current.length] = el)
                  }
                >
                  <h2 className="text-2xl font-semibold mb-3">Conclusion</h2>
                  <p className="mb-4">
                    Diwali is the most profitable period for retailers, but only if you prepare in advance. Getting your shop &quot;Diwali ready&quot; means going beyond products; it&apos;s about the right mix of stock, thoughtful shelf strategies, festive ambience, efficient operations, and financial readiness.
                  </p>

                  <p className="mb-4">
                    By following these five steps, you can position your business to attract more customers, deliver a memorable shopping experience, and maximise your profits. With the support of a{" "}
                    <a
                      className="text-[#853047] underline font-bold"
                      href="https://finvest.ambit.co/apply/unsecured-business-loan"
                    >
                      festive season business loan
                    </a>
                    , you also ensure you have the funds to seize every opportunity this season brings.
                  </p>

                  <p className="mb-4">
                    So, start planning today, and make this Diwali your most successful one yet.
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
                        1. Why is Diwali the best time for retailers to boost profits?
                      </h3>
                      <p className="mb-4">
                        Diwali is India&apos;s biggest shopping season because consumers spend significantly across categories like apparel, electronics, sweets, and décor. With proper planning, retailers can double or even triple their regular sales during this time.
                      </p>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold mb-2">
                        2. How do I prepare my shop for Diwali on a limited budget?
                      </h3>
                      <p className="mb-4">
                        Focus on essential inventory, use low-cost festive decorations (like DIY rangolis and lights). You can also explore small festival season business loans to cover temporary expenses.
                      </p>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold mb-2">
                        3. What kind of stock sells best during Diwali?
                      </h3>
                      <p className="mb-4">
                        Gifting items, festive décor, sweets, dry fruits, apparel, home appliances, and electronic gadgets are typically in high demand. Analyse your customer base to decide the right mix.
                      </p>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold mb-2">
                        4. How can I make my shop stand out during Diwali?
                      </h3>
                      <p className="mb-4">
                        Invest in lighting, festive displays, and unique promotions like gift hampers or combo deals. A welcoming ambience combined with attractive offers creates a lasting impression.
                      </p>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold mb-2">
                        5. Is taking a festival season business loan a good idea?
                      </h3>
                      <p className="mb-4">
                        Yes. A loan helps you cover short-term expenses like stocking up, promotions, or renovations without disturbing your regular cash flow. With the right planning, the additional sales generated during Diwali can easily offset the cost of borrowing.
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

