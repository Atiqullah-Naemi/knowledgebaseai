import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  serverExternalPackages: ["pdf-parse", "@napi-rs/canvas"],
  experimental: {
    // Allow a 20 MB document plus its multipart form fields and headers.
    proxyClientMaxBodySize: "21mb",
  },
}

export default nextConfig
