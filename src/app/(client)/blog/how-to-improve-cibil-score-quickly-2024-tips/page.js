import React from 'react'
// Removed "import Script" because we should use a standard HTML script tag for JSON-LD
import CIBIL from './how-to-improve-cibil-score-quickly-2024-tips'

export const metadata = {
  title: "CIBIL Score: Importance, Ranges & How to Improve 2025",
  description: "Learn the importance of CIBIL score, its ranges, and 5 key tips to boost your credit for better loan approvals and rates!",
  keywords:
  "cibil score, what cibil score, how cibil score increase, what cibil score is good, how much cibil score is good, how cibil score works, how often cibil score is updated, why cibil score is low, why cibil score is important, what cibil score is good for loan",
  alternates: {
    canonical: "https://finvest.ambit.co/blog/how-to-improve-cibil-score-quickly-2024-tips",
  },
  openGraph: {
    title: "CIBIL Score: Importance, Ranges & 5 Tips to Boost Your Credit Score",
    description:
      "Understand CIBIL score ranges and get 5 essential tips to boost your credit for better loans and financial growth!",
  },
};

const page = () => {
  
  // We combine both schemas into one "graph".
  // This tells Google the FAQ is part of this Article.
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "mainEntityOfPage": {
          "@type": "WebPage",
          "@id": "https://finvest.ambit.co/blog/how-to-improve-cibil-score-quickly-2024-tips"
        },
        "headline": "CIBIL Score: Importance, Ranges, and 5 Essential Tips to Boost Your Credit",
        "description": "Learn the importance of CIBIL score, its ranges, and 5 key tips to boost your credit for better loan approvals and rates!",
        "image": "https://finvest.ambit.co/_next/static/media/cibil.4087badf.png",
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
            "url": "https://finvest.ambit.co/_next/static/media/logo.166a9686.svg"
          }
        },
        "datePublished": "2024-09-02"
      },
      {
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "What is a CIBIL Score and why is it important?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "The CIBIL score is a 300–900 number that reflects your credit-worthiness in India. It's used by lenders to evaluate your loan or credit-card applications."
            }
          },
          {
            "@type": "Question",
            "name": "What credit-score range is considered good or excellent?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "A CIBIL score of 750–900 is classed as 'Excellent', offering the best chances for approval at favourable terms."
            }
          },
          {
            "@type": "Question",
            "name": "How can I check and correct errors in my CIBIL report?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Regularly review your CIBIL report for inaccuracies (e.g., incorrect balances or duplicate entries) and raise a dispute with the bureau to get them fixed."
            }
          },
          {
            "@type": "Question",
            "name": "What are the key steps to improve my CIBIL score quickly?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Clear outstanding debts, pay all bills on time, keep credit-utilisation under about 30%, avoid opening many new accounts, and monitor your credit report consistently."
            }
          },
          {
            "@type": "Question",
            "name": "How soon can I expect my CIBIL score to improve after making changes?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "While some improvement can show in a few months, meaningful gains typically take 6-12 months of consistent positive behaviour (e.g., timely payments, low utilisation)."
            }
          }
        ]
      }
    ]
  };

  return (
    <>
      <CIBIL/>

      {/* Changed from Next.js <Script> to standard HTML <script> */}
      {/* This ensures the JSON-LD is rendered server-side and readable by Google immediately */}
      <section>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </section>
    </>
  )
}

export default page;