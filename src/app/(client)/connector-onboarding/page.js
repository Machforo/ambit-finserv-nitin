import React from "react";
import Head from "next/head";
import ConnectorOnboaring from "./connector_onboarding";

export const metadata = {
  title: "Connector Onboarding: Join Our Loan Referral Program & Earn",
  description:
    "Become a Connector with Ambit Finvest and earn by referring business loans. Easy onboarding process, attractive payouts, and dedicated support. Sign up today!",
  keywords:
    "connector onboarding, loan connector, business loan referrals, financial services affiliate program, earn money referring loans, loan affiliate program, financial lead generation, freelance financial work, business consultant referral programs",
  alternates: {
    canonical: "https://finvest.ambit.co/connector_onboarding",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title:
      "Connector Onboarding: Earn by Referring Business Loans | Ambit Finvest",
    description:
      "Join our loan referral program as a Connector and earn competitive rewards by referring businesses in need of financing. Simple onboarding, dedicated support, and attractive payouts await. Sign up now!",
    images: [
      {
        url: "https://finvest.ambit.co/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fconnector-mobile.f955e9f4.JPG&w=3840&q=75",
        width: 1200,
        height: 630,
        alt: "connector onboarding",
      },
    ],
  },
  twitter: {
    card: "Connector Onboarding: Earn by Referring Business Loans",
    title: "Connector Onboarding: Earn by Referring Business Loans",
    description:
      "Become a Connector and earn by referring business loans. Easy onboarding, attractive payouts, and dedicated support. Sign up today!",
    images: [
      "https://finvest.ambit.co/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fconnector-mobile.f955e9f4.JPG&w=3840&q=75",
    ],
  },
  schema: {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "url": "https://finvest.ambit.co/connector-onboarding",
    "name": "Connector Onboarding: Join Our Loan Referral Program & Earn",
    "description": "Become a Connector and earn by referring business loans. Easy onboarding process, attractive payouts, and dedicated support. Sign up today!",
    "keywords": "connector onboarding, loan connector, business loan referrals, financial services affiliate program, earn money referring loans, loan affiliate program, financial lead generation, freelance financial work, financial consultant opportunities, small business consultant program, passive income opportunity, work from home financial jobs, online loan referral program, high commission loan referral program, best payouts for loan referrals, supportive loan partner program, freelance financial opportunities, financial jobs for consultants, business consultant referral programs",
    "image": {
      "@type": "ImageObject",
      "url": "https://finvest.ambit.co/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fconnector-mobile.f955e9f4.JPG&w=3840&q=75",
      "width": 3840,
      "height": 2160
    },
    "mainEntity": {
      "@type": "Program",
      "name": "Ambit Finvest Connector Program",
      "description": "Earn competitive rewards by referring businesses in need of loans to Ambit Finvest. Simple onboarding, dedicated support, and attractive payouts await.",
      "provider": {
        "@type": "Organization",
        "name": "Ambit Finvest",
        "url": "https://finvest.ambit.co/"
      },
      "offers": {
        "@type": "Offer",
        "description": "Earn attractive payouts for every successful loan disbursement resulting from your referrals.",
        "availability": "https://schema.org/InStock",
        "priceCurrency": "INR",
        "url": "https://finvest.ambit.co/connector-onboarding"
      }
    }
  }
};

const page = () => {
  return (
    <>
      <Head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(metadata.schema) }}
        />
      </Head>
      <ConnectorOnboaring />
    </>
  );
};

export default page;
