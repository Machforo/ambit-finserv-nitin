import React from "react";
import banner from "@/src/assets/images/p.png";
import HeroSection from "@/src/components/heroSection";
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
      image: banner,
      alt: "Smiling female small business owner in a shop, representing unsecured business loans in India, business loan without collateral (Udyam Loan) by Ambit Finvest",
      heading1: "Business Growth Made Easy with",
      heading2: "Our Unsecured Business Loan",
      text1:"Quick",
      text2:"Affordable",
      text3:"No Collateral Required"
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

  const breadcrumbSchema = {
    "@context": "https://schema.org",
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
        name: "Loans",
        item: "https://finvest.ambit.co/loans",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: "Unsecured Business Loan",
        item: "https://finvest.ambit.co/unsecured-business-loan",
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
        name: "Krishna Tailor",
      },
    ],
    reviewBody:
      "Ambit Finvest's unsecured business loan was perfect for my small business. The application process was smooth, and the interest rates were very competitive. Highly recommended!",
  };

  return (
    <>
      <Script
        id="product-schema-unsecured-business-loan"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
      />
      <Script
        id="article-schema-unsecured-business-loan"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <Script
        id="bredcrumb-schema-unsecured-business-loan"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <Script
        id="review-schema-unsecured-business-loan"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(reviewSchema) }}
      />
      <BackToTop />
      <HeroSection
        sliderImages={sliderImages}
        link="/apply/unsecured-business-loan"
      />
      <LoanCompontCard />
    </>
  );
};

export default Loan;
