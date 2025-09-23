import EligibilityCalculatorResults from "./eligibility-calculator-results";

export const metadata = {
  title: "Eligibility Results - Your Loan Eligibility Calculator | Ambit Finvest",
  description: "View your personalized loan eligibility results. Calculate your maximum loan amount, interest rates, and tenure options with our advanced eligibility calculator.",
  keywords: "eligibility results, loan calculator results, business loan eligibility, loan amount calculator, Ambit Finvest",
  openGraph: {
    title: "Eligibility Results - Your Loan Eligibility Calculator | Ambit Finvest",
    description: "View your personalized loan eligibility results. Calculate your maximum loan amount, interest rates, and tenure options with our advanced eligibility calculator.",
    type: "website",
    url: "https://finvest.ambit.co/eligibility-calculator-form/results",
    images: [
      {
        url: "https://finvest.ambit.co/ambt-apply-nw-.jpg",
        width: 1200,
        height: 630,
        alt: "Eligibility Results - Ambit Finvest",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Eligibility Results - Your Loan Eligibility Calculator | Ambit Finvest",
    description: "View your personalized loan eligibility results. Calculate your maximum loan amount, interest rates, and tenure options with our advanced eligibility calculator.",
    images: ["https://finvest.ambit.co/ambt-apply-nw-.jpg"],
  },
  alternates: {
    canonical: "https://finvest.ambit.co/eligibility-calculator-form/results",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const EligibilityCalculatorResultsPage = () => {
  return <EligibilityCalculatorResults />;
};

export default EligibilityCalculatorResultsPage;
