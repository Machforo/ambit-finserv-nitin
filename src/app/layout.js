import "./globals.css";
import { Jost } from "next/font/google";
import Script from "next/script";
import Head from "next/head";

const jost = Jost({
  subsets: ["latin"],
});

export const metadata = {
  title: "Ambit Finvest",
  description: "Get collateral-free business loans up to ₹50 lakh easily. No collateral needed, making financing simple and accessible. Apply now!",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <Head>
        <title>{metadata.title}</title>
        <meta name="description" content={"Get collateral-free business loans up to ₹50 lakh easily. No collateral needed, making financing simple and accessible. Apply now!"} />
        <meta name="description" content={"Fast business loans in India with competitive rates and quick approval. Apply online for small business loans up to ₹3 crores with Ambit Finvest."} /> 
        <meta name="description" content={"Unsecured Udyam Loans with minimal documentation and fast processing. Apply online at Ambit Finvest for up to ₹50 Lakhs. No collateral needed!"} />
        <meta name="description" content={"Secure up to ₹3 crores with Ambit Finvest's business loans. Ideal for expansion, equipment purchase, or cash flow management with favorable terms."} />
        <meta name="description" content={"Get the best-used car loan for personal and commercial vehicles. Fast and simple application process ensures you get on the road quickly!"} />
        <meta name="description" content={"Fast approval for used commercial vehicle loans with minimal documentation. Get up to ₹35 Lakhs with Ambit Finvest. Apply now!"} />
        <meta name="description" content={"Discover Ambit Finvest's mission, values, and leadership. Providing fast loans tailored to MSMEs, focusing on excellent customer service."} />
        <meta name="description" content={"Access our comprehensive policies, annual reports, and compliance documents, including terms for directors and grievance redressal, available in multiple languages."} />
        <meta name="description" content={"Meet Ambit Finvest's leadership team. Our Board of Directors and key management ensure success and innovation in financial services."} />
        <meta name="description" content={"Join Ambit Finvest's property e-auctions in India. Check schedules, prices, and inspection dates. Place your bids now!"} />
        <meta name="description" content={"Join Ambit Finvest's property e-auctions in India. Check schedules, prices, and inspection dates. Place your bids now!"} />
        <meta name="description" content={"Connect with Ambit Finvest for MSME support. Reach our customer care for queries and assistance. "} />
      </Head>
      <body className={jost.className}>
        {children}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-W47BH9V8"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          ></iframe>
        </noscript>
        <noscript>
          <img
            height="1"
            width="1"
            style={{ display: "none" }}
            src="https://www.facebook.com/tr?id=500942765698315&ev=PageView&noscript=1"
          />
        </noscript>
        <Script async src="https://www.googletagmanager.com/gtag/js?id=G-54P7077FDZ"></Script>
        <Script
          id="google-analytics"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-54P7077FDZ');
            `,
          }}
        />
        <Script
          id="meta-pixel"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              !function(f,b,e,v,n,t,s)
              {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
              n.callMethod.apply(n,arguments):n.queue.push(arguments)};
              if(!f._fbq)f.fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
              n.queue=[];t=b.createElement(e);t.async=!0;
              t.src=v;s=b.getElementsByTagName(e)[0];
              s.parentNode.insertBefore(t,s)}(window, document,'script',
              'https://connect.facebook.net/en_US/fbevents.js');
              fbq('init', '500942765698315');
              fbq('track', 'PageView');
            `,
          }}
        />
        <Script
          id="googleTags"
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-Q4K8R8QL3W"
        />
        <Script
          id="googleTag"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-Q4K8R8QL3W');
            `,
          }}
        />
        <Script
          id="clarity-script"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              (function(c,l,a,r,i,t,y){
                c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
                t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
                y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
              })(window, document, "clarity", "script", "n0hku8zp6e");
            `,
          }}
        />
        <Script
          id="googleTagManager"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              (function(w,d,s,l,i){
                w[l]=w[l]||[];w[l].push({'gtm.start': new Date().getTime(), event:'gtm.js'});
                var f=d.getElementsByTagName(s)[0],
                    j=d.createElement(s), dl=l!='dataLayer'?'&l='+l:'';
                j.async=true; j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;
                f.parentNode.insertBefore(j,f);
              })(window,document,'script','dataLayer','GTM-W47BH9V8');
            `,
          }}
        />
      </body>
    </html>
  );
}
