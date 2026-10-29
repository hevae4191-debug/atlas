import type { NextConfig } from "next";

// Sur Vercel, BACKEND_URL pointe vers l'API (ex : https://atlas-api.onrender.com).
// Le navigateur appelle alors /api/... sur le même domaine que le site :
// la session par cookie reste donc valide. En local, BACKEND_URL est absent.
const backend = (process.env.BACKEND_URL ?? "https://atlas-4-jc6k.onrender.com").replace(/\/+$/, "");

const nextConfig: NextConfig = {
  output: "standalone",
  async rewrites() {
    if (!backend) return [];
    return [{ source: "/api/:path*", destination: `${backend}/api/:path*` }];
  },
};

export default nextConfig;