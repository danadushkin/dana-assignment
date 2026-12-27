import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // keep the assignment out of search engines (with the robots meta in layout.tsx)
  async headers() {
    return [{ source: "/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] }];
  },
};

export default nextConfig;
