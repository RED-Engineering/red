import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ["@google/model-viewer"],
  outputFileTracingIncludes: {
    "/api/free/claim": ["./private/free/press-brake-tool-rack/package.zip"],
    "/api/free/download": ["./private/free/press-brake-tool-rack/package.zip"],
    "/api/hero-model": ["./src/assets/hero-assembly.glb"],
  },
  async redirects() {
    return [
      { source: "/products/digital-product", destination: "/products/press-brake-tool-rack", permanent: true },
      { source: "/shop", destination: "/products", permanent: false },
      { source: "/cart", destination: "/products", permanent: false },
    ];
  },
};

export default nextConfig;
