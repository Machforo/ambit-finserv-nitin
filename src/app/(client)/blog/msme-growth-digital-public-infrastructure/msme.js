"use client"
import banner from "@/src/assets/images/msme.jpeg";
import BackToTop from "@/src/components/BackToTop";
import NewsLetter from "@/src/components/newsLetter";
import { useRouter } from "next/navigation";
import style from "./index.module.css"
import Image from "next/image";

export default function BlogDetailPage() {
  const router = useRouter()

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
            MSME Growth Through Digital Public Infrastructure
            </div>
          </div>
        </div>

        <div className=" max-w-7xl  my-10 mx-2 sm:mx-auto">
          <div className="md:ml-[0px] ml-10 mb-4 text-lg font-medium text-gray-400">
            29 June 2024
          </div>
          <div className="flex flex-col lg:flex-row justify-center   items-start w-full  sm:gap-2">
            <div className="lg:w-[65%] w-[90%]  mx-[2rem] text-justify">
              <div className="p-6  leading-relaxed">
                <h1 className="text-3xl font-bold mb-4">
                  MSME Growth Through Digital Public Infrastructure:
                </h1>
                <p className="mb-4">
                  Micro, Small, and Medium Enterprises (MSMEs) are the bedrock
                  of the Indian economy, contributing significantly to
                  employment, industrial output, and exports. Currently, there
                  are over 6.3 crore MSMEs in India, making it a vibrant and
                  dynamic sector of the economy. It is not only fostering
                  entrepreneurship but also generating new opportunities for
                  self-employment at a relatively lower capital cost, next only
                  to agriculture.
                </p>
                <p className="mb-4">
                  However, the sector has faced numerous challenges,
                  particularly in accessing credit and integrating into formal
                  financial systems. The advent of Digital Public Infrastructure
                  (DPI) presents a transformative opportunity to address these
                  issues and propel the MSME sector to new heights.
                </p>

                <h2 className="text-2xl font-semibold mb-3">What is DPI?</h2>
                <p className="mb-4">
                  As people increasingly rely on digital systems and services,
                  the government has created DPI, comprising digital networks,
                  platforms, and frameworks that allow citizens to exchange
                  digital information and access digital services seamlessly.
                  Just as real roads and bridges help to move goods and people,
                  DPI creates digital pathways allowing people and services to
                  interact digitally.
                </p>

                <h3 className="text-xl font-semibold mb-2">
                  Its key components are:
                </h3>
                <ul className={style.listDecimal}>
                  <li>
                    The digital identity systems based on Aadhaar, such as
                    e-Authentication, eKYC, eSign, and Digilocker, enabling
                    secure and efficient verification processes for individuals
                    and businesses;
                  </li>
                  <li>
                    UPI (Unique Payments Interface), facilitating seamless and
                    instant transactions in a reliable payment ecosystem;
                  </li>
                  <li>
                    Data exchange frameworks ensuring efficient access to data
                    and market intelligence based on a consent mechanism.
                  </li>
                </ul>

                <h2 className="text-2xl font-semibold mb-3">
                  DPI: A game-changer for MSMEs
                </h2>
                <p className="mb-4">
                  It offers MSMEs a pathway to overcome traditional challenges
                  and create new opportunities for growth. By embracing DPI,
                  MSMEs can streamline operations, access finance, reach new
                  markets, and ultimately contribute to a more inclusive and
                  robust economy.
                </p>

                <ol className={style.listDisc}>
                  <li>
                    <strong>Addressing Credit Issues:</strong> DPI facilitates
                    transparent and efficient credit scoring, reducing the risk
                    for lenders and making it easier for MSMEs to obtain
                    affordable loans. It provides a framework for consent-based
                    sharing of KYC and digital financial data.
                  </li>
                  <li>
                    <strong>Online Marketplaces:</strong> Platforms like
                    Government e-Marketplace (GeM) and ONDC (Open Network for
                    Digital Commerce) offer MSMEs greater market visibility and
                    a level playing field to sell their products and services.
                  </li>
                  <li>
                    <strong>Greater Efficiency and Productivity:</strong>{" "}
                    Automation and digital tools streamline operations, boost
                    productivity, and reduce operational costs.
                  </li>
                </ol>

                <p className="mb-4">
                  According to the Economic Survey 2023, the bouquet of DPI
                  products such as e-RUPI, EWay Bill, and TReDS has created
                  significant value for MSMEs and reduced their compliance
                  burden.
                </p>

                <h2 className="text-2xl font-semibold mb-3">
                  How is DPI solving credit issues of MSMEs?
                </h2>
                <p className="mb-4">
                  DPI addresses multiple issues that hinder MSME’s access to
                  affordable credit by providing credible data points through a
                  consent-based mechanism.
                </p>

                <ul className={style.listDecimal}>
                  <li>
                    <strong>Easy access to financial data:</strong> The Account
                    Aggregator (AA) framework by RBI has enabled consent-based
                    access to financial information. Lenders can now access cash
                    flow-related data of the borrowers and quickly assess the
                    financial health of borrowers.
                  </li>
                  <li>
                    <strong>Quick access to ancillary data points:</strong> DPI
                    enables consent-based access to GST filings, Income Tax
                    returns, MCA filings, and Credit Bureau scores allowing
                    lenders to assess the creditworthiness of borrowers.
                  </li>
                  <li>
                    <strong>Access to a central repository of data:</strong> DPI
                    allows uploading and accessing data to central repositories
                    such as CERSAI and CKYC portal. This ensures transparency
                    and reduces risk for borrowers and lenders.
                  </li>
                  <li>
                    <strong>Ease of operations:</strong> Instruments like eNACH
                    mandates take care of repayments/collections as the
                    borrower’s account gets debited on the due date, eliminating
                    the need for manual follow-ups with the business owner.
                  </li>
                </ul>

                <p className="mb-4">
                  Furthermore, the use of Digilocker and Video KYC has enabled
                  remote verification of KYC.
                </p>

                <p>
                  All these factors have led to a more inclusive credit
                  underwriting approach and a low-cost credit delivery
                  mechanism, making it easier for MSMEs to obtain affordable
                  loans. We at Ambit Finvest are committed to supporting MSMEs
                  in navigating this digital transformation and harnessing the
                  full potential of DPI for sustained growth and job creation.
                </p>
              </div>
            </div>
            <div className="border p-4 lg:w-[25%] sm:mx-[2rem] mx-auto mt-2 sm:mt-0 w-[250px] sm:w-[40px]">
              <div className=" space-y-4 py-4 rounded-md inner-blog-box">
                <div className="text-lg font-bold border-b ">Recent Post</div>
                <div
                  onClick={() =>
                    router.push(
                      "/blog/udyam-registration-simple-guide-msmes-india"
                    )
                  }
                  className="border-b cursor-pointer"
                >
                  UDYAM Registration: A Simple Guide for MSMEs in India
                </div>

                <div
                  onClick={() =>
                    router.push(
                      "/blog/gst-registration-process-benefits-india"
                    )
                  }
                  className="border-b cursor-pointer"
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
