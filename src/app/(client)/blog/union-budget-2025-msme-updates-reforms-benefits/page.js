import React from "react";
// Removed "import Script" - using standard HTML script for Schema is better for SEO
import Budget from "./union-budget-2025-msme-updates-reforms-benefits";

export const metadata = {
  title: "Union Budget 2025-26: Empowering Indian MSMEs for Greater Growth",
  description:
    "Explore the transformative changes for MSMEs in the Union Budget 2025-26. Learn about new classifications, enhanced credit access, and tax reforms aimed at boosting India's small businesses.",
  keywords:
    "Budget 2025, MSME in India, New MSME classification, Credit for MSMEs, Union Budget 2025-26",
  alternates: {
    canonical:
      "https://finvest.ambit.co/blog/union-budget-2025-msme-updates-reforms-benefits",
  },
  openGraph: {
    title: "Union Budget 2025-26: Empowering Indian MSMEs for Greater Growth",
    description:
      "Explore the transformative changes for MSMEs in the Union Budget 2025-26. Learn about new classifications, enhanced credit access, and tax reforms aimed at boosting India's small businesses.",
    url: "https://finvest.ambit.co/blog/union-budget-2025-msme-updates-reforms-benefits",
    siteName: "Ambit Finvest",
    images: [
      {
        url: "https://ambittestbuckets.s3.ap-south-1.amazonaws.com/images/1738668863638.jpeg",
        width: 1200,
        height: 630,
        alt: "Union Budget 2025 MSME Reforms",
      },
    ],
  },
  twitter: {
    card: "Union Budget 2025-26: Empowering Indian MSMEs for Greater Growth",
    title: "Union Budget 2025-26: Empowering Indian MSMEs for Greater Growth",
    description:
      "Explore the transformative changes for MSMEs in the Union Budget 2025-26. Learn about new classifications, enhanced credit access, and tax reforms aimed at boosting India's small businesses.",
    images: ["https://ambittestbuckets.s3.ap-south-1.amazonaws.com/images/1738668863638.jpeg"],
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
          "@id": "https://finvest.ambit.co/blog/union-budget-2025-msme-updates-reforms-benefits"
        },
        "headline": "Union Budget 2025-26: MSMEs Set to Soar",
        "description": "Explore the transformative changes for MSMEs in the Union Budget 2025-26. Learn about new classifications, enhanced credit access, and tax reforms aimed at boosting India's small businesses.",
        "image": "https://finvest.ambit.co/_next/static/media/budget-2025.9f4c0d3c.jpg",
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
        "datePublished": "2025-02-02"
      },
      {
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "What is the new classification of MSME?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "The Union Budget 2025-26 has increased MSME investment limits by 2.5 times and turnover thresholds have been doubled. For example, The investment limit for micro-enterprises is now ₹2.5 crore, and the turnover limit is ₹10 crore. The investment limit for small-enterprises is now ₹25 crore, and the turnover limit is ₹100 crore. The investment limit for medium-enterprises is now ₹125 crore, and the turnover limit is ₹500 crore. This would ensure that the benefits under MSME schemes would now be available for a larger number of companies. This would also support a smoother transition for growing businesses."
            }
          },
          {
            "@type": "Question",
            "name": "What is the new credit guarantee cover for micro and small enterprises in India?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "The credit guarantee cover for micro and small enterprises under the Credit Guarantee Fund Trust for Micro and Small Enterprises (CGTMSE) has been enhanced from ₹5 crore to ₹10 crore, aiming to unlock an additional ₹1.5 lakh crore in credit over the next five years."
            }
          },
          {
            "@type": "Question",
            "name": "What initiative was announced for micro-enterprises in terms of credit access?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Customized credit cards with a ₹5 lakh limit for micro-enterprises registered on the Udyam portal will be introduced, with plans to issue 10 lakh such cards in the first year. This would enable easy and instant access to working capital for micro-enterprises."
            }
          },
          {
            "@type": "Question",
            "name": "What new financial support was announced for startups in the Union Budget 2025?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "A new Fund of Funds with a government contribution of ₹10,000 crore was set up to support startups, adding to the existing fund of ₹10,000 crore which has attracted investment commitments of over ₹91,000 crore. This would provide the much needed boost to growth capital for the Start-ups and MSME ecosystem."
            }
          },
          {
            "@type": "Question",
            "name": "What are the government's initiatives for women entrepreneurs in MSMEs?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "A new scheme will provide term loans up to ₹2 crore to 5 lakh first-time women, Scheduled Castes, and Scheduled Tribes entrepreneurs over the next five years, including online capacity building for entrepreneurship and managerial skills."
            }
          },
          {
            "@type": "Question",
            "name": "What support was announced for MSME exporters in the Union Budget 2025?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "A new term loan scheme has been announced for offering up to ₹20 crore to MSME exporters. This will strengthen their global competitiveness and expand India's footprint in international trade."
            }
          }
        ]
      }
    ]
  };

  return (
    <>
      <Budget />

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