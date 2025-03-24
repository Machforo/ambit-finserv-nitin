// app/about/loan.js (Assuming LoanPage is in this file)
import React from 'react';
import Udyam from './loan';


export const metadata = {
  title: "Unsecured Business Loan | No Collateral, Easy Approval | AFPL",
  description:
    "Apply for Unsecured Business Loans at Ambit Finvest - Enjoy up to ₹50 Lakhs without security. Benefit from low interest, quick processing, and easy documentation. Get funded now!",
  keywords:
    "apply unsecured business loan, unsecured business loan online, udyam loan apply online, udyam loans, unsecured business loan, unsecured business loan nbfc, unsecured business loan interest rate, unsecured business loan india, unsecured business loan online, unsecured loans for small business, business loan without collateral, unsecured finance, business loans without collateral, unsecured business loan 50 lakh",
  alternates: {
    canonical: "https://finvest.ambit.co/unsecured-business-loan",
  },
  openGraph: {
    title: "Unsecured Business Loan | No Collateral, Easy Approval | AFPL",
    description:
      "Apply for Unsecured Business Loans at Ambit Finvest - Enjoy up to ₹50 Lakhs without security. Benefit from low interest, quick processing, and easy documentation. Get funded now!",
    url: "https://finvest.ambit.co/unsecured-business-loan",
    siteName: "Ambit Finvest",
    keywords:
      "apply unsecured business loan, unsecured business loan online, udyam loan apply online, udyam loans, unsecured business loan, unsecured business loan nbfc, unsecured business loan interest rate, unsecured business loan india, unsecured business loan online, unsecured loans for small business, business loan without collateral, unsecured finance, business loans without collateral",
  },
  twitter: {
    card: "Unsecured Business Loan | No Collateral, Easy Approval | AFPL",
    title: "Unsecured Business Loan | No Collateral, Easy Approval | AFPL",
    description:
      "Apply for Unsecured Business Loans at Ambit Finvest - Enjoy up to ₹50 Lakhs without security. Benefit from low interest, quick processing, and easy documentation. Get funded now!",
  },
};

export default function LoanPage() {
  const productSchema = {
    "@context": "https://schema.org/",
    "@type": "Product",
    "name": "Unsecured Business Loan",
    "image": "https://finvest.ambit.co/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fp.ca98ca1c.png&w=3840&q=75",
    "description": "Ambit Finvest offers an unsecured business loan designed for entrepreneurs. Secure an unsecured business loan with competitive interest rates and quick approval. Our unsecured business loan requires minimal documentation, making it perfect for small businesses looking for finance without collateral. Benefit from the ease of obtaining an unsecured business loan from Ambit Finvest.",
    "brand": {
      "@type": "Brand",
      "name": "Ambit Finvest",
      "logo": "https://finvest.ambit.co/_next/image?url=%2F_next%2Fstatic%2Fmedia%2FlogoHF.bd0b2e49.png&w=384&q=75"
    },
    "offers": {
      "@type": "Offer",
      "url": "https://finvest.ambit.co/unsecured-business-loan",
      "priceCurrency": "INR",
      "price": "0",
      "priceValidUntil": "2025-12-31",
      "itemCondition": "https://schema.org/NewCondition",
      "availability": "https://schema.org/InStock",
      "seller": {
        "@type": "Organization",
        "name": "Ambit Finvest"
      }
    },
    "additionalProperty": [
      {
        "@type": "PropertyValue",
        "name": "Loan Type",
        "value": "Unsecured Business Loan"
      },
      {
        "@type": "PropertyValue",
        "name": "Loan Features",
        "value": "No collateral required, flexible repayment, quick processing"
      }
    ]
  };

  const articleSchema = {
    "@context": "https://schema.org/",
    "@type": "Article",
    "headline": "Unsecured Business Loan in India: Secure Funds Without Collateral",
    "image": "https://finvest.ambit.co/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fp.ca98ca1c.png&w=3840&q=75",
    "author": {
      "@type": "Person",
      "name": "Preeti"
    },
    "publisher": {
      "@type": "Organization",
      "name": "Ambit Finvest",
      "logo": {
        "@type": "ImageObject",
        "url": "https://finvest.ambit.co/_next/image?url=%2F_next%2Fstatic%2Fmedia%2FlogoHF.bd0b2e49.png&w=384&q=75"
      }
    },
    "datePublished": "2024-08-21",
    "description": "Discover how to secure an unsecured business loan in India with Ambit Finvest. Benefit from low interest rates, quick approval, and minimal documentation for your unsecured business loan. Learn why an unsecured business loan is ideal for businesses seeking finance without collateral.",
    "articleBody": "Unsecured business loans are vital for small businesses needing finance without the burden of collateral. Ambit Finvest provides unsecured business loans with competitive interest rates and quick approval. Whether you're looking for an unsecured business loan for expansion, working capital, or any other business need, our unsecured business loans offer flexible repayment options and a seamless application process. An unsecured business loan from Ambit Finvest can be the key to unlocking your business's potential without the need for collateral.",
    "keywords": "unsecured business loans, unsecured business loan nbfc, unsecured business loan interest rate, unsecured business loan india, unsecured business loan online, unsecured loans for small business, business loan without collateral, unsecured finance, business loans without collateral, unsecured business loan benefits, unsecured business loan terms"
  };

  const reviewSchema = {
    "@context": "https://schema.org/",
    "@type": "Product",
    "name": "Unsecured Business Loan",
    "description": "Ambit Finvest offers an unsecured business loan tailored for entrepreneurs. With an unsecured business loan, you get flexible terms, competitive interest rates, and no collateral required, making it ideal for small businesses seeking quick finance through an unsecured business loan.",
    "image": "https://finvest.ambit.co/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fp.ca98ca1c.png&w=3840&q=75",
    "offers": {
      "@type": "Offer",
      "url": "https://finvest.ambit.co/unsecured-business-loan"
    },
    "additionalProperty": [
      {
        "@type": "PropertyValue",
        "name": "Loan Type",
        "value": "Unsecured Business Loan"
      }
    ],
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.8",
      "reviewCount": "5"
    },
    "review": [
      {
        "@type": "Review",
        "reviewRating": {
          "@type": "Rating",
          "ratingValue": "4.8",
          "bestRating": "5"
        },
        "author": {
          "@type": "Person",
          "name": "Atul Yadav"
        },
        "reviewBody": "Ambit Finvest's unsecured business loan was perfect for my small business. The application process was smooth, and the interest rates were very competitive. Highly recommended!"
      },
      {
        "@type": "Review",
        "reviewRating": {
          "@type": "Rating",
          "ratingValue": "5",
          "bestRating": "5"
        },
        "author": {
          "@type": "Person",
          "name": "Vimal Shukla"
        },
        "reviewBody": "The unsecured business loan from Ambit Finvest was a game-changer for my startup. I appreciated the no-collateral policy and the quick turnaround time."
      },
      {
        "@type": "Review",
        "reviewRating": {
          "@type": "Rating",
          "ratingValue": "4.5",
          "bestRating": "5"
        },
        "author": {
          "@type": "Person",
          "name": "Krishna Tailor"
        },
        "reviewBody": "Getting an unsecured business loan from Ambit Finvest was surprisingly easy. Their terms are flexible, and the support throughout the process was excellent."
      },
      {
        "@type": "Review",
        "reviewRating": {
          "@type": "Rating",
          "ratingValue": "5",
          "bestRating": "5"
        },
        "author": {
          "@type": "Person",
          "name": "Meena Patel"
        },
        "reviewBody": "The unsecured business loan from Ambit Finvest was a game-changer for my startup. I appreciated the no-collateral policy and the quick turnaround time."
      },
      {
        "@type": "Review",
        "reviewRating": {
          "@type": "Rating",
          "ratingValue": "4.5",
          "bestRating": "5"
        },
        "author": {
          "@type": "Person",
          "name": "Rahul Singh"
        },
        "reviewBody": "Getting an unsecured business loan from Ambit Finvest was surprisingly easy. Their terms are flexible, and the support throughout the process was excellent."
      }
    ]
  };


  const faqSchema = {
    "@context": "https://schema.org",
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
      },
      {
        "@type": "Question",
        "name": "What are the benefits of taking an unsecured business loan?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Benefits include no collateral requirement, quicker processing, and flexible use of funds. However, they often come with higher interest rates."
        }
      },
      {
        "@type": "Question",
        "name": "What is the interest rate for an unsecured business loan?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Interest rates vary from lender to lender, typically ranging from 14% to 24% annually, depending on your credit score and business performance."
        }
      },
      {
        "@type": "Question",
        "name": "How can I calculate my EMI for an unsecured business loan?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "You can calculate your EMI using an EMI calculator available on most lender websites. Input the loan amount, interest rate, and tenure to get an idea of the estimate."
        }
      },
      {
        "@type": "Question",
        "name": "How quickly can I get an unsecured business loan approved in Ambit Finvest?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "It depends on the completeness of your documents, if everything is okay then you can get the approval within 7 working days."
        }
      },
      {
        "@type": "Question",
        "name": "How can I apply for an unsecured business loan online or offline from Ambit Finvest?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "You can apply online by clicking on this link <a href='https://finvest.ambit.co/apply/unsecured-business-loan'>https://finvest.ambit.co/apply/unsecured-business-loan</a> and filling out the application form. To apply offline, visit the nearest branch or call 9015790157, and our customer support team will contact you promptly."
        }
      }
    ]
  };


  return (
    <div>
    
      <script type="application/ld+json">
        {JSON.stringify(productSchema)}
      </script>

      <script type="application/ld+json">
        {JSON.stringify(articleSchema)}
      </script>

      <script type="application/ld+json">
        {JSON.stringify(reviewSchema)}
      </script>

      <script type="application/ld+json">
        {JSON.stringify(faqSchema)}
      </script>

      <Udyam/>
    </div>
  );
}


