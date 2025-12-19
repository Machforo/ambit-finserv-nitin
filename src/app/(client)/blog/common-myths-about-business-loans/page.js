import React from "react";
// Removed "import Script" - using standard HTML script for Schema is better for SEO
import CommonMythsAboutBusinessLoans from "./common-myths-about-business-loans";

export const metadata = {
  title: "7 Common Myths About Business Loans Every Indian Entrepreneur Should Know",
  description:
    "Debunk common myths about business loans in India. Learn the truth about MSME loan myths, business loan misconceptions, and facts vs myths about business loans for entrepreneurs.",
  keywords:
    "myths about business loans, business loan misconceptions, MSME loan myths, facts vs myths business loans, business loan myths debunked, Indian entrepreneurs business loans",
  alternates: {
    canonical:
      "https://finvest.ambit.co/blog/common-myths-about-business-loans",
  },
  openGraph: {
    title: "7 Common Myths About Business Loans Every Indian Entrepreneur Should Know",
    description:
      "Debunk common myths about business loans in India. Learn the truth about MSME loan myths, business loan misconceptions, and facts vs myths about business loans for entrepreneurs.",
    url: "https://finvest.ambit.co/blog/common-myths-about-business-loans",
    siteName: "Ambit Finvest",
    images: [
      {
        url: "https://finvest.ambit.co/_next/static/media/illus.94cc855a.png",
        width: 1200,
        height: 630,
        alt: "7 Common Myths About Business Loans",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "7 Common Myths About Business Loans Every Indian Entrepreneur Should Know",
    description:
      "Debunk common myths about business loans in India. Learn the truth about MSME loan myths, business loan misconceptions, and facts vs myths about business loans for entrepreneurs.",
    images: ["https://finvest.ambit.co/_next/static/media/illus.94cc855a.png"],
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
          "@id": "https://finvest.ambit.co/blog/common-myths-about-business-loans"
        },
        "headline": "7 Common Myths About Business Loans Every Indian Entrepreneur Should Know",
        "description": "Debunk common myths about business loans in India. Learn the truth about MSME loan myths, business loan misconceptions, and facts vs myths about business loans for entrepreneurs.",
        "image": "https://finvest.ambit.co/_next/static/media/illus.94cc855a.png",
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
        "datePublished": "2025-02-10"
      },
      {
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "Are business loans only for large corporations?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "No, business loans in India are accessible to MSMEs, startups, and individual entrepreneurs, with government schemes like MUDRA and Stand-Up India specifically empowering small enterprises."
            }
          },
          {
            "@type": "Question",
            "name": "Is a perfect credit score absolutely necessary to get a business loan?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "While a good credit score is an advantage, it's not the only factor. Lenders also consider business cash flow, repayment history, and growth potential. Businesses with less-than-perfect scores can still secure loans, especially under MSME-friendly schemes."
            }
          },
          {
            "@type": "Question",
            "name": "Are business loan processes lengthy and complicated?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Not anymore. Thanks to fintech innovations and digital platforms, loan applications and approvals have become quicker, with many lenders offering online applications and faster disbursals."
            }
          },
          {
            "@type": "Question",
            "name": "Is collateral always mandatory for business loans?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "No, collateral is not always mandatory. While secured business loans require collateral, unsecured business loans are available from NBFCs and fintech platforms, often with minimal documentation."
            }
          },
          {
            "@type": "Question",
            "name": "Are business loans only for working capital needs?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "This is a misconception. Business loans are versatile and can be used for various purposes, including purchasing inventory, expanding premises, upgrading technology, buying machinery, and investing in new ventures."
            }
          },
          {
            "@type": "Question",
            "name": "Are banks the only providers of business loans?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Traditionally, banks were the primary source, but now NBFCs, fintech companies, and government programs also offer a wide range of business loan options, often with faster approvals and flexible eligibility."
            }
          },
          {
            "@type": "Question",
            "name": "Can small businesses apply for large business loans?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes, the size of a business does not solely determine its funding potential. Lenders evaluate repayment capacity, cash flow stability, and the strength of the business plan when sanctioning large loans for SMEs."
            }
          }
        ]
      }
    ]
  };

  return (
    <>
      <CommonMythsAboutBusinessLoans />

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