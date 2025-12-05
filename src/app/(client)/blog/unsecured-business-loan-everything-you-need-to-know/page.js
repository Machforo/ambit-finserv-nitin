import React from "react";
// Removed "import Script" to ensure Server-Side Rendering of Schema
import BusinessLoans from "./unsecured-business-loan-everything-you-need-to-know";

export const metadata = {
  title: "Unsecured Business Loan: What It Is, Eligibility, Benefits",
  description:
    "Unsecured business loan —what they are, eligibility criteria, key benefits, and more. Discover how they can help your business grow with quick, collateral-free funding.",
  keywords:
    "unsecured business funding, unsecured company loans, unsecured loan business loan, unsecured business loan nbfc, unsecured business loan for msme, msme unsecured loan, what is the unsecured business loan",
  alternates: {
    canonical:
      "https://finvest.ambit.co/blog/unsecured-business-loan-everything-you-need-to-know",
  },
  openGraph: {
    title: "Unsecured Business Loans Explained: Eligibility, Benefits, and Key Insights",
    description:
      "Discover the essentials of unsecured business loans, including eligibility, advantages, and more. Explore how collateral-free funding can empower your business to grow faster.",
  },
};

const Page = () => {
  // Merged Schema using @graph for better Google detection
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "mainEntityOfPage": {
          "@type": "WebPage",
          "@id": "https://finvest.ambit.co/blog/unsecured-business-loan-everything-you-need-to-know"
        },
        "headline": "Unsecured Business Loans in India - A Complete Guide for MSMEs",
        "description": "Unsecured business loan —what they are, eligibility criteria, key benefits, and more. Discover how they can help your business grow with quick, collateral-free funding.",
        "image": "https://finvest.ambit.co/_next/static/media/unsec.d44a32de.jpg",
        "author": {
          "@type": "Organization",
          "name": "AmbitFinvest",
          "url": "https://finvest.ambit.co/"
        },
        "publisher": {
          "@type": "Organization",
          "name": "AmbitFinvest",
          "logo": {
            "@type": "ImageObject",
            "url": "https://finvest.ambit.co/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fmain-ambit.2d6d9591.png&w=1200&q=75"
          }
        },
        "datePublished": "2024-09-06"
      },
      {
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "What is an unsecured business loan?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "An unsecured business loan is a type of funding that does not require collateral, relying instead on the borrower's creditworthiness."
            }
          },
          {
            "@type": "Question",
            "name": "What is the age limit for an unsecured business loan?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "There is no fixed age limit, but businesses typically need to operate for at least one year to qualify."
            }
          },
          {
            "@type": "Question",
            "name": "What is the risk of an unsecured loan?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "The primary risks include higher interest rates and shorter repayment terms, which may affect cash flow."
            }
          },
          {
            "@type": "Question",
            "name": "How much unsecured loan can I get for my business?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Loan amounts vary, generally ranging from ₹1 lakh to ₹50 lakh, depending on the lender and the borrower's financial profile."
            }
          },
          {
            "@type": "Question",
            "name": "Are unsecured loans suitable for MSMEs?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes, they are an excellent option for MSMEs needing quick and flexible funding without risking assets."
            }
          }
        ]
      }
    ]
  };

  return (
    <>
      <BusinessLoans />

      {/* Standard HTML Script tag used here to ensure the Schema is present in the initial HTML document */}
      <section>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </section>
    </>
  );
};

export default Page;