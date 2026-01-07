"use client";
import React, { useEffect, useState } from "react";
import banner from "@/src/assets/images/blog11.png";
import HeroSection from "@/src/components/heroSection";
import BackToTop from "@/src/components/BackToTop";
import useGetQuery from "@/src/hooks/getQuery.hook";
import apiUrls from "@/src/apis/urls";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import NewsLetter from "@/src/components/newsLetter";
import { IoPersonOutline } from "react-icons/io5";
import Image from "next/image";

export default function BlogPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const pathname = usePathname();

  const [blogs, setBlogs] = useState([]);

  // Get current page from URL or default to 1
  const currentPage = Number(searchParams.get('page')) || 1;
  const blogsPerPage = 9;
  const { getQuery } = useGetQuery();

  // Calculate pagination
  const totalPages = Math.ceil(blogs.length / blogsPerPage);
  const startIndex = (currentPage - 1) * blogsPerPage;
  const endIndex = startIndex + blogsPerPage;
  const currentBlogs = blogs.slice(startIndex, endIndex);

  // Helper to update page in URL
  const updatePage = (newPage) => {
    const params = new URLSearchParams(searchParams);
    params.set('page', newPage);
    router.push(`${pathname}?${params.toString()}`, { scroll: false });
  };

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
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const sliderImages = [
    {
      image: banner,
      alt: "Laptop on a wooden desk with a blog page open on the screen, next to a tablet and documents, used for Ambit Finvest's blog page.",
      heading1: "Insights: Expert Tips for",
      heading2: "Financial Growth",
    },
  ];

  return (
    <div style={{ backgroundColor: "rgb(255,244,220)" }}>
      <BackToTop />
      <HeroSection sliderImages={sliderImages} visible={false} nbfc={false} />
      <div className="max-w-7xl  justify-center items-center flex lg:flex-row flex-col flex-wrap mx-auto gap-10 my-10">
        {currentBlogs?.length > 0 ? (
          currentBlogs.map((item, index) => {
            let route = "union-budget-2025-msme-updates-reforms-benefits";

            if (
              item?.title ===
              "7 Common Myths About Business Loans Every Indian Entrepreneur Should Know"
            ) {
              route = "common-myths-about-business-loans";
            }

            if (
              item?.title ===
              "Nutan Varsh, Vistrit Vyapar New Year, Expanded Business: 3 Steps to Plan Your Business Growth"
            ) {
              route = "new-year-business-expansion-plan";
            }

            if (
              item?.title ===
              "5 Steps to Get Your Shop Diwali Ready & Maximise Your Profits"
            ) {
              route = "diwali-ready-shop-maximize-profits";
            }

            if (
              item?.title ===
              "Understanding Your Business Loan Eligibility: A Simple Guide for Shopkeepers"
            ) {
              route = "business-loan-eligibility-guide-shopkeepers";
            }

            if (
              item?.title ===
              "Why choose NBFCs for Unsecured Business Loans in India?"
            ) {
              route = "nbfc-vs-bank-unsecured-business-loan";
            }

            if (
              item?.title === "GST 2.0 Reforms: Everything You Need to Know"
            ) {
              route = "gst-2-0-reform-bill-new-rates-2025";
            }

            if (item?.title === "Union Budget 2025-26: MSMEs Set to Soar") {
              route = "union-budget-2025-msme-updates-reforms-benefits";
            }
            if (
              item?.title === "8 Essential Types of Business Loans in India"
            ) {
              route = "types-of-business-loans-in-india";
            }
            if (
              item?.title ===
              "Top 10 Proven Tax-Saving Strategies Every Entrepreneur Should Use to Cut Costs"
            ) {
              route = "top-10-tax-saving-tips-for-entrepreneurs";
            }

            if (
              item?.title ===
              "Unsecured Finance: Types, Definition, and How It Works"
            ) {
              route = "unsecured-finance-definition-types-benefits";
            }
            if (
              item?.title ===
              "Used Car Loans: Meaning, Eligibility Criteria, and Benefits"
            ) {
              route = "used-car-loans-meaning-eligibility-benefits";
            }

            if (
              item?.title ===
              "A Step-by-Step Guide to Securing Your First Business Loan"
            ) {
              route = "how-to-get-first-business-loan-india-step-by-step-guide";
            }

            if (
              item?.title ===
              "Unsecured Business Loans in India - A Complete Guide for MSMEs"
            ) {
              route = "unsecured-business-loan-everything-you-need-to-know";
            }

            if (
              item?.title ===
              "Business Loans in India: Types, Eligibility, & Required Documents"
            ) {
              route = "business-loans-types-eligibility-documents";
            }

            if (
              item?.title ===
              "Business Loans in India: Why Businesses Need Them and How to Apply"
            ) {
              route = "top-5-reasons-to-get-business-loan-in-india";
            }

            if (
              item?.title ===
              "Collateral-Free Loans in India: How to Apply and Grow Your Business"
            ) {
              route = "collateral-free-loans-india";
            }

            if (
              item?.title ===
              "Key Elements Influencing Business Loan Interest Rates in 2024"
            ) {
              route = "business-loan-interest-rates-factors";
            }

            if (
              item?.title ===
              "Business Loan Interest Rates: Flat vs. Reducing and How to Choose Wisely"
            ) {
              route =
                "business-loan-interest-rates-flat-vs-reducing-how-to-choose";
            }

            if (
              item?.title ===
              "How Commercial Loans Differ from Business Loans: A Detailed Guide for Entrepreneurs"
            ) {
              route = "commercial-and-business-loans-comprehensive-guide";
            }

            if (
              item?.title ===
              "How to Choose the Right Business Loan for Your Business"
            ) {
              route = "how-to-choose-the-right-business-loan-in-india";
            }

            if (
              item?.title ===
              "7 Proven Strategies for Effective MSME Cash Flow Management"
            ) {
              route = "tips-for-msme-cash-flow-management";
            }

            if (
              item?.title ===
              "8 Smart Strategies to Grow and Scale Your Enterprise in 2024"
            ) {
              route = "8-smart-strategies-to-grow-scale-your-enterprise-2024";
            }

            if (
              item?.title === "Types of Business Loans: Secured vs. Unsecured"
            ) {
              route = "types-of-business-loans-secured-vs-unsecured";
            }

            if (
              item?.title ===
              "CIBIL Score: Importance, Ranges, and 5 Essential Tips to Boost Your Credit"
            ) {
              route = "how-to-improve-cibil-score-quickly-2024-tips";
            }
            if (
              item?.title === "Top 5 Union Budget 2024 Highlights for MSMEs"
            ) {
              route = "top-5-changes-union-budget-2024-impacting-msmes";
            }
            if (
              item?.title === "The Significance of GST Registration in India "
            ) {
              route = "gst-registration-process-benefits-india";
            }
            if (
              item?.title ===
              "Next Gen GST Reforms 2025: GST 2.0 New Rates, Slabs & Council Updates"
            ) {
              route = "gst-2-0-reform-bill-new-rates-2025";
            }
            if (
              item?.title ===
              "UDYAM Registration: A Simple Guide for MSMEs in India"
            ) {
              route = "udyam-registration-simple-guide-msmes-india";
            }
            if (
              item?.title ===
              "MSME Growth Through Digital Public Infrastructure"
            ) {
              route = "msme-growth-digital-public-infrastructure";
            }
            if (
              item?.title ===
              "7 Common Myths About Business Loans Every Indian Entrepreneur Should Know"
            ) {
              route = "common-myths-about-business-loans";
            }
            if (
              item?.title ===
              "Seasonal Business Loans: Smart Funding Tips for Indian SMEs"
            ) {
              route = "seasonal-business-loans-smart-funding-tips-indian-smes";
            }
            if (
              item?.title ===
              "Why Should You Choose a Secured Business Loan in 2025"
            ) {
              route = "why-choose-secured-business-loan-2025";
            }
            return (
              <div
                // data-aos="fade-up"
                // data-aos-duration="700"
                onClick={() => router.push(`/blog/${route}?page=${currentPage}`)}
                key={item._id}
                className="sm:w-96 "
              >
                <div
                  style={{ boxShadow: "rgba(0, 0, 0, 0.24) 0px 3px 8px" }}
                  className=" overflow-hidden rounded-t-md rounded-b-xl bg-[#f5f5f5]  w-[320px] sm:w-[350px] md:w-[400px] flex flex-col justify-between hover:rounded-none transition-all duration-100 h-[340px] "
                >
                  <div className="relative ">
                    <Image
                      width={200}
                      height={200}
                      style={{ height: "200px", objectFit: "cover" }}
                      className="w-full object-cover"
                      src={item.image}
                      alt=""
                    />
                  </div>

                  <div
                    className=" pt-2 pb-5 px-8"
                    style={{ backgroundColor: "#f5f5f5" }}
                  >
                    <div className="flex items-start justify-between mb-2 gap-3">
                      <h2 className="text-[#3d3d3d] font-medium text-[1.2rem] md:text-xl line-clamp-2 flex-1 min-w-0">
                        {item.title}
                      </h2>
                      <div className="text-sm whitespace-nowrap">
                        {item.date}
                      </div>
                    </div>

                    <div className="w-full  flex items-center justify-between mt-2 ">
                      <div className="bg-gray-400 h-0.5 w-[200px] sm:w-[150px] "></div>
                      <button className="font-semibold text-lg bg-gradient-to-r from-red-600  to-black inline-block text-transparent bg-clip-text">
                        Know More
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })
        ) : (
          <button
            disabled
            type="button"
            className="py-2.5 px-5 me-2 text-sm font-medium text-gray-900 bg-white rounded-lg border border-gray-200 hover:bg-gray-100 hover:text-blue-700 focus:z-10 focus:ring-2 focus:ring-blue-700 focus:text-blue-700 dark:bg-gray-800 dark:text-gray-400 dark:border-gray-600 dark:hover:text-white dark:hover:bg-gray-700 inline-flex items-center"
          >
            <svg
              aria-hidden="true"
              role="status"
              className="inline w-4 h-4 me-3 text-gray-200 animate-spin dark:text-gray-600"
              viewBox="0 0 100 101"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z"
                fill="currentColor"
              />
              <path
                d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z"
                fill="#1C64F2"
              />
            </svg>
            Loading...
          </button>
        )}
      </div>

      {/* Pagination Controls */}
      {blogs.length > blogsPerPage && (
        <div className="flex justify-center items-center gap-4 py-8">
          <button
            onClick={() => updatePage(Math.max(currentPage - 1, 1))}
            disabled={currentPage === 1}
            className="px-4 py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
          >
            Previous
          </button>

          <div className="flex gap-2">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                onClick={() => updatePage(page)}
                className={`px-4 py-2 rounded-lg transition-colors ${currentPage === page
                  ? "bg-red-600 text-white"
                  : "bg-gray-200 text-gray-800 hover:bg-gray-300"
                  }`}
              >
                {page}
              </button>
            ))}
          </div>

          <button
            onClick={() =>
              updatePage(Math.min(currentPage + 1, totalPages))
            }
            disabled={currentPage === totalPages}
            className="px-4 py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
          >
            Next
          </button>
        </div>
      )}

      <NewsLetter />
    </div>
  );
}
