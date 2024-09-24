/** @type {import('next').NextConfig} */
const { createProxyMiddleware } = require('http-proxy-middleware');

const nextConfig = {
  experimental: {
    missingSuspenseWithCSRBailout: false,
  },
  images: {
    domains: ['ambittestbucket.s3.eu-north-1.amazonaws.com'],
  },
  async redirects() {
    return [
      {
        source: '/RegulatoryInformation',
        destination: '/regulatory-information',
        permanent: true,
      },
      {
        source: '/loans/udyam-loan/overview',
        destination: '/unsecured-business-loan',
        permanent: true,
      },
      {
        source: '/loans/vyapar-loan/overview',
        destination: '/secured-business-loan',
        permanent: true,
      },
      {
        source: '/loans/parivahan-loan/overview',
        destination: '/used-commercial-vehicle-loan',
        permanent: true,
      },
    ];
  },
  
  async rewrites() {
    return [
      {
        source: '/api/getBankList',
        destination: 'https://nupaybiz.com/uat/api/EMandate/getBankList'
      },
      {
        source: '/api/getToken',
        destination: 'https://nupaybiz.com/uat/Auth/token'
      },
      {
        source: '/api/RegisterMandate/collectMandateDetails',
        destination: 'https://nupaybiz.com/uat/api/RegisterMandate/collectMandateDetails'
      },
      {
        source: '/unified/v2/send',
        destination: 'https://api.goinfinito.com/unified/v2/send'
      },
    ];
  },
};

module.exports = nextConfig;
