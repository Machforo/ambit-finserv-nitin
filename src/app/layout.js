import "./globals.css";
import { Jost } from "next/font/google";
import Head from "next/head";
import Script from "next/script";

const jost = Jost({
  subsets: ["latin"],
});

export const metadata = {
  title: "Business Loans for MSMEs in India | Ambit Finvest",
  description:
    "Get fast business loans up to ₹3 Cr for your MSME in India. Ambit Finvest offers quick approvals, flexible terms, and dedicated support. Apply today",
  keywords:
    "fast business loans, ambit finvest business loan, ambit finvest, business loan for msme",
  alternates: {
    canonical: "https://finvest.ambit.co/",
  },
  openGraph: {
    title: "Business Loans for MSMEs in India | Ambit Finvest",
    description:
      "Get fast business loans up to ₹3 Cr for your MSME in India. Ambit Finvest offers quick approvals, flexible terms, and dedicated support. Apply today",
    url: "https://finvest.ambit.co",
    siteName: "Ambit Finvest",
  },
  twitter: {
    card: "Business Loans for MSMEs in India | Ambit Finvest",
    title: "Business Loans for MSMEs in India | Ambit Finvest",
    description:
      "Get fast business loans up to ₹3 Cr for your MSME in India. Ambit Finvest offers quick approvals, flexible terms, and dedicated support. Apply today",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <Head>
        <title>{metadata.title}</title>
        <meta name="description" content={metadata.description} />
      </Head>
      <body className={jost.className}>
        {children}

        {/* Google Analytics */}
        <Script
          id="custom-external-script"
          src="https://af661eb2-pm-assets-cdn.s3.amazonaws.com/resource736948.7786346602.js"
          strategy="afterInteractive"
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
          id="conversion-tracking"
          dangerouslySetInnerHTML={{
            __html: `
              gtag('event', 'conversion', {
                'send_to': 'AW-11050235143/WFRPCILUnccZEIfqlJUp',
                'value': 1.0,
                'currency': 'INR'
              });
            `,
          }}
        />

        {/* Microsoft Clarity */}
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

        {/* Google Tag Manager */}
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

        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-W47BH9V8"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          ></iframe>
        </noscript>

        {/* Facebook Pixel */}
        <Script
          id="facebook-pixel"
          dangerouslySetInnerHTML={{
            __html: `
              !function(f,b,e,v,n,t,s)
              {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
              n.callMethod.apply(n,arguments):n.queue.push(arguments)};
              if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
              n.queue=[];t=b.createElement(e);t.async=!0;
              t.src=v;s=b.getElementsByTagName(e)[0];
              s.parentNode.insertBefore(t,s)}(window, document,'script',
              'https://connect.facebook.net/en_US/fbevents.js');
              fbq('init', '500942765698315');
              fbq('track', 'PageView');
            `,
          }}
        />

        {/* Meta Pixel Code */}
        <Script
          id="meta-pixel"
          dangerouslySetInnerHTML={{
            __html: `
              !function(f,b,e,v,n,t,s)
              {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
              n.callMethod.apply(n,arguments):n.queue.push(arguments)};
              if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
              n.queue=[];t=b.createElement(e);t.async=!0;
              t.src=v;s=b.getElementsByTagName(e)[0];
              s.parentNode.insertBefore(t,s)}(window, document,'script',
              'https://connect.facebook.net/en_US/fbevents.js');
              fbq('init', '799887785949895');
              fbq('track', 'PageView');
            `,
          }}
        />
        <noscript>
          <img 
            height="1" 
            width="1" 
            style={{ display: 'none' }}
            src="https://www.facebook.com/tr?id=799887785949895&ev=PageView&noscript=1"
            alt=""
          />
        </noscript>

        {/* JSON-LD Schema */}
        <Script
          id="schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "Ambit Finvest",
              legalName: "Ambit Finvest Private Limited",
              url: "https://finvest.ambit.co/",
              logo: "https://finvest.ambit.co/_next/image?url=%2F_next%2Fstatic%2Fmedia%2FlogoHF.bd0b2e49.png&w=384&q=75",
              description:
                "Ambit Finvest Private Limited is a leading NBFC in India, dedicated to empowering MSMEs with innovative, tailored financial solutions. Offering secured and unsecured business loans, used vehicle loans, and advanced credit assessment, we provide fast, hassle-free funding with exceptional customer support, driving business growth since 2006.",
              foundingDate: "2006-07-24",
              industry: "Non-Banking Financial Company (NBFC)",
              parentOrganization: {
                "@type": "Organization",
                name: "Ambit Group",
                url: "https://www.ambit.co/",
              },
              contactPoint: [
                {
                  "@type": "ContactPoint",
                  telephone: "+91-9115998000",
                  contactType: "Customer Service",
                  email: "customercare@ambit.co",
                  areaServed: "IN",
                  availableLanguage: ["en"],
                },
              ],
              address: [
                {
                  "@type": "PostalAddress",
                  name: "Registered Office",
                  streetAddress:
                    "Ambit House, 449, Senapati Bapat Marg, Lower Parel",
                  addressLocality: "Mumbai",
                  addressRegion: "Maharashtra",
                  postalCode: "400013",
                  addressCountry: "IN",
                },
                {
                  "@type": "PostalAddress",
                  name: "Corporate Office",
                  streetAddress:
                    "Kanakia Wall Street - 5th floor, A 506-510, Andheri-Kurla Road, Andheri East",
                  addressLocality: "Mumbai",
                  addressRegion: "Maharashtra",
                  postalCode: "400093",
                  addressCountry: "IN",
                },
              ],
              sameAs: [
                "https://www.facebook.com/ambitfinvest",
                "https://www.instagram.com/ambitfinvestofficial?igshid=MzRlODBiNWFlZA==",
                "https://www.linkedin.com/company/ambit-private-limited/?originalSubdomain=in",
              ],
            }),
          }}
        />
      </body>
    </html>
  );
}
