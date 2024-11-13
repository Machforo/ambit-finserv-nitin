"use client";
import banner from "../../../../assets/images/business-interest.jpeg";
import BackToTop from "@/src/components/BackToTop";
import NewsLetter from "@/src/components/newsLetter";
import { useRouter } from "next/navigation";
import style from "./index.module.css";
import Image from "next/image";

export default function BlogDetailPage() {
  const router = useRouter();
  return (
    <div className="w-screen">
      <BackToTop />
      <>
        <div className="overflow-y-visible relative md:pt-[114px] pt-[70px]">
          <div
            className={`pt-20 sm:pb-10 pb-4  w-screen flex items-center relative overflow-hidden after:bg-black after:opacity-30 md:h-96 h-[22rem]`}
          >
            <div className="absolute top-0 left-0 w-full bg-gradient-to-r  from-[#722e3e]/80 via-[#f68c28]/80 to-white/80 h-full z-10  inset-0 "></div>

            <div className="absolute top-0 left-0 w-full h-[20rem]">
              <Image
                className=" w-screen object-cover h-[28rem]"
                src={banner}
                alt="image"
                layout="fill"
              />
            </div>
            <div className="z-[20] w-[500px]  md:-mt-50 ml-8 text-white text-[2rem] font-bold">
              Business Loan Interest Rates: Flat vs. Reducing and How to Choose
              Wisely
            </div>
          </div>
        </div>

        <div className=" max-w-7xl  my-10 mx-2 sm:mx-auto">
          <div className="md:ml-[0px] ml-10 mb-4 text-lg font-medium text-gray-400">
            11 September 2024
          </div>
          <div className="flex flex-col lg:flex-row justify-center   items-start w-full  sm:gap-2">
            <div className="lg:w-[65%] w-[90%]  mx-[2rem] text-justify">
              <div className="p-6 leading-relaxed  max-w-5xl mx-auto text-justify">
                <h1 className="text-3xl font-bold mb-4">
                  Business Loan Interest Rates: Flat vs. Reducing and How to
                  Choose Wisely
                </h1>
                <p className="mb-4">
                  When we think of taking a loan for our business, there are
                  multiple thoughts that occur in our mind. The immediate one is
                  whether I should ask a friend to invest or go to a bank, an
                  NBFC or any other lending institution; however, more than
                  that, it is the principal amount, loan tenure and most
                  importantly interest rate applicable. There are different
                  types of interest rates and having the right knowledge will
                  impact your overall financial planning and your EMIs.
                </p>
                <p className="mb-4">
                  As an SME, choosing the right type of interest rate can make a
                  considerable difference in managing your enterprise finances
                  efficiently. It is therefore imperative for every business
                  owner to understand the applicable interest rates, their
                  calculation methodologies, and the significant distinctions
                  between the different types before embarking on the loan
                  application journey.
                </p>
                <p className="mb-4">First let’s understand the basics!</p>
                <h2 className="text-2xl font-semibold mb-3">
                  How many types of interest rates are available?
                </h2>
                <p className="mb-4">
                  The two primary types of interest rates applicable to business
                  loans are the flat interest rate and the reducing interest
                  rate. The interest rate structure can have a huge impact on
                  the cash flow and sustainability for steady operations.
                </p>
                <h2 className="text-2xl font-semibold mb-3">
                  What is a flat interest rate?
                </h2>
                <p>
                  A flat interest rate is a type of interest rate where the
                  interest is calculated at a constant rate on the entire loan
                  amount throughout the loan tenure, regardless of the amount
                  you have already repaid.
                  <br />
                  Let&#39;s give you an example. If you take a loan of Rs. 5
                  lakhs at a flat interest rate of 10% for five years, the
                  interest is calculated on the full amount for the entire
                  period. It does not take into consideration the principal
                  repaid each year.
                  <br />
                  With a flat rate, the borrower mitigates the risk and impact
                  of changes in economic factors like increase in repo rate by
                  The Reserve Bank of India.
                  <br />
                  But beware!
                  <br />
                  While this is easy to calculate, there are some concerns which
                  you need to be cautious of. Since the interest is calculated
                  on the entire principal amount, you end up paying more
                  interest over the loan period, and if the loan tenure is
                  longer, you end up paying a significantly higher interest.
                </p>
                <h2 className="text-2xl font-semibold mb-3">
                  Now let&#39;s talk about reduced interest rate
                </h2>
                <h2 className="text-2xl font-semibold mb-3">
                  What is a reduced interest rate?
                </h2>
                <p>
                  In the reducing interest rate method, the interest is
                  calculated on the outstanding loan amount, which decreases as
                  you repay the principal. This means that each EMI is split
                  into interest and principal, and as the principal reduces as
                  the loan matures, the interest for the next period is
                  calculated on the new, lower principal amount. This means that
                  the interest paid is far less than the flat interest rate and
                  is more cost effective for long-term loans; however, the
                  calculations can be a bit complicated.
                </p>
                <h2 className="text-2xl font-semibold mb-3">
                  Let&#39;s go through the calculations
                </h2>
                <p className="mb-4">
                  To understand the difference between flat and reducing
                  interest rates, let&#39;s consider an example where a loan of Rs.
                  5 lakhs is taken for a period of 5 years (60 months) at an
                  interest rate of 10%. Now let&#39;s compare the total interest
                  paid and the monthly EMIs for both scenarios.
                </p>
                <h2 className="text-2xl font-semibold mb-3">
                  Flat vs. Reducing interest rate
                </h2>

                <table className="w-full text-left mb-4 border border-black">
                  <thead className="border border-black">
                    <tr className="border border-black w-[50%]">
                      <th className="border border-black p-2 w-[30%]">
                        How to calculate Flat Interest Rate?
                      </th>
                      <th className="border border-black p-2 w-[30%]">
                        How to calculate Reducing Interest Rate?
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="border border-black p-2">
                        Loan Amount: Rs. 5,00,000
                        <br />
                        Interest Rate: 10%
                        <br />
                        Loan Tenure: 5 years (60 months)
                        <br />
                        Formula for calculating the flat interest rate monthly
                        EMI and total interest paid over the loan tenure:
                        <br />
                        1. Annual Interest Amount: Rs. 5,00,000 * 10% = Rs.
                        50,000
                        <br />
                        2. Total Interest for 5 Years: Rs. 50,000 * 5 = Rs.
                        2,50,000
                        <br />
                        3. Total Amount to be Repaid: Rs. 5,00,000 (Principal) +
                        Rs. 2,50,000 (Interest) = Rs. 7,50,000
                        <br />
                        4. Monthly EMI: Rs. 7,50,000 / 60 = Rs. 12,500
                        <br />
                        <br />
                        Total interest paid over the 5 years would be Rs.
                        2,50,000.
                      </td>
                      <td className="border border-black p-2">
                        Loan Amount: Rs. 5,00,000
                        <br />
                        Interest Rate: 10%
                        <br />
                        Loan Tenure: 5 years (60 months)
                        <br />
                        Calculation:
                        <br />
                        <br />
                        The EMI for a reducing balance loan is calculated using
                        the formula for reducing interest rate:
                        <br />
                        <br />
                        EMI = P * r * (1+r)n / (1+r)n -1
                        <br />
                        P is the principal loan amount (Rs. 5,00,000)
                        <br />
                        r is the monthly interest rate (10% annually / 12 months
                        = 0.8333% per month)
                        <br />
                        <br />
                        n is the number of monthly instalments (60 months)
                        <br />
                        <br />
                        EMI = 5,00,000*0.008333*(1+0.008333)^60 /
                        (1+0.008333)^60-1 = Rs. 10, 624
                        <br />
                        <br />
                        Total Amount to be Repaid: Rs. 6,37,467
                        <br />
                        <br />
                        Total interest paid over the 5 years would be
                        approximately Rs. 1,37,467.
                      </td>
                    </tr>
                  </tbody>
                </table>

                <h2 className="text-2xl font-semibold mb-3">
                  Which one is better and why?
                </h2>
                <p>
                  For SMEs, the choice between flat and reducing interest rates
                  depends on various factors, including the loan amount, tenure,
                  and your business&#39;s cash flow. Here&#39;s a simple
                  guideline:
                  <br />
                  <strong>Short-Term Loans: </strong>
                  If you are taking a short-term loan (typically less than 3
                  years), a flat interest rate might be more straightforward and
                  manageable due to fixed EMIs.
                  <br />
                  <strong>Long-Term Loans: </strong>
                  For long-term loans, a reducing interest rate is usually more
                  beneficial as it results in lower overall interest payments
                  and decreasing EMIs, which can be more cost effective and ease
                  the financial burden over time.
                </p>
                <h2 className="text-2xl font-semibold mb-3">
                  Choosing the right interest rate can be extremely beneficial
                </h2>

                <ul className={style.listDisc}>
                  <li>Better financial planning</li>
                  <li>Higher cost efficiency</li>
                  <li>Improved cash flow management</li>
                </ul>
                <h2 className="text-2xl font-semibold mb-3">
                  Make an informed decision
                </h2>
                <p className="mb-4">
                  While considering a loan for your business, evaluate all
                  options as per your requirements and finance planning before
                  making the final decision. Always ask for a detailed breakdown
                  of the interest payments and EMIs for both flat and reducing
                  interest rates. Just because calculations in flat interest
                  rates are easier, does not mean that&#39;s the right choice
                  for you. Take the right advice from your financial advisor.
                </p>
              </div>
            </div>
            <div className="border p-4 lg:w-[25%] sm:mx-[2rem] mx-auto mt-2 sm:mt-0 w-[250px] sm:w-[40px]">
              <div className=" space-y-4 py-4 rounded-md inner-blog-box">
                <div className="text-lg font-bold border-b ">Recent Post</div>
                <div
                  onClick={() => {
                    router.push(
                      `/blog/udyam-registration-simple-guide-msmes-india`
                    );
                  }}
                  className="border-b cursor-pointer"
                >
                  UDYAM Registration: A Simple Guide for MSMEs in India
                </div>

                <div
                  onClick={() => {
                    router.push(
                      `/blog/msme-growth-digital-public-infrastructure`
                    );
                  }}
                  className="border-b cursor-pointer"
                >
                  MSME Growth Through Digital Public Infrastructure
                </div>
                <div
                  onClick={() =>
                    router.push("/blog/gst-registration-process-benefits-india")
                  }
                  className="cursor-pointer"
                >
                  The Significance of GST Registration in India
                </div>
              </div>
            </div>
          </div>
        </div>
      </>

      <NewsLetter />
    </div>
  );
}
