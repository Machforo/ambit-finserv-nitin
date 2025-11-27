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
