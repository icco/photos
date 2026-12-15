// @ts-check

const port = process.env.PORT || "8080";

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "standalone",
  // Bundled (turbopack) node-fetch inside the GCS auth stack breaks on node
  // 26 (ERR_STREAM_PREMATURE_CLOSE on every token fetch); run it unbundled.
  serverExternalPackages: ["@google-cloud/storage"],
  poweredByHeader: false,
  trailingSlash: false,
  productionBrowserSourceMaps: true,
  reactStrictMode: true,
  env: {
    PORT: port,
  },
  logging: {
    fetches: {
      fullUrl: true,
    },
  },
  async redirects() {
    return [
      {
        source: "/about",
        destination: "https://natwelch.com/wiki/about",
        permanent: true,
      },
      {
        source: "/privacy",
        destination: "https://natwelch.com/wiki/privacy-policy",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "NEL",
            value: JSON.stringify({ report_to: "default", max_age: 2592000 }),
          },
          {
            key: "Report-To",
            value: JSON.stringify({
              group: "default",
              max_age: 10886400,
              endpoints: [
                { url: `https://reportd.natwelch.com/report/photos` },
              ],
            }),
          },
          {
            key: "Reporting-Endpoints",
            value: 'default="https://reportd.natwelch.com/reporting/photos"',
          },
        ],
      },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.natwelch.com",
        port: "",
        pathname: "/photos/**",
      },
    ],
  },
  experimental: {},
};

module.exports = nextConfig;
