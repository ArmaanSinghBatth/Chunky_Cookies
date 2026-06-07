import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Enable styled-jsx for CookieCard hover effects
  compiler: {
    styledComponents: false,
  },
};

export default nextConfig;
