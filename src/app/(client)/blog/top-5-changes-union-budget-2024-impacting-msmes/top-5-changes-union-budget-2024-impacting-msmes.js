"use client";
import banner from "../../../../assets/images/blog-4.jpg";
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
              Top 5 Union Budget 2024 Highlights for MSMEs
            </div>
          </div>
        </div>

        <div className=" max-w-7xl  my-10 mx-2 sm:mx-auto">
          <div className="md:ml-[0px] ml-10 mb-4 text-lg font-medium text-gray-400">
            01 August 2024
          </div>
          <div className="flex flex-col lg:flex-row justify-center   items-start w-full  sm:gap-2">
            <div className="lg:w-[65%] w-[90%]  mx-[2rem] text-justify">
              <div className="p-6 leading-relaxed  max-w-5xl mx-auto text-justify">
                <h1 className="text-3xl font-bold mb-4">
                  Top 5 Union Budget 2024 Highlights for MSMEs
                </h1>
                <p className="mb-4">
                  Have you ever thought about how government decisions affect
                  small businesses? The Union Budget 2024, recently presented by
                  the Finance Minister, introduces big changes for Indian Micro,
                  Small, and Medium Enterprises (MSMEs). These changes are meant
                  to help these businesses grow, stay strong, and find new
                  opportunities. Curious to know how these changes could impact
                  your business? Let&#39;s find out!
                </p>
                <h2 className="text-2xl font-semibold mb-3">
                Key Takeaways
                </h2>
                <ul className={style.listDisc}>
                  <li>
                    <strong>Increased Mudra Loan Limit:</strong> The Mudra
                    scheme&#39;s TARUN loan limit is now doubled to ₹20 lakhs for
                    MSMEs.
                  </li>
                  <li>
                    <strong>Lower Turnover Threshold for TReDS:</strong> The
                    turnover requirement for TReDS has been reduced from Rs. 500
                    crore to Rs. 250 crore.
                  </li>
                  <li>
                    <strong>New Assessment Model for MSME Credit:</strong>{" "}
                    Public Sector Banks will use a new method to evaluate loans
                    for businesses without formal accounts.
                  </li>
                  <li>
                    <strong>Credit Guarantee Scheme:</strong> A new scheme with
                    a ₹100 crore self-financing fund will offer extra security
                    for MSME loans.
                  </li>
                  <li>
                    <strong>MSME Support:</strong> The budget offers
                    government-backed guarantees to help MSMEs with temporary
                    issues get loans and stay strong
                  </li>
                </ul>
                <h2 className="text-2xl font-semibold mb-3">
                  Major Announcements and Reforms
                </h2>
                <h2 className="text-2xl font-semibold mb-3">
                  1. Increased Mudra Loan Eligibility Limit
                </h2>
                <p className="mb-4">
                  <strong>Doubling the Loan Limit:</strong> The loan limit under
                  the Mudra scheme&#39;s TARUN category has been increased from ₹10
                  lakhs to ₹20 lakhs. This means MSMEs can now borrow more
                  money, especially if they&#39;ve successfully paid off previous
                  loans availed under the &#39;Tarun&#39; category.
                  <br />
                  <br />
                  This initiative aims to give more credit access to MSMEs. The
                  government is helping MSMEs grow their operations, invest in
                  technology and R&D, and develop new products by doubling the
                  loan limit. Access to more funds will let them take on bigger
                  projects, overcome financial challenges. This will also create
                  jobs and boost overall economic growth.
                </p>
                <h3 className="text-2xl font-semibold mb-3">What is MUDRA?</h3>
                <p className="mb-4">
                  MUDRA (Micro Units Development & Refinance Agency Limited) is
                  an institution that helps provide funds. It doesn&#39;t lend money
                  directly to individuals or small business owners. MUDRA&#39;s main
                  scheme, the Pradhan Mantri Mudra Yojana (PMMY), offers loans
                  in three categories: Shishu, Kishor, and Tarun. You can apply
                  for these loans at a nearby bank, Non-Banking Financial
                  Company (NBFC), or Microfinance Institution (MFI).
                </p>
                <h2 className="text-2xl font-semibold mb-3">
                  2. Lowering of Turnover Threshold for TReDS Platform
                </h2>
                <p className="mb-4">
                  The Trade Receivables Discounting System (TReDS) is a platform
                  that helps MSMEs get working capital quickly, which improves
                  their cash flow and financial health. As announced in the
                  <a aria-label="indiabudget" href="https://www.indiabudget.gov.in/doc/Key_to_Budget_Document_2024.pdf">
                    Union Budget 2024,
                  </a>
                  a new change has been made to lower the requirement for
                  businesses to join the TReDS platform. The turnover threshold
                  has been reduced by 50%, from Rs. 500 crore to Rs. 250 crore.
                  This means more businesses can now access the platform more
                  easily.
                  <br />
                  <br />
                  The change is expected to bring 22 more Central Public Sector
                  Enterprises and 7,000 additional companies onto the platform,
                  helping more MSMEs get the funds they need.
                </p>
                <h3 className="text-2xl font-semibold mb-3">
                  What are Trade Receivables?
                </h3>
                <p className="mb-4">
                  Trade receivables refer to the money its customers owe a
                  business for services or products that have been provided or
                  delivered but not yet paid for. In other words, it&#39;s when a
                  company sells something to a customer and lets them pay
                  later—this unpaid amount is called a trade receivable. This is
                  pretty common in business-to-business (B2B) deals, where
                  companies often give their customers a little time to pay the
                  bill. Trade receivables are listed as an asset on the
                  company&#39;s balance sheet because they represent money that the
                  company is expected to receive in the future.
                </p>

                <h2 className="text-2xl font-semibold mb-3">
                  3. New Assessment Model for MSME Credit
                </h2>
                <p className="mb-4">
                  <strong>Tailored Credit Assessment:</strong> Public Sector
                  Banks will develop a new way to give loans to small
                  businesses, especially those that don&#39;t have formal accounts.
                  This new method of evaluating MSME credit will help small
                  businesses get the money they need to keep running, pay their
                  employees, and manage their finances, even during difficult
                  times.
                  <br />
                  <br />
                  <strong>You can understand it this way:</strong> A small
                  family-run farm or agriculture supply store that mostly deals
                  with cash and doesn&#39;t keep formal records can now get loans
                  with the new system. This will help the store buy more stock,
                  improve services, and keep helping local farmers, even in
                  difficult times.
                </p>
                <h2 className="text-2xl font-semibold mb-3">
                  4. Credit Guarantee Scheme
                </h2>
                <p className="mb-4">
                  Enhanced Security for Loans: The introduction of a credit
                  guarantee scheme with a self-financing guarantee fund covering
                  up to ₹100 crore, adds a layer of security for MSMEs seeking
                  loans. This initiative in the Union Budget 2024 is designed to
                  ease financial constraints and support businesses during
                  stress periods.
                </p>
                <h2 className="text-2xl font-semibold mb-3">
                  5. Support for Struggling MSMEs
                </h2>
                <p className="mb-4">
                  The Union Budget 2024 introduced a new plan to support MSMEs
                  during tough times. This plan includes government-backed
                  guarantees to make sure that businesses with temporary
                  problems, like those called special mention accounts (SMAs),
                  can still get loans. The aim is to stop these businesses from
                  becoming non-performing assets (NPAs) and to make them
                  stronger. A system backed by the government will be created to
                  make it easier for MSMEs to get loans.
                </p>
                {/* <h2 className="text-2xl font-semibold mb-3">
                  5. Support for Struggling MSMEs
                </h2>
                <p className="mb-4">
                  The Union Budget 2024 introduced a new plan to support MSMEs
                  during tough times. This plan includes government-backed
                  guarantees to make sure that businesses with temporary
                  problems, like those called special mention accounts (SMAs),
                  can still get loans. The aim is to stop these businesses from
                  becoming non-performing assets (NPAs) and to make them
                  stronger. A system backed by the government will be created to
                  make it easier for MSMEs to get loans.
                </p> */}
                <h2 className="text-2xl font-semibold mb-3">
                  The Ripple Effect on the MSME Sector
                </h2>
                <p>
                  These changes are expected to benefit small businesses in
                  several ways:
                </p>

                <ol className={style.listDecimal}>
                  <li>
                    <strong>More Financial Support:</strong> Small businesses
                    can get bigger loans to grow their operations, invest in new
                    technology, and explore new markets.
                  </li>
                  <li>
                    <strong>Better Cash Flow:</strong> With easier access to
                    working capital through TReDS and credit schemes, small
                    businesses can manage their money more effectively.
                  </li>
                  <li>
                    <strong>Stronger Competition:</strong> These reforms will
                    help small businesses grow and innovate, making them more
                    competitive in both Indian and global markets.
                  </li>
                </ol>
                <p className="mb-4">
                  Overall, these changes will help small businesses thrive,
                  create jobs, and boost India&#39;s economy. If you want to grow
                  your business and increase profits, check out our options for
                  <a aria-label="unsecured-business-loan"  href="https://finvest.ambit.co/apply/unsecured-business-loan">
                    &nbsp;secured and unsecured business loans.
                  </a>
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
                    router.push(
                      "/blog/gst-registration-process-benefits-india"
                    )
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
