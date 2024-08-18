"use client"
import banner from "../../../../assets/images/gst.jpeg";
import BackToTop from "@/src/components/BackToTop";
import NewsLetter from "@/src/components/newsLetter";
import { useRouter } from "next/navigation";
import style from './index.module.css'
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
              The Significance of GST Registration in India
            </div>
          </div>
        </div>

        <div className=" max-w-7xl  my-10 mx-2 sm:mx-auto">
          <div className="md:ml-[0px] ml-10 mb-4 text-lg font-medium text-gray-400">
            29 June 2024
          </div>
          <div className="flex flex-col lg:flex-row justify-center   items-start w-full  sm:gap-2">
            <div className="lg:w-[65%] w-[90%]  mx-[2rem] text-justify">
              <div className="p-6 leading-relaxed  max-w-5xl mx-auto text-justify">
                <h1 className="text-3xl font-bold mb-4">
                  The Significance of GST Registration in India
                </h1>
                <p className="mb-4">
                  Exactly seven years ago, on July 1st, 2017, a single taxation
                  regime was introduced in India – The Goods & Services Tax that
                  we commonly call GST was levied for businesses with an annual
                  turnover of Rs. 20 lakhs and above (Rs. 10 lakhs for Northeast
                  and hill states). This 15-digit GST Identification Number has
                  indeed brought in a lot of structure and efficiency in the
                  system since earlier there were multiple indirect taxes
                  applicable for state and central both such as VAT, service
                  tax, excise duty, and more.
                </p>
                <p className="mb-4">
                  When you are a start-up or a young entrepreneur, this can be a
                  bit overwhelming due to lack of awareness or clarity. This
                  blog will breakdown the details in a simplified manner and
                  help you understand the significance of GST, advantages,
                  challenges, registration process, required documents, and its
                  role in business growth.
                </p>
                <h2 className="text-2xl font-semibold mb-3">
                  Ease of doing Business
                </h2>
                <p className="mb-4">
                  In today&#39;s digital era, everyone prefers the ease of managing
                  things from the comfort of their homes and offices, then how
                  could tax compliance be left behind. This centralized platform
                  helps businesses eliminate complexities that come with
                  multiple tax registrations which facilitates ease of
                  compliance and adherence to regulatory requirements, and the
                  best part is that it&#39;s online!
                </p>
                <h2 className="text-2xl font-semibold mb-3">
                  Taxation Simplified
                </h2>
                <ul className={style.listDisc}>
                  <li>
                    GST registration makes your business legit, leading to
                    greater trust and transparency among stakeholders, resulting
                    in better credibility in the marketplace.
                  </li>
                  <li>
                    The unified tax system has opened more opportunities for
                    businesses to expand in other states without bothering about
                    different tax regulations.
                  </li>
                  <li>
                    The accessibility of online registration has brought in more
                    inclusivity as it caters to businesses of all sizes and
                    sectors, regardless of the location or resources.
                  </li>
                  <li>
                    The flexibility of online registration eliminates
                    geographical barriers and empowers entrepreneurs to manage
                    their tax affairs with ease.
                  </li>
                  <li>
                    GST has led to a proper billing system for the purchase of
                    any goods or services, leading to significant reduction in
                    corruption and black money.
                  </li>
                </ul>
                <h2 className="text-2xl font-semibold mb-3">
                  The process is simple!
                </h2>
                <ol className={style.listDecimal}>
                  <li>
                    Visit the official GST Portal –{" "}
                    <a
                      href="https://www.gst.gov.in"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-500 underline"
                      aria-label="gst-portal"
                    >
                      www.gst.gov.in
                    </a>
                  </li>
                  <li>
                    On the homepage, select “Services” and choose “Registration”
                    from the dropdown menu.
                  </li>
                  <li>
                    Click on “New Registration” under the “Registration”
                    section.
                  </li>
                  <li>Choose the “Taxpayer” category to proceed.</li>
                  <li>
                    Fill out the GST REG-01 form with key details like PAN,
                    mobile, email etc. to complete the registration.
                  </li>
                  <li>
                    An OTP will be sent to the mobile number and email provided
                    for verification.
                  </li>
                  <li>
                    Upload the required documents – PAN & AADHAR card, proof of
                    business registration (deed/certificate), address proof of
                    business operations (rent agreement/electricity bill), bank
                    account details (cancelled cheque/bank statement), digital
                    signature (for companies and LLPs)
                  </li>
                  <li>
                    After submission, you will receive an ARN (Application
                    Reference Number) to track your application status.
                  </li>
                  <li>
                    Once the application is processed, you will receive your
                    15-digit GSTIN.
                  </li>
                </ol>
                <h2 className="text-2xl font-semibold mb-3">
                  Some hurdles that can be managed
                </h2>
                <p className="mb-4">
                  Understanding new systems and processes can be a bit
                  cumbersome initially. There could be some technical glitches
                  or documentation errors leading to delays and rejections but
                  that’s the case with a lot of platforms. Seeking assistance
                  from support channels can mitigate this challenge and ensuring
                  the submission of right documents will minimize this risk of
                  errors.
                </p>
                <h2 className="text-2xl font-semibold mb-3">
                  Stakeholder benefits
                </h2>
                <table className="w-full text-left mb-4 border border-black">
                  <thead className="border border-black">
                    <tr className="border border-black w-[50%]">
                      <th className="border border-black p-2">
                        What’s in it for the government?
                      </th>
                      <th className="border border-black p-2 w-[50%]">
                        What’s in it for the common man?
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="border border-black p-2">
                        The unified tax system creates confidence in the
                        international market, thereby increasing the opportunity
                        for foreign investment, enabling a higher import &
                        export market.
                      </td>
                      <td className="border border-black p-2">
                        It eliminates the ‘tax on tax’ system as GST is a
                        one-time tax, and the unorganized sector is far more
                        regulated.
                        <br /> Not only is the registration process simplified
                        but the number of compliances are also fewer.
                      </td>
                    </tr>
                  </tbody>
                </table>
                <h2 className="text-2xl font-semibold mb-3">
                  Future looks bright
                </h2>
                <p>
                  GST has revolutionized the Indian tax system and given a boost
                  to business efficiency. With integration of artificial
                  intelligence and blockchain, it will further enhance the
                  accuracy and deliver a superior customer experience.
                </p>
              </div>
            </div>
            <div className="border p-4 lg:w-[25%] sm:mx-[2rem] mx-auto mt-2 sm:mt-0 w-[250px] sm:w-[40px]">
              <div className=" space-y-4 py-4 rounded-md inner-blog-box">
                <div className="text-lg font-bold border-b ">Recent Post</div>
                <div
                  onClick={() =>
                    {router.push(
                      `/blog/udyam-registration-simple-guide-msmes-india`
                    )}
                  }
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
              </div>
            </div>
          </div>
        </div>
      </>

      <NewsLetter />
    </div>
  );
}
