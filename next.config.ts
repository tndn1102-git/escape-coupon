import type { NextConfig } from "next";
import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";

const nextConfig: NextConfig = {
  serverExternalPackages: ["@prisma/client", ".prisma/client"],
};

export default nextConfig;

// next dev 에서도 getCloudflareContext()(D1 바인딩)를 쓸 수 있게 한다
initOpenNextCloudflareForDev();
