import React from "react";
import banner from "@/src/assets/images/par.png";
import diwaliBannerDesktop from "@/src/assets/images/diwali/4.png";
import diwaliBannerMobile from "@/src/assets/images/diwali/10.png";
import HeroSection from "@/src/components/heroSection";
import HeroSectionForMobile from "@/src/components/heroSectionMobile";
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
      image: diwaliBannerDesktop,
      alt: "Diwali Special Secured Business Loan Offers - Click to Apply",
      heading1: "",
      heading2: "",
      showKeys: false,
      link: "/apply/secured-business-loan",
    },
    {
      image: banner,
      alt: "Flexible secured commercial loan rates",
      title: "Discover flexible secured commercial loan rates",
      heading1: "Fuel Your Business Growth",
      heading2: "with Our Secured Business Loan",
      text1: "Quick",
      text2: "Affordable",
      text3: "Collateral-Based Loan",
    },
  ];

  const sliderImagesForMobile = [
    {
      image: diwaliBannerMobile,
      alt: "Diwali Special Secured Business Loan Offers - Click to Apply",
      heading1: "",
      heading2: "",
      showKeys: false,
      link: "/apply/secured-business-loan",
    },
    {
      image: banner,
      alt: "Flexible secured commercial loan rates",
      title: "Discover flexible secured commercial loan rates",
      heading1: "Fuel Your Business Growth",
      heading2: "with Our Secured Business Loan",
      text1: "Quick",
      text2: "Affordable",
      text3: "Collateral-Based Loan",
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

  const faqAndBreadcrumbSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Home",
            "item": "https://finvest.ambit.co/",
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "Secured Business Loan",
            "item": "https://finvest.ambit.co/secured-business-loan",
          },
        ],
      },
      {
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "What is a secured business loan?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text":
                "A secured business loan is a type of loan where the borrower provides collateral, such as property or equipment, to secure the loan. If the borrower defaults, the lender can seize the collateral to recover the loan amount.",
            },
          },
          {
            "@type": "Question",
            "name": "How does a secured business loan work?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text":
                "In a secured business loan, the borrower pledges an asset as collateral. The lender evaluates the collateral's value and approves the loan based on this assessment, often offering lower interest rates due to reduced risk.",
            },
          },
          {
            "@type": "Question",
            "name": "What types of collateral can be used for a secured business loan?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text":
                "Typical collateral for a secured business loan includes real estate, equipment, inventory, and vehicles. Personal assets like houses or land can also be used, depending on the lender's terms.",
            },
          },
          {
            "@type": "Question",
            "name": "Who is eligible for a secured business loan?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text":
                "Established businesses with valuable assets are typically eligible for secured business loans. Startups may also qualify if they can provide sufficient collateral to secure the loan.",
            },
          },
          {
            "@type": "Question",
            "name": "What is the interest rate for a secured business loan?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text":
                "Interest rates for secured business loans vary depending on the lender, the value of the collateral, and the borrower's credit profile. Generally, rates range from 8% to 15% annually in India.",
            },
          },
          {
            "@type": "Question",
            "name": "Can I get a secured business loan for my startup?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text":
                "Yes, startups can apply for secured business loans if they have valuable assets to offer as collateral. Lenders will evaluate the collateral before approving the loan.",
            },
          },
          {
            "@type": "Question",
            "name": "How can I apply for a secured business loan?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text":
                "You can apply for a secured business loan either online or offline. For online applications, visit the lender's website and fill out the application form. For offline applications, you can visit a branch or contact the lender's customer support.",
            },
          },
        ],
      },
    ],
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
        id="faq-breadcrumb-schema-secured-business-loan"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqAndBreadcrumbSchema) }}
      />

      <BackToTop />
      <div className="show-web-only">
        <HeroSection
          sliderImages={sliderImages}
          link="/apply/secured-business-loan"
        />
      </div>
      <div className="show-mobile-only">
        <HeroSectionForMobile
          sliderImages={sliderImagesForMobile}
          link="/apply/secured-business-loan"
        />
      </div>
      <VyaparLoanComponentCard />
    </>
  );
};

export default LoanPage;