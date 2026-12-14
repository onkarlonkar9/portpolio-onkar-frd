/** @type {import("next").NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.coreopsinsights.space" }],
        destination: "https://coreopsinsights.space/:path*",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/styles/site.css",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=86400, stale-while-revalidate=604800",
          },
        ],
      },
      {
        source: "/images/:path*.webp",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=604800, stale-while-revalidate=86400",
          },
        ],
      },
    ];
  },
  async rewrites() {
    return {
      beforeFiles: [
        {
          source: "/",
          destination:
            "/stitch_webpage_redesign_project/onkar_lonkar_homepage/code.html",
        },
        {
          source: "/about",
          destination:
            "/stitch_webpage_redesign_project/onkar_lonkar_about/code.html",
        },
        {
          source: "/services",
          destination:
            "/stitch_webpage_redesign_project/onkar_lonkar_services/code.html",
        },
        {
          source: "/approach",
          destination:
            "/stitch_webpage_redesign_project/onkar_lonkar_my_approach/code.html",
        },
        {
          source: "/booking",
          destination:
            "/stitch_webpage_redesign_project/onkar_lonkar_booking/code.html",
        },
        {
          source: "/contact",
          destination:
            "/stitch_webpage_redesign_project/onkar_lonkar_contact/code.html",
        },
        {
          source: "/safety",
          destination:
            "/stitch_webpage_redesign_project/onkar_lonkar_safety_disclaimer/code.html",
        },
        {
          source: "/privacy",
          destination:
            "/stitch_webpage_redesign_project/onkar_lonkar_privacy_policy/code.html",
        },
      ],
    };
  },
};
export default nextConfig;
