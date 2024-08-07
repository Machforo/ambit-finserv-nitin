// app/about/page.js
import Regulatory from './regulatory';

export const metadata = {
  title: "Policies & Compliance Docs | Ambit Finvest",
  description: "Access our comprehensive policies, annual reports, and compliance documents, including terms for directors and grievance redressal, available in multiple languages.",
};

export default function RegulatoryInformation() {
  return <Regulatory />;
}
