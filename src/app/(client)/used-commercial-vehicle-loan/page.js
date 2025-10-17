import React from "react";
import banner from "@/src/assets/images/u.png";
import diwaliBannerDesktop1 from "@/src/assets/images/diwali/2.png";
import diwaliBannerDesktop2 from "@/src/assets/images/diwali/1.png";
import diwaliBannerMobile1 from "@/src/assets/images/diwali/8.png";
import diwaliBannerMobile2 from "@/src/assets/images/diwali/7.png";
import HeroSection from "@/src/components/heroSection";
import HeroSectionForMobile from "@/src/components/heroSectionMobile";
import BackToTop from "@/src/components/BackToTop";
import ParivahanLoanComponent from "@/src/components/parivahanLoanComponent";
import Script from "next/script";

export const metadata = {
  title: "Used Commercial Vehicle Loan Up to ₹3 Crores | Ambit Finvest",
  description:
    "Apply for a used commercial vehicle loan up to ₹3 Crores with Ambit Finvest. Enjoy low interest rates, quick approval, flexible terms, and minimal documentation.",
  keywords:
    "Commercial Vehicle Loans, Commercial Vehicle Financing, Commercial Vehicle Loan Rates, Used Commercial Vehicle Loans, Commercial Vehicle Loan Application, Low Interest Commercial Vehicle Loans, Financing for Commercial Vehicles, Best Commercial Vehicle Loans, Commercial Auto Loans, Flexible Commercial Vehicle Loans, Quick Commercial Vehicle Loans, Commercial Truck Loans, second hand commercial vehicle finance",
    alternates: {
      canonical: "https://finvest.ambit.co/used-commercial-vehicle-loan",
    },
    openGraph: {
      title: "Second Hand Commercial Vehicle Finance - Ambit Finvest",
      description:
        "Get the best deals on second hand commercial vehicle finance. Easy application process and competitive interest rates tailored to your needs.",
      keywords:
        "second hand commercial vehicle loan, second hand commercial vehicle finance",
      url: "https://finvest.ambit.co/used-commercial-vehicle-loan",
      siteName: "Ambit Finvest",
    },
  
};

export default function ParivahanLoan() {
  const sliderImages = [
    {
      image: diwaliBannerDesktop1,
      alt: "Diwali Special Used Commercial Vehicle Loan Offers - Click to Apply",
      heading1: "",
      heading2: "",
      showKeys: false,
      link: "/apply/parivahan/used-commercial-vehicle-loan",
    },
    {
      image: diwaliBannerDesktop2,
      alt: "Diwali Special Used Car Loan Offers - Click to Apply",
      heading1: "",
      heading2: "",
      showKeys: false,
      link: "/apply/parivahan/used-car-loan",
    },
    {
      image: banner,
      alt: "User-focused commercial vehicle loan services.",
      heading1: "Your Vehicle, Your Success, ",
      heading2: "Our Support!",
      title: "User-Centric Commercial Vehicle Loan Solutions"
    },
  ];

  const sliderImagesForMobile = [
    {
      image: diwaliBannerMobile1,
      alt: "Diwali Special Used Commercial Vehicle Loan Offers - Click to Apply",
      heading1: "",
      heading2: "",
      showKeys: false,
      link: "/apply/parivahan/used-commercial-vehicle-loan",
    },
    {
      image: diwaliBannerMobile2,
      alt: "Diwali Special Used Car Loan Offers - Click to Apply",
      heading1: "",
      heading2: "",
      showKeys: false,
      link: "/apply/parivahan/used-car-loan",
    },
    {
      image: banner,
      alt: "User-focused commercial vehicle loan services.",
      heading1: "Your Vehicle, Your Success, ",
      heading2: "Our Support!",
      title: "User-Centric Commercial Vehicle Loan Solutions"
    },
  ];

  const productSchema = {
    "@context": "https://schema.org/",
    "@type": "Product",
    name: "Commercial Vehicle Loans",
    image:
      "https://finvest.ambit.co/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fu.77ed6c70.png&w=3840&q=75",
    description:
      "Ambit Finvest offers flexible and low-interest commercial vehicle loans with financing up to ₹3 Crores. Suitable for new and used commercial vehicles, with quick approval and minimal documentation.",
    brand: {
      "@type": "Brand",
      name: "Ambit Finvest",
      logo: "https://finvest.ambit.co/_next/image?url=%2F_next%2Fstatic%2Fmedia%2FlogoHF.bd0b2e49.png&w=384&q=75",
    },
    offers: {
      "@type": "Offer",
      url: "https://finvest.ambit.co/commercial-vehicle-loans",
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
    headline: "Second Hand Commercial Vehicle Finance",
    image:
      "https://finvest.ambit.co/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fu.77ed6c70.png&w=3840&q=75",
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
      "Learn how to secure second hand commercial vehicle finance in India with Ambit Finvest. Discover tips on getting low interest rates, flexible terms, and quick approvals.",
    articleBody:
      "Second hand commercial vehicle finance is crucial for businesses aiming to expand their fleet with affordable options. Ambit Finvest provides customized financing solutions for second hand commercial vehicles, offering competitive interest rates and flexible repayment plans. Whether you’re replacing an aging vehicle or growing your fleet, our second hand commercial vehicle finance ensures a seamless process with quick approvals and minimal documentation.",
    keywords:
      "Second Hand Commercial Vehicle Finance, Commercial Vehicle Loans, Commercial Vehicle Financing, Commercial Vehicle Loan Rates, Used Commercial Vehicle Loans, Commercial Vehicle Loan Application, Low Interest Commercial Vehicle Loans, Financing for Commercial Vehicles, Best Commercial Vehicle Loans, Commercial Auto Loans, Flexible Commercial Vehicle Loans, Quick Commercial Vehicle Loans, Commercial Truck Loans, Loan for Commercial Vehicles, Commercial Vehicle Finance Solutions, New and Used Commercial Vehicle Loans, Business Vehicle Loans",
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
        name: "Used Commercial Vehicle Loan",
        item: "https://finvest.ambit.co/used-commercial-vehicle-loan",
      },
    ],
  };

  const reviewSchema = {
    "@context": "https://schema.org/",
    "@type": "Review",
    itemReviewed: {
      "@type": "Product",
      name: "Used Commercial Vehicle Loan",
      description:
        "Ambit Finvest offers competitive used commercial vehicle loans with flexible terms and quick approval. Suitable for financing vehicles up to 15 years old. Additionally, Ambit Finvest provides options for second hand commercial vehicle finance, making it easier for businesses to acquire the vehicles they need.",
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
      "Ambit Finvest's used commercial vehicle loan process was seamless and fast. The interest rates are very competitive, and the loan terms are flexible. Highly recommended!",
  };

  return (
    <>
      <Script
        id="product-schema-used-commercial-vehicle-loan"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
      />
      <Script
        id="article-schema-used-commercial-vehicle-loan"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <Script
        id="bredcrumb-schema-used-commercial-vehicle-loan"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <Script
        id="review-schema-used-commercial-vehicle-loan"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(reviewSchema) }}
      />

      <BackToTop />
      <div className="show-web-only">
        <HeroSection
          visible={true}
          sliderImages={sliderImages}
          parivahan={true}
        />
      </div>
      <div className="show-mobile-only">
        <HeroSectionForMobile
          visible={true}
          sliderImages={sliderImagesForMobile}
          parivahan={true}
        />
      </div>
      <ParivahanLoanComponent />
    </>
  );
}
