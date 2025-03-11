import React from 'react'
import LoanQr from './paymentQr';

export const metadata = {
  title: "Generate QR Code for Loan Repayment | Ambit Finvest",
  description:
    "Quickly generate a QR code for your Ambit Finvest loan repayment. Enter your Loan Account Number and get your QR code instantly. Simple and secure!",
  alternates: {
    canonical: "https://finvest.ambit.co/payment-qr",
  },
};


function PayQr() {
  return (
    <div>
        <LoanQr />
        
    </div>
  )
}

export default PayQr
