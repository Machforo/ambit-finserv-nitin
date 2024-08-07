/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    missingSuspenseWithCSRBailout: false,
  },
  async redirects() {
    return [
      {
        source: '/RegulatoryInformation',
        destination: '/regulatory-information',
        permanent: true, // Set to true for a 301 redirect, or false for a 302 redirect
      },
      {
        source: '/loans/udyam-loan/overview',
        destination: '/unsecured-business-loan',
        permanent: true, // Set to true for a 301 redirect, or false for a 302 redirect
      },
      {
        source: '/loans/vyapar-loan/overview',
        destination: '/secured-business-loan',
        permanent: true, // Set to true for a 301 redirect, or false for a 302 redirect
      },
      {
        source: '/loans/parivahan-loan/overview',
        destination: '/used-commercial-vehicle-loan',
        permanent: true, // Set to true for a 301 redirect, or false for a 302 redirect
      },


    ];
  },
};

module.exports = nextConfig;
