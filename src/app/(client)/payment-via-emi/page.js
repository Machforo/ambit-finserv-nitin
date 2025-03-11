import React from 'react'
import LoanQr from './loanQr';
import HowToUse from './howToUse';

export const metadata = {
  title: "Easy Loan Repayment with UPI QR Code | Ambit Finvest",
  description:
    "Repay your Ambit Finvest loan instantly with our UPI QR code! Generate your unique code online and pay seamlessly using any UPI app.",
  alternates: {
    canonical: "https://finvest.ambit.co/payment-via-emi",
  },
};


function PaymentVayaEmi() {
  return (
    <div>
        <LoanQr />
        <HowToUse />
    </div>
  )
}

export default PaymentVayaEmi
