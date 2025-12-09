import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const nextConfig: NextConfig = {
    eslint: {
        ignoreDuringBuilds: true,
    },
    images: {
        remotePatterns: [
            {
                protocol: "http",
                hostname: "localhost",
                port: "8001",
                pathname: "/uploads/**",
            },
        ],
    },
    experimental: {},
    env: {
        NEXT_BASE_URL: "https://api.dimahandle.eco/api",
        NEXT_UPLOAD_URL: "https://api.dimahandle.eco/upload/",
        NEXT_IMAGE_URL: "https://api.dimahandle.eco",
        // NEXT_BASE_URL: "http://localhost:8001/api",
        // NEXT_UPLOAD_URL: "http://localhost:8001/upload/",
        // NEXT_IMAGE_URL: "http://localhost:8001",
        NEXT_CIPHER: "di/\/\@#@/\/d!3",
    },
    output: "standalone", // ✅ add this line for static export
    distDir: "out",   // optional: where exported files go
};

const withNextIntl = createNextIntlPlugin();
export default withNextIntl(nextConfig);
