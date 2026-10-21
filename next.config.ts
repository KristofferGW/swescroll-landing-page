import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // lib/og-font.ts reads the .ttf files at runtime with a path built from
  // process.cwd(), which the trace can't follow on its own. /[source] is
  // rendered on demand, so its Open Graph image would 500 without them.
  outputFileTracingIncludes: {
    "/**/opengraph-image": ["./fonts/*.ttf"],
  },
};

export default nextConfig;
