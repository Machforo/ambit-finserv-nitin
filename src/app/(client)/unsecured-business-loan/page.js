import React from "react";
import banner from "@/src/assets/images/p.png";
import diwaliBannerDesktop from "@/src/assets/images/diwali/3.png";
import diwaliBannerMobile from "@/src/assets/images/diwali/9.png";
import HeroSection from "@/src/components/heroSection";
import HeroSectionForMobile from "@/src/components/heroSectionMobile";
import BackToTop from "@/src/components/BackToTop";
import LoanCompontCard from "@/src/components/loanComponentCard";
import Script from "next/script";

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
      image: diwaliBannerDesktop,
      alt: "Diwali Special Unsecured Business Loan Offers - Click to Apply",
      heading1: "",
      heading2: "",
      showKeys: false,
      link: "/apply/unsecured-business-loan",
    },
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

  const sliderImagesForMobile = [
    {
      image: diwaliBannerMobile,
      alt: "Diwali Special Unsecured Business Loan Offers - Click to Apply",
      heading1: "",
      heading2: "",
      showKeys: false,
      link: "/apply/unsecured-business-loan",
    },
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

  const productSchema = {
    "@context": "https://schema.org/",
    "@type": "Product",
    name: "Unsecured Business Loans",
    image:
      "https://finvest.ambit.co/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fp.ca98ca1c.png&w=3840&q=75",
    description:
      "Ambit Finvest offers unsecured business loans with competitive interest rates. Perfect for small businesses looking for unsecured finance without collateral, with quick approval and minimal documentation.",
    brand: {
      "@type": "Brand",
      name: "Ambit Finvest",
      logo: "https://finvest.ambit.co/_next/image?url=%2F_next%2Fstatic%2Fmedia%2FlogoHF.bd0b2e49.png&w=384&q=75",
    },
    offers: {
      "@type": "Offer",
      url: "https://finvest.ambit.co/unsecured-business-loan",
      priceCurrency: "INR",
      price: "0",
      priceValidUntil: "2024-12-31",
      itemCondition: "https://schema.org/NewCondition",
      availability: "https://schema.org/InStock",
      seller: {
        "@type": "Organization",
        name: "Ambit Finvest",
      },
    },
  };

  const articleSchema = {
    "@context": "https://schema.org/",
    "@type": "Article",
    headline: "Unsecured Business Loan in India: Get Funds Without Collateral",
    image:
      "https://finvest.ambit.co/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fp.ca98ca1c.png&w=3840&q=75",
    author: {
      "@type": "Person",
      name: "Preeti",
    },
    publisher: {
      "@type": "Organization",
      name: "Ambit Finvest",
      logo: {
        "@type": "ImageObject",
        url: "https://finvest.ambit.co/_next/image?url=%2F_next%2Fstatic%2Fmedia%2FlogoHF.bd0b2e49.png&w=384&q=75",
      },
    },
    datePublished: "2024-08-21",
    description:
      "Explore how to secure an unsecured business loan in India with Ambit Finvest. Benefit from low interest rates, quick approval, and minimal documentation, all without collateral.",
    articleBody:
      "Unsecured business loans are essential for small businesses needing finance without collateral. Ambit Finvest provides unsecured loans with competitive interest rates and quick approval. Whether you're looking for unsecured finance for expansion or working capital, our loans offer flexible repayment options and a seamless application process.",
    keywords:
      "unsecured business loans, unsecured business loan nbfc, unsecured business loan interest rate, unsecured business loan india, unsecured business loan online, unsecured loans for small business, business loan without collateral, unsecured finance, business loans without collateral",
  };

  const breadcrumbAndFAQSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: "https://finvest.ambit.co/",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Unsecured Business Loan",
            item: "https://finvest.ambit.co/unsecured-business-loan",
          },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "What is an unsecured business loan?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "An unsecured business loan is a loan provided without the need for collateral. The approval is based on the borrower’s creditworthiness, financial situation, and business performance.",
            },
          },
          {
            "@type": "Question",
            name: "How does a business loan without collateral work?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "In an unsecured loan, the lender evaluates your business's financial health, credit score, and repayment capacity. Without collateral, interest rates are typically higher to compensate for the lender’s risk.",
            },
          },
          {
            "@type": "Question",
            name: "What are the eligibility criteria for an unsecured business loan?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Eligibility criteria include a good credit score, stable revenue, and an operational history of 1-3 years. Startups may have difficulty qualifying without collateral, but well-established businesses with a strong credit history usually qualify.",
            },
          },
          {
            "@type": "Question",
            name: "What is the interest rate for an unsecured business loan?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Interest rates for unsecured business loans typically range from 14% to 24% annually, depending on factors like the borrower’s credit score and business performance.",
            },
          },
          {
            "@type": "Question",
            name: "What documents are required to apply for an unsecured business loan?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Documents required generally include financial statements, income tax returns, bank account details, business registration proof, and identity/address proof of the owner.",
            },
          },
          {
            "@type": "Question",
            name: "How does my CIBIL score affect my eligibility for an unsecured loan?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "A higher CIBIL score (above 650) improves your chances of getting approved and securing better interest rates. A lower score may result in higher interest rates or even rejection of your loan application.",
            },
          },
          {
            "@type": "Question",
            name: "How can I apply for an unsecured business loan from Ambit Finvest?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "You can apply online by visiting https://finvest.ambit.co/apply/unsecured-business-loan and submitting the required details. Alternatively, you can apply offline by visiting a branch or contacting customer support at 9015790157.",
            },
          },
        ],
      },
    ],
  };

  const reviewSchema = {
    "@context": "https://schema.org/",
    "@type": "Review",
    itemReviewed: {
      "@type": "Product",
      name: "Unsecured Business Loans",
      description:
        "Ambit Finvest provides unsecured business loans with flexible terms, competitive interest rates, and no collateral required. Ideal for small businesses seeking quick finance.",
      image:
        "https://finvest.ambit.co/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fp.ca98ca1c.png&w=3840&q=75",
    },
    reviewRating: {
      "@type": "Rating",
      ratingValue: "4.8",
      bestRating: "5",
    },
    author: [
      {
        "@type": "Person",
        name: "Atul Yadav",
      },
      {
        "@type": "Person",
        name: "Vimal Shukla",
      },
      {
        "@type": "Person",
        name: "Sneha Verma",
      },
    ],
  };

  return (
    <>
      <Script
        id="productSchema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
      />
      <Script
        id="articleSchema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <Script
        id="breadcrumbAndFAQSchema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbAndFAQSchema) }}
      />
      <Script
        id="reviewSchema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(reviewSchema) }}
      />

      <div className="show-web-only">
        <HeroSection
          sliderImages={sliderImages}
          link="/apply/unsecured-business-loan"
        />
      </div>
      <div className="show-mobile-only">
        <HeroSectionForMobile
          sliderImages={sliderImagesForMobile}
          link="/apply/unsecured-business-loan"
        />
      </div>
      <LoanCompontCard />
      <BackToTop />
    </>
  );
};

export default Loan;