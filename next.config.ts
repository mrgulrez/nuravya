import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Keep framework-generated agent instruction files out of the source tree.
  agentRules: false,
  // Only use static export when building specifically for the Android APK
  ...(process.env.CAPACITOR_BUILD === 'true' ? { output: "export" } : {}),
  images: {
    unoptimized: true,
  },
  // The blog and careers pages were removed; keep old links working on the web.
  ...(process.env.CAPACITOR_BUILD === 'true' ? {} : {
    async redirects() {
      return ["/blog", "/careers"].map((source) => ({ source, destination: "/about", permanent: false }));
    },
  }),
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "Cross-Origin-Opener-Policy",
            value: "same-origin-allow-popups",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
