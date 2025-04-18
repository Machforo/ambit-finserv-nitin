// app/about/page.js
import LoanPage from "./loan";

export const metadata = {
  title: "Apply for Udyam Loan Online | Unsecured Business Loan NBFC",
  description:
    "Apply online for a Udyam loan with Ambit Finvest and get a collateral-free business loan of up to ₹50 lakhs. Enjoy competitive interest rates, fast processing, and easy approval. Start your application today!",
  alternates: {
    canonical: "https://finvest.ambit.co/apply/unsecured-business-loan",
  },
  keywords:
    "udaym loan apply online, apply unsecured business loan, unsecured business loan NBFC, collateral-free business loan",
  openGraph: {
    title: "Apply for Udyam Loan Online | Unsecured Business Loan NBFC",
    description:
      "Apply online for an Udyam loan with Ambit Finvest and get a collateral-free business loan of up to ₹50 lakhs. Enjoy competitive interest rates, fast processing, and easy approval. Start your application today!",
    url: "https://finvest.ambit.co/unsecured-business-loan",
  },
  twitter: {
    title: "Udyam Loan Apply Online with Ambit Finvest",
    description:
      "Apply online for an Udyam loan with Ambit Finvest and get a collateral-free business loan of up to ₹50 lakhs. Enjoy competitive interest rates, fast processing, and easy approval. Start your application today!",
    card: "Apply for Udyam Loan Online | Unsecured Business Loan NBFC",
  },
};

export default function AboutPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Unsecured Business Loan (Udyam loan) Application Form | Ambit Finvest",
    "url": "https://finvest.ambit.co/apply/unsecured-business-loan",
    "description": "Apply online for an Unsecured Business Loan (Udyam loan) up to ₹50 Lakh with Ambit Finvest.",
    "image": "https://finvest.ambit.co/_next/static/media/udyamLoanApply.c7b0527f.jpg",
    "potentialAction": {
      "@type": "ApplyAction",
      "name": "Apply for Unsecured Business Loan",
      "target": "https://finvest.ambit.co/apply/unsecured-business-loan"
    },
    "breadcrumb": {
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://finvest.ambit.co/"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Apply Now",
          "item": "https://finvest.ambit.co/apply/"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Unsecured Business Loan",
          "item": "https://finvest.ambit.co/apply/unsecured-business-loan"
        }
      ]
    },
    "offers": {
      "@type": "LoanOrCredit",
      "name": "Unsecured Business Loan (Udyam loan)",
      "description": "Get an unsecured business loan to fuel your growth.",
      "loanType": "Unsecured Business Loan",
      "currency": "INR",
      "amount": {
        "@type": "MonetaryAmount",
        "maxValue": 5000000,
        "currency": "INR"
      },
      "provider": {
        "@type": "Organization",
        "name": "Ambit Finvest",
        "url": "https://finvest.ambit.co/"
      }
    },
    "publisher": {
      "@type": "Organization",
      "name": "Ambit Finvest",
      "url": "https://finvest.ambit.co/",
      "logo": {
        "@type": "ImageObject",
        "url": "URL_TO_AMBIT_FINVEST_LOGO"
      }
    }
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <LoanPage />
    </>
  );
}