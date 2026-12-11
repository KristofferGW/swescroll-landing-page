import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Content-Security-Policy", value: "frame-ancestors 'self'" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=()",
  },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // lib/og-font.ts reads the .ttf files at runtime with a path built from
  // process.cwd(), which the trace can't follow on its own. /[source] is
  // rendered on demand, so its Open Graph image would 500 without them.
  outputFileTracingIncludes: {
    "/**/opengraph-image": ["./fonts/*.ttf"],
  },
  async redirects() {
    return [
      // The quiz is gone, but links to it are still out on social media.
      { source: "/citizenship-test", destination: "/", permanent: true },
    ];
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
