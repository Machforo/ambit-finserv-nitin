import React from "react";
// Removed "import Script" - using standard HTML script for Schema is better for SEO
import BusinessLoans from "./types-of-business-loans-in-india";

export const metadata = {
  title: "Business Loan Types in India: 8 Options for Every Stage",
  description:
    "Discover the top business loan types in India, including term loans, working capital, and government-backed options, to fuel growth and streamline operations.",
  keywords:
    "Business loans in India, Types of business loans, Business loan options India, Business financing India, Term loan India, Working capital loans India, Government business loans India, SME loans India, Business loan types, Business loans for startups, Equipment finance loans India, Loans against property India, Cash credit loans India, Overdraft facility business loans, business loans types, different types of business loans, types of business loan, types of business loan in India, types of business loans, types of business loans in India, types of corporate loans in India",
  alternates: {
    canonical:
      "https://finvest.ambit.co/blog/types-of-business-loans-in-india",
  },
  openGraph: {
    title: "8 Best Business Loan Types in India",
    description:
      "Explore top business loan types in India, from term loans to cash credit. Learn which financing options best support your business's goals and cash flow.",
  },
};

const page = () => {
  // Merged Schema using @graph for better structure
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "mainEntityOfPage": {
          "@type": "WebPage",
          "@id": "https://finvest.ambit.co/blog/types-of-business-loans-in-india"
        },
        "headline": "8 Essential Types of Business Loans in India",
        "description": "Discover the top business loan types in India, including term loans, working capital, and government-backed options, to fuel growth and streamline operations.",
        "image": "https://finvest.ambit.co/_next/static/media/new-loan.0c2753d9.svg",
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
        "datePublished": "2024-11-05"
      },
      {
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "What is the difference between a term loan and a normal loan?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "A term loan is repaid over a fixed period with set installments, typically for large purchases, while a normal loan may refer to any type of loan, including short-term or revolving credit, without specific repayment schedules."
            }
          },
          {
            "@type": "Question",
            "name": "What is a term loan and CC loan?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "A term loan is a lump-sum loan repaid over a specific period, while a CC (Cash Credit) loan provides a borrowing limit against collateral, allowing businesses to draw funds as needed up to that limit."
            }
          },
          {
            "@type": "Question",
            "name": "What is the limit of a working capital loan?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "The limit for a working capital loan depends on factors like business turnover, creditworthiness, and lender policies, typically ranging from 20% to 25% of the annual turnover."
            }
          },
          {
            "@type": "Question",
            "name": "What is the difference between a term loan and a working capital term loan?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "A term loan is for long-term investments, like buying equipment, while a working capital term loan is short-term, aimed at covering daily operational costs with regular repayments."
            }
          },
          {
            "@type": "Question",
            "name": "Can I get a business loan against property?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes, you can secure a business loan against property, using commercial or residential property as collateral to access larger loan amounts with lower interest rates."
            }
          },
          {
            "@type": "Question",
            "name": "How much loan can I get against property?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "The loan amount against property generally ranges from 50% to 70% of the property's market value, depending on the lender's terms and the property's valuation. To see how much you may qualify for, check your eligibility and discover the secured amount you can access using our secured business loan eligibility calculator."
            }
          },
          {
            "@type": "Question",
            "name": "What is CC and OD in banking?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "CC (Cash Credit) allows businesses to borrow against inventory or receivables up to a limit, while OD (Overdraft) permits withdrawing beyond the account balance, up to a set limit, for short-term needs"
            }
          },
          {
            "@type": "Question",
            "name": "Is an overdraft loan good or bad?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "An overdraft loan is helpful for managing short-term cash flow gaps but can be costly if used frequently, as it usually has higher interest rates."
            }
          },
          {
            "@type": "Question",
            "name": "What is the difference between LC and BG?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "An LC (Letter of Credit) guarantees payment to a seller upon meeting conditions, typically in trade. A BG (Bank Guarantee) assures that the bank will cover losses if the borrower defaults on contractual obligations"
            }
          }
        ]
      }
    ]
  };

  return (
    <>
      <BusinessLoans />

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

export default page;