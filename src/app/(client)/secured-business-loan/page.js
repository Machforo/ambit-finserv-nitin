import React from "react";
import banner from "@/src/assets/images/par.png";
import HeroSection from "@/src/components/heroSection";
import VyaparLoanComponentCard from "@/src/components/vyaparLoanComponentCard";
import BackToTop from "@/src/components/BackToTop";
import Script from "next/script";

export const metadata = {
  title: "Secured Business Loan Up To 3 Crore | Apply Online",
  description:
    "Secure your business’s future with loans up to ₹3 Crores from Ambit Finvest. Enjoy quick processing, maximum loan against property, and flexible repayment up to 15 years.",
  keywords:
    "secured business loans, secured business loans in India, secured loans for business, business loans secured against property, business loans secured against assets, secured commercial loan rates, secured and unsecured business loans",
  alternates: {
    canonical: "https://finvest.ambit.co/secured-business-loan",
  },
  openGraph: {
    title: "Secured Business Loan Up To 3 Crore | Apply Online",
    description:
      "Secure your business’s future with loans up to ₹3 Crores from Ambit Finvest. Enjoy quick processing, maximum loan against property, and flexible repayment up to 15 years.",
    keywords:
      "secured business loans, secured business loans in India, secured loans for business, business loans secured against property, business loans secured against assets, secured commercial loan rates, secured and unsecured business loans",
    url: "https://finvest.ambit.co/secured-business-loan",
    siteName: "Ambit Finvest",
  },
};

const LoanPage = () => {
  const sliderImages = [
    {
      image: banner,
      alt: "Flexible secured commercial loan rates",
      title: "Discover flexible secured commercial loan rates",
      heading1: "Fuel Your Business Growth",
      heading2: "with Our Secured Business Loan",
      text1:"Quick",
      text2:"Affordable",
      text3:"Collateral-Based Loan"
    },
  ];

  const productSchema = {
    "@context": "https://schema.org/",
    "@type": "Product",
    name: "Secured Business Loans",
    image:
      "https://finvest.ambit.co/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fpar.413f33af.png&w=3840&q=75",
    description:
      "Ambit Finvest offers secured business loans with competitive interest rates. Perfect for businesses seeking financing secured against property or assets. Quick approval and flexible terms.",
    brand: {
      "@type": "Brand",
      name: "Ambit Finvest",
      logo: "https://finvest.ambit.co/_next/image?url=%2F_next%2Fstatic%2Fmedia%2FlogoHF.bd0b2e49.png&w=384&q=75",
    },
    offers: {
      "@type": "Offer",
      url: "https://finvest.ambit.co/secured-business-loan",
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
    headline: "Secured Business Loans in India",
    image:
      "https://finvest.ambit.co/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fpar.413f33af.png&w=3840&q=75",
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
      "Explore how secured business loans from Ambit Finvest can help your business grow. Learn about low secured commercial loan rates, Vyapar loans, and financing options secured against property or assets.",
    articleBody:
      "Secured business loans are a reliable way to finance your business, using property or assets as collateral. Ambit Finvest offers competitive secured commercial loan rates and flexible terms to help your business thrive. Whether you're looking for a Vyapar loan or a loan secured against assets, our quick approval process and minimal documentation make it easier for you to get the funding you need.",
    keywords:
      "secured business loans, secured loans for business, business loans secured against property, business loans secured against assets, secured commercial loan rates, secured and unsecured business loans, Vyapar Loan",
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
        name: "Secured Business Loan",
        item: "https://finvest.ambit.co/secured-business-loan",
      },
    ],
  };

  const reviewSchema = {
    "@context": "https://schema.org/",
    "@type": "Review",
    itemReviewed: {
      "@type": "Product",
      name: "Secured Business Loans",
      description:
        "Ambit Finvest provides secured business loans with competitive rates, ideal for financing needs secured against property or assets. Quick approval and flexible terms available.",
    },
    reviewRating: {
      "@type": "Rating",
      ratingValue: "4.9",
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
      "Ambit Finvest's secured business loan was perfect for our needs. The process was smooth, with competitive secured loan rates and flexible repayment options. Highly recommended!",
  };

  return (
    <>
      <Script
        id="product-schema-secured-business-loan"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
      />
      <Script
        id="article-schema-secured-business-loan"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <Script
        id="bredcrumb-schema-secured-business-loan"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <Script
        id="review-schema-secured-business-loan"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(reviewSchema) }}
      />

      <BackToTop />
      <HeroSection
        sliderImages={sliderImages}
        link="/apply/secured-business-loan"
      />
      <VyaparLoanComponentCard />
    </>
  );
};

export default LoanPage;
