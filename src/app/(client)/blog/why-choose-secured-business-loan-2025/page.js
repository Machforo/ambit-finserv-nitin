import React from "react";
// Using standard HTML script for Schema for better SEO rendering
import SecuredBusinessLoan from "./why-choose-secured-business-loan-2025";

export const metadata = {
  title: "Why Choose a Secured Business Loan in 2025 | Ambit Finvest",
  description:
    "Discover why secured business loans are the smarter choice in 2025. Enjoy lower interest rates, higher loan amounts, tax benefits, and easier approvals.",
  keywords:
    "secured business loan, secured business loan benefits, secured loan advantages, business loan with collateral, secured loan interest rates, secured business loan 2025",
  alternates: {
    canonical:
      "https://finvest.ambit.co/blog/why-choose-secured-business-loan-2025",
  },
  openGraph: {
    title: "Why Choose a Secured Business Loan in 2025 | Ambit Finvest",
    description:
      "Discover why secured business loans are the smarter choice in 2025. Enjoy lower interest rates, higher loan amounts, tax benefits, and easier approvals.",
    url: "https://finvest.ambit.co/blog/why-choose-secured-business-loan-2025",
    siteName: "Ambit Finvest",
    images: [
      {
        url: "https://finvest.ambit.co/_next/static/media/Secured-Business-loan.a938dc41.png",
        width: 1200,
        height: 630,
        alt: "Why Choose a Secured Business Loan in 2025",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Why Choose a Secured Business Loan in 2025 | Ambit Finvest",
    description:
      "Discover why secured business loans are the smarter choice in 2025. Enjoy lower interest rates, higher loan amounts, tax benefits, and easier approvals.",
    images: ["https://finvest.ambit.co/_next/static/media/Secured-Business-loan.a938dc41.png"],
  },
};

const Page = () => {
  // Merged Schema using @graph for better structure and Google detection
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "mainEntityOfPage": {
          "@type": "WebPage",
          "@id": "https://finvest.ambit.co/blog/why-choose-secured-business-loan-2025"
        },
        "headline": "Why Should You Choose a Secured Business Loan in 2025",
        "description": "Discover why secured business loans are the smarter choice in 2025. Enjoy lower interest rates, higher loan amounts, tax benefits, and easier approvals.",
        "image": "https://finvest.ambit.co/_next/static/media/Secured-Business-loan.a938dc41.png",
        "author": {
          "@type": "Organization",
          "name": "Ambit Finvest",
          "url": "https://finvest.ambit.co/"
        },
        "publisher": {
          "@type": "Organization",
          "name": "Ambit Finvest",
          "logo": {
            "@type": "ImageObject",
            "url": "https://finvest.ambit.co/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fmain-ambit.2d6d9591.png&w=1200&q=75"
          }
        },
        "datePublished": "2025-01-20" // Updated to reflect content year
      },
      {
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "What is a secured business loan?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "A secured business loan is a loan where the borrower pledges property, machinery, equipment against the loan amount."
            }
          },
          {
            "@type": "Question",
            "name": "Why would you want a secured business loan?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Secured loans offer affordable financing, easier approval, longer repayment periods, and tax benefits, making them ideal for growth-focused businesses."
            }
          },
          {
            "@type": "Question",
            "name": "What is the purpose of secured lending?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Secured lending helps businesses access larger funds at lower costs, reducing lender risk while enabling SMEs to scale operations."
            }
          },
          {
            "@type": "Question",
            "name": "What are 3 characteristics of a secured business loan?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "It requires collateral (property, inventory, or deposits); It offers lower interest rates than unsecured loans; It offers longer repayment tenures for flexibility."
            }
          }
        ]
      }
    ]
  };

  return (
    <>
      <SecuredBusinessLoan />

      {/* Standard HTML Script tag ensures server-side rendering of Schema */}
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