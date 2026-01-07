import React from "react";
import BackToTop from "@/src/components/BackToTop";
import banner from "@/src/assets/images/banner/bannerr1.jpeg";
import banner1 from "@/src/assets/images/banner/secondbanner.jpeg";
import banner2 from "@/src/assets/images/banner/bannerr3.jpeg";
// import NewsLetter from "@/src/components/newsLetter";


export const metadata = {
  title: "Privacy Policy - Ambit Finvest",
  description: "Learn about our privacy practices, data collection, usage, and security measures in our comprehensive privacy policy.",
  alternates: {
    canonical: "https://finvest.ambit.co/privacy-policy",
  },
};


const PrivacyPolicy = () => {
  const para1 =
    "Ambit Finvest Private Limited (“Ambit Finvest”/ “AFPL”) is committed to protecting the privacy of the personally-identifiable information that we collect from you as you use this Website/ Mobile Applications/software applications and/or communication channels including but not limited to E-mail, SMS, WhatsApp, Tele calling, etc. (collectively as 'Platforms') in order to facilitate and provide with the Services through the Platforms. The scope of our commitment is detailed in this privacy policy (the 'AFPL Privacy Policy'). By submitting information on the Platforms, you agree to our use of such information as described herein.";

  const para2 =
    "The Platforms are made available by Ambit Finvest, having its registered office at Ambit House, 449, Senapati Bapat Marg, Lower Parel, Mumbai - 400 013, Maharashtra, India, and its principal place of business located at Kanakia Wall Street - 5th floor, A 506-510, Andheri-Kurla Road, Andheri East, Mumbai-400093 through which Ambit Finvest shall provide their respective services to you.";

  const para3 =
    "The purpose of this AFPL Privacy Policy is to give you information on how Ambit Finvest collects, stores, uses, discloses, transfers and processes your Personal Information including “Sensitive Personal Information” such as;";

  const para4 =
    "Personal Information, means and includes, all information that can be linked to a specific individual or to identity of any individual, including but not limited to, name, address, mailing address, telephone number, email ID, bank account details including details linked to credit/debit payment instruments, information about your mobile phone, any details that may have been voluntarily provided by the customer, whether to Unique Identification Authority of India ('UIDAI'), Credit Information Bureau of India Limited ('CIBIL') or any other agency including any other Credit Information Companies.";

  const para5 =
    "Only with your express consent, we may access SMS, contacts and call logs in order to enable us to provide services which require access to such data for some of the services on Ambit Finvest’s Platforms and make the use of these and other services more seamless for you. Information obtained with consent from your mobile device may include information like device location, device information (including storage, model, installed apps, Wi-Fi, mobile network) transactional and promotional SMS, communication information including contacts, call logs or any other information as we may collect in the process.";

  const para6 =
    "AFPL use personal information to provide you with loan you explicitly requested for, to resolve disputes, troubleshoot concerns, help promote safe services, assess your interest in our services, inform you about offers, products, services, updates, customize your experience, detect and protect us against errors, fraud and other criminal activity, enforce our terms and conditions, etc. AFPL may also use your personal information to communicate to you various information and/or offers regarding existing products and services and/or various services/facilities which Ambit Finvest or its group companies may, from time to time, launch. AFPL may occasionally ask you to complete optional online surveys. These surveys may ask you for contact information and demographic information (like pincode, age, gender, etc.). We use this data to customize your experience at Ambit Finvest. The information collected shall be used for the purpose for which it has been collected.";

  const para7 =
    "A 'cookie' is a small piece of information stored by a web server on a web browser so it can be later read back from that browser. Ambit Finvest uses cookies and tracking technology depending on the features offered. No personal information/ data/details will be collected via cookies and other tracking technology; however, if you previously provided personally identifiable information, cookies may be tied to such information. Aggregate cookie and tracking information may be shared with third parties.";

  const para8 = "";

  const para9 = "";

  const sliderImages = [
    {
      image: banner,
      heading1: "Achieve Your Milestones",
      heading2: "with Our Business Loans",
    },
    {
      image: banner1,
      heading1: "Scale Up Your Business",
      heading2: "Amplify Your Profit",
    },
    {
      image: banner2,
      heading1: "Scale Up Your Business",
      heading2: "Amplify Your Profit",
    },
  ];

  return (
    <div>
      <BackToTop />
      {/* <HeroSection sliderImages={sliderImages} /> */}
      <div className="w-full mx-auto pb-12 md:pt-[125px] pt-[120px]">
        <div className="container mx-auto flex flex-col space-y-4 px-4 md:px-6 text-justify">
          <div className="space-y-2 text-center">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
              Privacy Policy
            </h2>
            {/* <p className="mx-auto max-w-[700px] text-gray-500 md:text-xl/relaxed dark:text-gray-400">
              This Privacy Policy describes how your personal information is
              collected, used, and shared when you visit or make a purchase from
              shadcn.com (the “Site”).
            </p> */}
          </div>
          <div className="space-y-8">
            <div className="space-y-4">
              <h3 className="text-2xl font-bold">INTRODUCTION</h3>
              <div className="text-gray-500  dark:text-gray-400">
                {para1}
                <p>{para2}</p>
                <p>{para3}</p>
                <p>
                  1. Name, date of birth, gender, telephone number, residential
                  / correspondence address, marital status, email address or;
                </p>
                <p>2. Aadhaar, PAN, KYC Status, Signature and Photograph;</p>{" "}
              </div>
            </div>
            <div className="space-y-4">
              <h3 className="text-2xl font-bold">
                NO DISCLOSURE OF PERSONALLY-IDENTIFIABLE INFORMATION TO THIRD
                PARTIES
              </h3>
              <div className="text-gray-500  dark:text-gray-400">
                <p>{para4}</p>
                <p>{para5}</p>
                <p>{para6}</p>
              </div>
            </div>
            <div className="space-y-4">
              <h3 className="text-2xl font-bold">COOKIES</h3>
              <p className="text-gray-500  dark:text-gray-400">{para7}</p>
            </div>
            <div className="space-y-4">
              <h3 className="text-2xl font-bold">
                CHANGES TO THIS PRIVACY POLICY
              </h3>
              <p className="text-gray-500 dark:text-gray-400">
                Due to changes in legislation or enhancements to functionality
                and content on the Platforms, Ambit Finvest may make changes or
                update this AFPL Privacy Policy or any other of our
                policies/practices at any time without giving any prior
                notification; hence, you are requested to review the AFPL
                Privacy Policy periodically, to make sure that you are aware of
                any such changes. This AFPL Privacy Policy shall apply uniformly
                to Ambit Finvest Platforms or any other media used by Ambit
                Finvest for its services. Any changes or updates will be
                effective immediately upon posting the same on our web site at
                https://finvest.ambit.co
              </p>
            </div>
            <div className="space-y-4">
              <h3 className="text-2xl font-bold">CONSENT</h3>
              <p className="text-gray-500  dark:text-gray-400">
                You consent to: the collection and use of the information you
                disclose to Ambit Finvest in accordance with this AFPL Privacy
                Policy, including but not limited to your consent for sharing
                your information as per this AFPL Privacy Policy; disclose all
                the information and data furnished by you to receive information
                from Central KYC Registry/third parties including but not
                limited to vendors, outsourcing agencies, business
                correspondents, co-lenders, business affiliates etc. for
                analyzing, processing, report generation, storing, record
                keeping or to various credit information companies/ credit
                bureaus e.g. Credit Information Bureau (India) Ltd (CIBIL), or
                to information utilities under the Insolvency and Bankruptcy
                Code 2016 through physical or SMS or Email or any other mode;
                receiving communication and/or offers, through any or all
                channels including but not limited to SMS, WhatsApp, E-mail,
                Tele-calling, Letters etc. regarding existing products and
                services of AFPL and/or various services/facilities which Ambit
                Finvest or its group companies may launch from time to time.
              </p>
            </div>
            <div className="space-y-4">
              <h3 className="text-2xl font-bold">DISCLAIMER</h3>
              <p className="text-gray-500 dark:text-gray-400">
                Kindly note that Ambit Finvest does not collect personal
                information about individuals except when such individuals
                specifically provide such information on a voluntary basis. Upon
                such voluntary disclosure of personal information, we may
                further verify, collate or receive information about you from
                publicly and commercially available sources (as permitted by
                law), which we may combine with other information we receive
                from you. AFPL may also receive information about you from
                third-party social networking services if you are already
                connected with those services. Ambit Finvest shall, at all
                times, ensure to implement reasonable security practices and
                procedures (such as managerial, operational, physical and
                technical) for the purpose of protection and safeguarding of
                your personal data and information as the same is of vital
                importance to Ambit Finvest. At Ambit Finvest, we are strongly
                committed to protecting the personal and financial information
                that you submit to us. Personal information of individual users
                will not be sold or otherwise transferred to unaffiliated third
                parties without your approval at the time of collection.
                However, please note that although AFPL take reasonable steps to
                protect your information, no Platforms, internet transmission,
                computer system or wireless connection is completely secure.
              </p>
            </div>
            <div className="space-y-4">
              <h3 className="text-2xl font-bold">NO CONTRACTUAL OBLIGATION</h3>
              <p className="text-gray-500 dark:text-gray-400">
                Please note that this AFPL Privacy Policy does not create any
                contractual or other legal rights in or on behalf of any party,
                nor is it intended to do so.
              </p>
            </div>
          </div>
        </div>
      </div>
      {/* <NewsLetter /> */}
    </div>
  );
};

export default PrivacyPolicy;
