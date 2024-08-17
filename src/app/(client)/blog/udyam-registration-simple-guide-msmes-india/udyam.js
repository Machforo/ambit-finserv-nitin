"use client";
import banner from "@/src/assets/images/udyam.jpeg";
import BackToTop from "@/src/components/BackToTop";
import NewsLetter from "@/src/components/newsLetter";
import { useRouter } from "next/navigation";
import style from "./index.module.css"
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
                src={banner.src}
                alt="image"
                layout="fill"
              />
            </div>
            <div className="z-[20] w-[500px]  md:-mt-50 ml-8 text-white text-[2rem] font-bold">
              UDYAM Registration: A Simple Guide for MSMEs in India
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
                  UDYAM Registration: A Simple Guide for MSMEs in India
                </h1>
                <p className="mb-4">
                  MSMEs have been the backbone of the Indian economy,
                  contributing approximately 30% of the country’s GDP, 45% of
                  manufacturing output, and providing employment to 11 crore of
                  India’s population.
                </p>

                <p className="mb-4">
                  It is therefore imperative for them to be brought under the
                  formal ambit and be recognized by the government to help them
                  grow and thrive. Wondering how do we go about it? To start
                  with, it is crucial for every MSME in India to get certified
                  by the Ministry of Micro, Small and Medium Enterprises by
                  signing up for UDYAM registration. Some are already aware of
                  this, but a lot of new entrants may wonder what this is. Don’t
                  worry. There is no need to be overwhelmed. Through this blog,
                  let’s get into the basics and break it down for you.
                </p>

                <h2 className="text-2xl font-semibold mb-3">What is it?</h2>
                <p className="mb-4">
                  Launched in July 2020, UDYAM registration is a
                  government-issued certificate provided to MSMEs. It is a
                  12-digit unique identification number that helps in
                  recognizing your business as an MSME. It has replaced the
                  earlier Udyog Aadhar Memorandum Scheme.
                </p>

                <h2 className="text-2xl font-semibold mb-3">Who is it for?</h2>
                <p className="mb-4">
                  Whether you are a sole proprietor, a partnership firm, a Hindu
                  Undivided Family (HUF), or a company, this registration will
                  be helpful. All trading, manufacturing, and service MSMEs can
                  apply but there is a clearly defined criteria for each
                  category.
                </p>

                <table className="table-auto w-full mb-4 border-collapse">
                  <thead>
                    <tr className="">
                      <th className="p-2 border">MICRO ENTERPRISES</th>
                      <th className="p-2 border">SMALL ENTERPRISES</th>
                      <th className="p-2 border">MEDIUM ENTERPRISES</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="">
                      <td className="p-4 border">
                        Asset investment of Rs. 1 cr or less with an annual
                        turnover of less than Rs. 5 cr
                      </td>
                      <td className="p-4 border">
                        Asset investment of Rs. 10 cr or less with an annual
                        turnover of less than Rs. 50 cr.
                      </td>
                      <td className="p-4 border">
                        Asset investment of Rs. 50 cr or less with an annual
                        turnover of less than Rs. 250 cr
                      </td>
                    </tr>
                  </tbody>
                </table>

                <p className="mb-4">
                  <strong>Note:</strong> For enterprises already registered
                  under EM–Part-II or UAM, they need to re-register on the UDYAM
                  Registration portal.
                </p>

                <h2 className="text-2xl font-semibold mb-3">
                  A Simpler & Smarter Process
                </h2>
                <p className="mb-4">
                  This online, paperless, hassle-free registration process does
                  not require any documents except for your Aadhar card details.
                  The remaining data will be automatically captured as the
                  portal is completely integrated with the Income Tax and GSTIN
                  systems.
                </p>

                <ol className={style.listDisc}>
                  <li>
                    <strong>STEP 1:</strong> Visit the official UDYAM
                    Registration portal
                  </li>
                  <li>
                    <strong>STEP 2:</strong> Fill in the application form –
                    Name, Contact Details, Bank Details, Aadhar & PAN, and a bit
                    about your enterprise.
                  </li>
                  <li>
                    <strong>STEP 3:</strong> Submit the form, which will be
                    followed by an online verification through an OTP on your
                    registered mobile number.
                  </li>
                </ol>

                <p className="mb-4">
                  Verification Done! Certificate Received! This is as good as
                  having a business license or an official ID card, and the best
                  part is that there are NO FEES or NO RENEWAL required;
                  however, any change in your business will need to be updated
                  on the portal.
                </p>

                <h2 className="text-2xl font-semibold mb-3">What can it do?</h2>
                <ul className={style.listDecimal}>
                  <li>Credit at lower interest rates</li>
                  <li>
                    Collateral-free loans from banks and financial institutions
                  </li>
                  <li>Access to government tenders and schemes</li>
                  <li>Market development assistance</li>
                  <li>Business processes simplified</li>
                  <li>
                    Tax benefits, rebates, concessions and other financial aids
                  </li>
                  <li>Protection & Dispute Resolution</li>
                  <li>Incubation, mentorship, and other support</li>
                </ul>

                <h2 className="text-2xl font-semibold mb-3">
                  What to watch out for?
                </h2>
                <ol className={style.listDisc}>
                  <li>An enterprise can only have one UDYAM registration.</li>
                  <li>
                    Any changes in business details must be updated promptly on
                    the portal.
                  </li>
                  <li>
                    The information provided is subject to verification and
                    audit by the government.
                  </li>
                </ol>

                <p className="mb-4">
                  <strong>Our Take:</strong> This straightforward process can
                  significantly enhance business growth and opportunities.
                  Remember, UDYAM registration is not just a certificate; it is
                  a gateway to a brighter future for every MSME business.
                </p>

                <p className="mb-4">
                  So, have you registered your business with UDYAM registration?
                  If not, do it right now and start enjoying its benefits.
                </p>
              </div>
            </div>
            <div className="border p-4 lg:w-[25%] sm:mx-[2rem] mx-auto mt-2 sm:mt-0 w-[250px] sm:w-[40px]">
              <div className=" space-y-4 py-4 rounded-md inner-blog-box">
                <div className="text-lg font-bold border-b ">Recent Post</div>
                <div
                  onClick={() =>
                    router.push("/blog/gst-registration-process-benefits-india")
                  }
                  className="border-b cursor-pointer"
                >
                  The Significance of GST Registration in India
                </div>

                <div
                  onClick={() =>
                    router.push(
                      "/blog/msme-growth-digital-public-infrastructure"
                    )
                  }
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
