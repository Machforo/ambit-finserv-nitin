import React from "react";
import banner from "@/src/assets/images/par.png";
import HeroSection from "@/src/components/heroSection";
import VyaparLoanComponentCard from "@/src/components/vyaparLoanComponentCard";
import BackToTop from "@/src/components/BackToTop";
// Removed "import Script" to ensure Server-Side Rendering of Schema

export const metadata = {
  title: "Secured Business Loan Up To 3 Crore | Apply Online",
  description:
    "Secure your business’s future with loans up to ₹3 Crores from Ambit Finvest. Enjoy quick processing, maximum loan against property, and flexible repayment up to 15 years.",
  keywords:
    "secured business loans, secured business loans in India, secured loans for business, business loans secured against property, business loans secured against assets, secured commercial loan rates, secured and unsecured business loans",
  alternates: {
    canonical: "https://finvest.ambit.co/secured-business-loan",
  },
  openGraph: {
    title: "Secured Business Loan Up To 3 Crore | Apply Online",
    description:
      "Secure your business’s future with loans up to ₹3 Crores from Ambit Finvest. Enjoy quick processing, maximum loan against property, and flexible repayment up to 15 years.",
    keywords:
      "secured business loans, secured business loans in India, secured loans for business, business loans secured against property, business loans secured against assets, secured commercial loan rates, secured and unsecured business loans",
    url: "https://finvest.ambit.co/secured-business-loan",
    siteName: "Ambit Finvest",
  },
};

const LoanPage = () => {
  const sliderImages = [
    {
      image: banner,
      alt: "Flexible secured commercial loan rates",
      title: "Discover flexible secured commercial loan rates",
      heading1: "Fuel Your Business Growth",
      heading2: "with Our Secured Business Loan",
      text1: "Quick",
      text2: "Affordable",
      text3: "Collateral-Based Loan",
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
            "name": "What is a secured business loan?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "It is a business loan against property, where you pledge an asset as collateral. If you default, the lender can take the collateral to recover the loan."
            }
          },
          {
            "@type": "Question",
            "name": "How does a secured business loan work?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "The borrower gives collateral, such as property or equipment, to secure the loan. Then the lender assesses the value of the collateral and approves the secured loan for business based on this, often offering a lower interest rate due to reduced risk."
            }
          },
          {
            "@type": "Question",
            "name": "Who is eligible for a secured business loan?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Typically, established businesses with valuable assets to pledge are eligible. Startups may also be eligible if they have assets to offer as collateral."
            }
          },
          {
            "@type": "Question",
            "name": "What types of collateral can be used for a secured business loan?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Common collateral includes real estate, equipment, inventory, vehicles, and other business assets. In some cases, personal assets, houses, flats, lands, etc. can also be used."
            }
          },
          {
            "@type": "Question",
            "name": "What is the typical interest rate for a secured business loan?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Interest rates vary based on the lender, collateral, and borrower’s credit score but generally range from 8% to 15% annually in India."
            }
          }
        ]
      },
      {
        "@type": "LocalBusiness",
        "name": "finvest.ambit",
        "image": "https://finvest.ambit.co/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fmain-ambit.2d6d9591.png&w=1200&q=75",
        "@id": "",
        "url": "https://finvest.ambit.co/secured-business-loan",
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
        "url": "https://finvest.ambit.co/secured-business-loan",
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

      <BackToTop />
      <HeroSection
        sliderImages={sliderImages}
        link="/apply/secured-business-loan"
      />
      <VyaparLoanComponentCard />
    </>
  );
};

export default LoanPage;