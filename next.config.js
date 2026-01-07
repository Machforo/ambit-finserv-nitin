/** @type {import('next').NextConfig} */
const { createProxyMiddleware } = require("http-proxy-middleware");

const nextConfig = {
  experimental: {
    missingSuspenseWithCSRBailout: false,
    workerThreads: false,
    cpus: 1,
  },
  // Disable memory-intensive features during build
  swcMinify: true,
  compress: true,
  poweredByHeader: false,
  // Reduce build memory usage
  generateBuildId: () => 'build',
  // Disable static optimization for large pages
  trailingSlash: false,
  // Memory optimization settings
  output: 'standalone',
  // Disable source maps in production to save memory
  productionBrowserSourceMaps: false,
  // Optimize bundle size
  optimizeFonts: true,
  // Additional memory optimizations
  reactStrictMode: false,
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    domains: ["ambittestbucket.s3.eu-north-1.amazonaws.com","s3.ap-south-1.amazonaws.com","ambittestbuckets.s3.ap-south-1.amazonaws.com"],
    formats: ['image/webp', 'image/avif'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },
  webpack: (config, { isServer, dev }) => {
    config.resolve.alias.canvas = false;
    // Memory optimizations for build
    if (!dev) {
      config.optimization = {
        ...config.optimization,
        splitChunks: {
          chunks: 'all',
          maxInitialRequests: 3,
          maxAsyncRequests: 3,
          minSize: 20000,
          maxSize: 100000,
          cacheGroups: {
            vendor: {
              test: /[\\/]node_modules[\\/]/,
              name: 'vendors',
              chunks: 'all',
              maxSize: 100000,
              priority: 10,
            },
            common: {
              name: 'common',
              minChunks: 3,
              chunks: 'all',
              maxSize: 100000,
              priority: 5,
            },
          },
        },
        // Reduce memory usage
        minimize: true,
        usedExports: true,
        sideEffects: false,
        // Additional memory reduction
        moduleIds: 'deterministic',
        chunkIds: 'deterministic',
      };

      // Reduce memory usage during build - stricter limits
      config.performance = {
        hints: false,
        maxEntrypointSize: 250000,
        maxAssetSize: 250000,
      };

      // Optimize for production builds
      config.resolve.fallback = {
        ...config.resolve.fallback,
        fs: false,
        net: false,
        tls: false,
      };
      // Reduce memory by limiting parallel processing
      config.parallelism = 1;
    }

    return config;
  },

  async redirects() {
    return [
{
  source: "/docs/22%20June%202024%20Ambit%20Finvest%20Business%20Standarda%20Hindi%20Delhi%2014x9.pdf",
  destination: "/",
  permanent: true,
},
{
  source: "/docs/22 June 2024 Ambit Finvest Business Standarda Hindi Delhi 14x9.pdf",
  destination: "/",
  permanent: true,
},

{
  source: "/docs/List%20of%20Branches%20as%20on%2016%20Feb%202024%20167%20branch.docx.pdf",
  destination: "/",
  permanent: true,
},
{
  source: "/docs/List of Branches as on 16 Feb 2024 167 branch.docx.pdf",
  destination: "/",
  permanent: true,
},

{
  source: "/docs/BSE-AU%20NCDs-August%202022_signed.pdf",
  destination: "/",
  permanent: true,
},
{
  source: "/docs/BSE-AU NCDs-August 2022_signed.pdf",
  destination: "/",
  permanent: true,
},

{
  source: "/docs/Letter%20to%20BSE%20-%20ISIN_signed.pdf",
  destination: "/",
  permanent: true,
},
{
  source: "/docs/Letter to BSE - ISIN_signed.pdf",
  destination: "/",
  permanent: true,
},

{
  source: "/our-partners",
  destination: "/partnership",
  permanent: true,
},

{
  source: "/docs/SDD%20Compliance%20Certificate%20-%20Sept%202022.pdf",
  destination: "/",
  permanent: true,
},
{
  source: "/docs/SDD Compliance Certificate - Sept 2022.pdf",
  destination: "/",
  permanent: true,
},

{
  source: "/docs/Liquidity%20Risk%20-%20September%202022.pdf",
  destination: "/",
  permanent: true,
},
{
  source: "/docs/Liquidity Risk - September 2022.pdf",
  destination: "/",
  permanent: true,
},

{
  source: "/docs/Audited%20Financial%20Results%20as%20on%20March%2031%202022.pdf",
  destination: "/",
  permanent: true,
},
{
  source: "/docs/Audited Financial Results as on March 31 2022.pdf",
  destination: "/",
  permanent: true,
},

{
  source: "/loans/udyam-loan/eligibility-and-documents",
  destination: "/",
  permanent: true,
},

{
  source: "/docs/Annual%20Report%20-%20FY22.pdf",
  destination: "/",
  permanent: true,
},
{
  source: "/docs/Annual Report - FY22.pdf",
  destination: "/",
  permanent: true,
},

{
  source: "/apply-now",
  destination: "/contact-us",
  permanent: true,
},

{
  source: "/docs/Policy-Prevention_of_Insider_Trading.pdf",
  destination: "/",
  permanent: true,
},

{
  source: "/docs/Notice%20of%20EGM%20-%2017.08.2022.pdf",
  destination: "/",
  permanent: true,
},
{
  source: "/docs/Notice of EGM - 17.08.2022.pdf",
  destination: "/",
  permanent: true,
},

{
  source: "/regulatory-information/annual-reports",
  destination: "/",
  permanent: true,
},

{
  source: "/docs/Newspaper%20Publication%20Intimation_signed.pdf",
  destination: "/",
  permanent: true,
},
{
  source: "/docs/Newspaper Publication Intimation_signed.pdf",
  destination: "/",
  permanent: true,
},

{
  source: "/apply/vyapar",
  destination: "/contact-us",
  permanent: true,
},

{
  source: "/docs/BSE%20-%20AU%20NCDs%20disclosure%20-%2057(1)%20-%20April%202023.pdf",
  destination: "/",
  permanent: true,
},
{
  source: "/docs/BSE - AU NCDs disclosure - 57(1) - April 2023.pdf",
  destination: "/",
  permanent: true,
},

{
  source: "/docs/BSE%20Intimation%20-%20Board%20Meeting%20-%2031.12.2021.pdf",
  destination: "/",
  permanent: true,
},
{
  source: "/docs/BSE Intimation - Board Meeting - 31.12.2021.pdf",
  destination: "/",
  permanent: true,
},

{
  source: "/docs/Letter%20to%20BSE%20-%20Outcome.pdf",
  destination: "/",
  permanent: true,
},
{
  source: "/docs/Letter to BSE - Outcome.pdf",
  destination: "/",
  permanent: true,
},

{
  source: "/docs/Ahmedabad-APRIL-18--2024-page-1.pdf",
  destination: "/",
  permanent: true,
},

{
  source: "/docs/163%20Branch%20-%2016%20Jan.pdf",
  destination: "/",
  permanent: true,
},
{
  source: "/docs/163 Branch - 16 Jan.pdf",
  destination: "/",
  permanent: true,
},

{
  source: "/docs/Reg%2050(1)%20-%20BM%20Intimation%20-%20Final%20-%20signed.pdf",
  destination: "/",
  permanent: true,
},
{
  source: "/docs/Reg 50(1) - BM Intimation - Final - signed.pdf",
  destination: "/",
  permanent: true,
},

{
  source: "/docs/Policy-Preservation_of_Documents.pdf",
  destination: "/",
  permanent: true,
},

{
  source: "/docs/statement%20of%20investor%20compliants%20-%20December%202020.pdf",
  destination: "/",
  permanent: true,
},
{
  source: "/docs/statement of investor compliants - December 2020.pdf",
  destination: "/",
  permanent: true,
},

{
  source: "/docs/Letter%20to%20BSE%20-%20ISIN.pdf",
  destination: "/",
  permanent: true,
},
{
  source: "/docs/Letter to BSE - ISIN.pdf",
  destination: "/",
  permanent: true,
},

{
  source: "/docs/Letter%20to%20BSE%20-%20Reg%2061.pdf",
  destination: "/",
  permanent: true,
},
{
  source: "/docs/Letter to BSE - Reg 61.pdf",
  destination: "/",
  permanent: true,
},

{
  source: "/docs/BSE%20-%20AU%20NCDs%20disclosure%20-%2060(2)_signed.pdf",
  destination: "/",
  permanent: true,
},
{
  source: "/docs/BSE - AU NCDs disclosure - 60(2)_signed.pdf",
  destination: "/",
  permanent: true,
},

{
  source: "/docs/Nawa%20Zamana-%20PUNJABI%20PUBLICATION.pdf",
  destination: "/",
  permanent: true,
},
{
  source: "/docs/Nawa Zamana- PUNJABI PUBLICATION.pdf",
  destination: "/",
  permanent: true,
},

{
  source: "/docs/BSE%20Intimation%20-%20Change%20of%20CS.pdf",
  destination: "/",
  permanent: true,
},
{
  source: "/docs/BSE Intimation - Change of CS.pdf",
  destination: "/",
  permanent: true,
},

{
  source: "/docs/Procedure-%20Return%20of%20property%20documents.pdf",
  destination: "/",
  permanent: true,
},
{
  source: "/docs/Procedure- Return of property documents.pdf",
  destination: "/",
  permanent: true,
},

{
  source: "/docs/Mumbai-APRIL-18--2024-page-21.pdf",
  destination: "/",
  permanent: true,
},

{
  source: "/docs/BSE%20-%20AU%20NCDs%20disclosure%20-%2057(1)%20-%20September%202023.pdf",
  destination: "/",
  permanent: true,
},
{
  source: "/docs/BSE - AU NCDs disclosure - 57(1) - September 2023.pdf",
  destination: "/",
  permanent: true,
},

{
  source: "/docs/Liquidity%20Risk%20-%20March%202022.pdf",
  destination: "/",
  permanent: true,
},
{
  source: "/docs/Liquidity Risk - March 2022.pdf",
  destination: "/",
  permanent: true,
},

{
  source: "/docs/20240423_7.pdf",
  destination: "/",
  permanent: true,
},

{
  source: "/docs/BSE%20-%20AU%20NCDs%20disclosure%20-%2057(1)%20-%20May%202023.pdf",
  destination: "/",
  permanent: true,
},
{
  source: "/docs/BSE - AU NCDs disclosure - 57(1) - May 2023.pdf",
  destination: "/",
  permanent: true,
},

{
  source: "/blog/types-of-business-loans-in-ind",
  destination: "/secured-business-loan",
  permanent: true,
},

{
  source: "/docs/MEHAMIA%20NIWAR%20COMPANY%20AUCTION%20NOTICE%20WITH%20GPO%20SLIP.pdf",
  destination: "/",
  permanent: true,
},
{
  source: "/docs/MEHAMIA NIWAR COMPANY AUCTION NOTICE WITH GPO SLIP.pdf",
  destination: "/",
  permanent: true,
},

{
  source: "/docs/Schedule_of_Charges_otherInfo.pdf",
  destination: "/",
  permanent: true,
},

{
  source: "/docs/BSE-AU%20NCDs-February%202022.pdf",
  destination: "/",
  permanent: true,
},
{
  source: "/docs/BSE-AU NCDs-February 2022.pdf",
  destination: "/",
  permanent: true,
},

{
  source: "/docs/page3%20(18-04-2024).pdf",
  destination: "/",
  permanent: true,
},
{
  source: "/docs/page3 (18-04-2024).pdf",
  destination: "/",
  permanent: true,
},

{
  source: "/docs/Letter%20to%20BSE%20-%20Outcome%20of%20meeting.pdf",
  destination: "/",
  permanent: true,
},
{
  source: "/docs/Letter to BSE - Outcome of meeting.pdf",
  destination: "/",
  permanent: true,
},

{
  source: "/docs/Letter%20to%20BSE%20-%20Outcome%20of%20meeting%20-%20May%2012,%202023.pdf",
  destination: "/",
  permanent: true,
},
{
  source: "/'",
  destination: "/",
  permanent: true,
},
{
  source: "/docs/Letter to BSE - Outcome of meeting - May 12, 2023.pdf",
  destination: "/",
  permanent: true,
},

{
  source: "/docs/BSE%20-%20AU%20NCDs%20disclosure%20-%2057(1)%20(1)_Signed.pdf",
  destination: "/",
  permanent: true,
},
{
  source: "/docs/BSE - AU NCDs disclosure - 57(1) (1)_Signed.pdf",
  destination: "/",
  permanent: true,
},

{
  source: "/docs/Appendix_I-December_2020.pdf",
  destination: "/",
  permanent: true,
},

{
  source: "/docs/Disclosure-Annual_Return_in_Form_MGT-7.pdf",
  destination: "/",
  permanent: true,
},

{
  source: "/loans/vyapar-loan/features",
  destination: "/secured-business-loan",
  permanent: true,
},

{
  source: "/docs/list%20of%20branches%20163%20on%2008th%20Jan.pdf",
  destination: "/secured-business-loan",
  permanent: true,
},
{
  source: "/docs/list of branches 163 on 08th Jan.pdf",
  destination: "/secured-business-loan",
  permanent: true,
},
      {
  source: "/business-loan-emi-calculator",
  destination: "/unsecured-business-loan",
  permanent: true,
},
{
  source: "/sme-finance",
  destination: "/",
  permanent: true,
},
{
  source: "/docs/List%20of%20Branches.pdf",
  destination: "/",
  permanent: true,
},
{
  source: "/docs/List of Branches.pdf",
  destination: "/",
  permanent: true,
},
          {
          source: "/docs/publication%20english%20-1.pdf",
          destination: "/",
          permanent: true,
          },
          {
          source: "/docs/publication english -1.pdf",
          destination: "/",
          permanent: true,
          },
          {
          source: "/docs/Policy%20-%20Corporate%20Social%20Responsibility%20-%2029-05-2023.pdf",
          destination: "/",
          permanent: true,
          },
          {
          source: "/docs/Policy - Corporate Social Responsibility - 29-05-2023.pdf",
          destination: "/",
          permanent: true,
          },
          {
          source: "/docs/BSE%20-%20AU%20NCDs%20disclosure%20-%2057(4)_March_2023.pdf",
          destination: "/",
          permanent: true,
          },
          {
          source: "/docs/BSE - AU NCDs disclosure - 57(4)_March_2023.pdf",
          destination: "/",
          permanent: true,
          },
          {
          source: "/loans/udyam-loan/overv",
          destination: "/secured-business-loan",
          permanent: true,
          },
          {
          source: "/docs/Certificate%20under%20Reg%2061.pdf",
          destination: "/",
          permanent: true,
          },
          {
          source: "/docs/Certificate under Reg 61.pdf",
          destination: "/",
          permanent: true,
          },
          {
          source: "/docs/Annual%20Report%20FY%2023.pdf",
          destination: "/",
          permanent: true,
          },
          {
          source: "/docs/Annual Report FY 23.pdf",
          destination: "/",
          permanent: true,
          },
          {
          source: "/docs/Grievance_Redressal_Policy_with_NO_details-April_2021.pdf",
          destination: "/",
          permanent: true,
          },
          {
          source: "/docs/Grievance_Redressal_Policy_with_NO_details-April_2021.pdf",
          destination: "/",
          permanent: true,
          },
          {
          source: "/docs/Policy-Interest_Rate.pdf",
          destination: "/",
          permanent: true,
          },
          {
          source: "/docs/Policy-Interest_Rate.pdf",
          destination: "/",
          permanent: true,
          },
          {
          source: "/docs/Grievance_Redressal_Policy_with_NO_details-March_2021.pdf",
          destination: "/",
          permanent: true,
          },
          {
          source: "/docs/Grievance_Redressal_Policy_with_NO_details-March_2021.pdf",
          destination: "/",
          permanent: true,
          },
          {
          source: "/commercial-vehicle-loans",
          destination: "/used-commercial-vehicle-loan",
          permanent: true,
          },
          {
          source: "/commercial-vehicle-loans",
          destination: "/used-commercial-vehicle-loan",
          permanent: true,
          },
          {
          source: "/loans",
          destination: "/",
          permanent: true,
          },
          {
          source: "/blog/business-loans-types-eligibili",
          destination: "/blog/new-year-business-expansion-plan",
          permanent: true,
          },
          {
          source: "/docs/List%20of%20Branches%20as%20on%2012%20Feb%202024%20165%20branch.pdf",
          destination: "/",
          permanent: true,
          },
          {
          source: "/docs/List of Branches as on 12 Feb 2024 165 branch.pdf",
          destination: "/",
          permanent: true,
          },
          {
          source: "/user/login",
          destination: "/contact-us",
          permanent: true,
          },
          {
          source: "/docs/Reg%2050(1)%20-%20Operations%20committee%20meeting%20intimation.pdf",
          destination: "/",
          permanent: true,
          },
          {
          source: "/docs/Reg 50(1) - Operations committee meeting intimation.pdf",
          destination: "/",
          permanent: true,
          },
          {
          source: "/docs/BSE%20Intimation%20-%20Board%20meeting%20-%2010.11.2021.pdf",
          destination: "/",
          permanent: true,
          },
          {
          source: "/docs/BSE Intimation - Board meeting - 10.11.2021.pdf",
          destination: "/",
          permanent: true,
          },
      {
        source: "/contact-us/",
        has: [
          {
            type: "query",
            key: "page_id",
          },
        ],
        destination: "/contact-us",
        permanent: true,
      },
      {
      source: "/privacy-policy/",
      has: [
        {
          type: "query",
          key: "page_id",
        },
      ],
      destination: "/privacy-policy",
      permanent: true, // 308 redirect
    },
      {
        source: "/contact-us/",
        has: [
          {
            type: "query",
            key: "page_id",
          },
        ],
        destination: "/contact-us",
        permanent: true,
      },
      {
      source: "/privacy-policy/",
      has: [
        {
          type: "query",
          key: "page_id",
        },
      ],
      destination: "/privacy-policy",
      permanent: true, // 308 redirect
    },
      {
        source: "/RegulatoryInformation",
        destination: "/regulatory-information",
        permanent: true,
      },
      {
        source: "/connector_onboarding",
        destination: "/connector-onboarding",
        permanent: true,
      },
      {
        source: "/loans/udyam-loan/overview",
        destination: "/unsecured-business-loan",
        permanent: true,
      },
      {
        source: "/loans/vyapar-loan/overview",
        destination: "/secured-business-loan",
        permanent: true,
      },
      {
        source: "/loans/parivahan-loan/overview",
        destination: "/used-commercial-vehicle-loan",
        permanent: true,
      },
      {
        source: "/topup_loan",
        destination: "/topup-loan",
        permanent: true,
      },
    ];
  },

  async rewrites() {
    return [
      // first two entries are for redirecting user to admin
      {
        source: "/admin",
        destination: "https://main.d1dq0tgcmdwyvd.amplifyapp.com/admin"
      },
      {
        source: "/admin/:path*",
        
        destination: "https://main.d1dq0tgcmdwyvd.amplifyapp.com/admin/:path*",
      },
      {
        source: "/api/getBankList",
        // destination: "https://nupaybiz.com/uat/api/EMandate/getBankList",
        destination: "https://nupaybiz.com/autonach/api/EMandate/getBankList"
      },
      {
        source: "/api/getToken",
        // destination: "https://nupaybiz.com/uat/Auth/token",
        destination: "https://nupaybiz.com/autonach/Auth/token"
      },
      {
        source: "/api/RegisterMandate/collectMandateDetails",
        // destination: "https://nupaybiz.com/uat/api/EMandate/eManadate",
        // destination: "https://nupaybiz.com/uat/api/RegisterMandate/collectMandateDetails",
        destination: "https://nupaybiz.com/autonach/api/EMandate/eManadate"
      },
      {
        source: "/api/unified/v2/send",
        destination: "https://api.goinfinito.com/unified/v2/send",
      },
      {
        source: "/api/user-manual",
        destination:"https://ambittestbucket.s3.eu-north-1.amazonaws.com/FAQs+related+to+your+loan+account.pdf"
      },
      {
        source: "/api/simplify360/createticket",
        destination: "https://data3.simplify360.com/bmapi/feedbackform/v1/createticket",
      }
    ];
  },

  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "X-Frame-Options",
            value: "SAMEORIGIN",
          },
          {
            key: "Content-Security-Policy",
            value: "frame-ancestors 'self'",
          },
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
        ],
      },
    ];
  },
};

module.exports = nextConfig;
