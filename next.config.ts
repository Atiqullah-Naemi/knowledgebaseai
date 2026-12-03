import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  experimental: {
    // Allow a 20 MB document plus its multipart form fields and headers.
    proxyClientMaxBodySize: "21mb",
  },
}

export default nextConfig
