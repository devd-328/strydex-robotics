import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // shortcut: brand images are served from the live site; copy into /public once the client OKs it
  images: { remotePatterns: [{ protocol: "https", hostname: "www.strydex.tech", pathname: "/assets/**" }] },
};

export default nextConfig;
