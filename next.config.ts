import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const nextConfig: NextConfig = {
    eslint: {
        ignoreDuringBuilds: true,
    },
    images: {},
    experimental: {},
    env: {
        NEXT_BASE_URL: "http://localhost:8001/api",
        NEXT_UPLOAD_URL: "http://localhost:8001/upload/",
        NEXT_IMAGE_URL: "http://localhost:8001",
        NEXT_CIPHER: "di/\/\@#@/\/d!3",
    },
};

const withNextIntl = createNextIntlPlugin();
export default withNextIntl(nextConfig);
