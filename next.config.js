/** @type {import('next').NextConfig} */
const { createProxyMiddleware } = require("http-proxy-middleware");

const nextConfig = {
  experimental: {
    missingSuspenseWithCSRBailout: false,
  },
  images: {
    domains: ["ambittestbucket.s3.eu-north-1.amazonaws.com","s3.ap-south-1.amazonaws.com","ambittestbuckets.s3.ap-south-1.amazonaws.com"],
  },
  webpack: (config) => {
    config.resolve.alias.canvas = false;
    
    // Optimize webpack for memory usage
    config.optimization = {
      ...config.optimization,
      splitChunks: {
        chunks: 'all',
        cacheGroups: {
          vendor: {
            test: /[\\/]node_modules[\\/]/,
            name: 'vendors',
            chunks: 'all',
          },
        },
      },
    };

    // Exclude large files from build
    config.module.rules.push({
      test: /\.(png|jpe?g|gif|svg)$/i,
      exclude: /public\/business-cards/,
      use: [
        {
          loader: 'file-loader',
          options: {
            publicPath: '/_next/static/images/',
            outputPath: 'static/images/',
          },
        },
      ],
    });

    return config;
  },

  async redirects() {
    return [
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
};

module.exports = nextConfig;
