import React from "react";
import banner from "@/src/assets/images/p.png";
import HeroSection from "@/src/components/heroSection";
import BackToTop from "@/src/components/BackToTop";
import LoanCompontCard from "@/src/components/loanComponentCard";
// Removed "import Script" to ensure Server-Side Rendering of Schema

export const metadata = {
  title: "Unsecured Business Loans up to ₹50 Lakhs | Apply Now",
  description:
    "Get unsecured business loans up to ₹50 Lakhs with no collateral. Enjoy attractive interest rates, quick processing, and minimal documentation. Apply today!",
  keywords:
    "udyam loan apply online, udyam loans, unsecured business loans, unsecured business loan nbfc, unsecured business loan interest rate, unsecured business loan india, unsecured business loan online, unsecured loans for small business, business loan without collateral, unsecured finance, business loans without collateral",
  alternates: {
    canonical: "https://finvest.ambit.co/unsecured-business-loan",
  },
  openGraph: {
    title: "Apply Udyam Loan Online | Unsecured Loans up to ₹50 Lakh",
    description:
      "Apply for an Udyam loan online through Ambit Finvest. Get unsecured business loans up to ₹50 lakh with minimal documentation and quick processing.",
    keywords:
      "udyam loan apply online, udyam loans, unsecured business loans, unsecured business loan nbfc, unsecured business loan interest rate, unsecured business loan india, unsecured business loan online, unsecured loans for small business, business loan without collateral, unsecured finance, business loans without collateral",
    url: "https://finvest.ambit.co/unsecured-business-loan",
    siteName: "Ambit Finvest",
  },
};

const Loan = () => {
  const sliderImages = [
    {
      image: banner,
      alt: "Smiling female small business owner in a shop, representing unsecured business loans in India, business loan without collateral (Udyam Loan) by Ambit Finvest",
      heading1: "Business Growth Made Easy with",
      heading2: "Our Unsecured Business Loan",
      text1: "Quick",
      text2: "Affordable",
      text3: "No Collateral Required",
    },
  ];

  // Merged Schema using @graph
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "What is an unsecured business loan?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "An unsecured business loan is a loan provided without the need for collateral. It is based primarily on the borrower’s creditworthiness and financial situation."
            }
          },
          {
            "@type": "Question",
            "name": "How does a business loan without collateral work?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "In a loan without collateral, lenders evaluate your business financials, credit score, and repayment capacity. Since no assets are pledged, interest rates are usually higher to offset the lender's risk."
            }
          },
          {
            "@type": "Question",
            "name": "What are the eligibility criteria for an unsecured business loan?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Eligibility varies by lender, but generally, businesses need a good credit score, stable revenue, and operational history of 1-3 years or more than 3 years. Startups may find it harder to qualify without collateral."
            }
          },
          {
            "@type": "Question",
            "name": "What documents are required to apply for an unsecured business loan?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Common documents include financial statements, bank account details, income tax returns, business registration proof, and identity/address proof of the owner."
            }
          },
          {
            "@type": "Question",
            "name": "Are there any prepayment charges for unsecured business loans?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Many lenders charge a prepayment fee, typically between 2% to 5% of the loan amount that is outstanding. It's best to check with your lender."
            }
          }
        ]
      },
      {
        "@type": "LocalBusiness",
        "name": "finvest.ambit",
        "image": "https://finvest.ambit.co/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fmain-ambit.2d6d9591.png&w=1200&q=75",
        "@id": "",
        "url": "https://finvest.ambit.co/unsecured-business-loan",
        "telephone": "9115998000",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "Kanakia Wall Street - 5th floor, A 506-510, Andheri-Kurla Road, Andheri East, Mumbai-400093",
          "addressLocality": "Andheri East",
          "postalCode": "400093",
          "addressCountry": "IN"
        }
      },
      {
        "@type": "FinancialService",
        "name": "finvest.ambit",
        "image": "https://finvest.ambit.co/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fmain-ambit.2d6d9591.png&w=1200&q=75",
        "@id": "",
        "url": "https://finvest.ambit.co/unsecured-business-loan",
        "telephone": "9115998000",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "Kanakia Wall Street - 5th floor, A 506-510, Andheri-Kurla Road, Andheri East, Mumbai-400093",
          "addressLocality": "Andheri East",
          "postalCode": "400093",
          "addressCountry": "IN"
        }
      }
    ]
  };

  return (
    <>
      {/* Standard HTML Script tag used here to ensure the Schema is present in the initial HTML document */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <HeroSection sliderImages={sliderImages} link="/apply/unsecured-business-loan" />
      <LoanCompontCard />
      <BackToTop />
    </>
  );
};

export default Loan;