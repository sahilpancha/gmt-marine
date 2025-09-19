import { heroui } from "@heroui/react";
import { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./src/**/*.{js,ts,jsx,tsx,mdx}",
        "./node_modules/@heroui/theme/dist/**/*.{js,ts,jsx,tsx}"
    ],
    theme: {
        extend: {
            colors: {
                primary: {
                    // DEFAULT: "#0F512D",
                    DEFAULT: "#8DC84B",
                    50: "#8DC84B",
                    foreground: "#ffffff"
                }
            }
        },
    },
    plugins: [heroui({
        themes: {
            light: {
                extend: "light", // <- inherit default values from dark theme
                colors: {
                    background: {
                        DEFAULT: "#f5f8f6",
                        foreground: "#111418"
                    },
                    primary: {
                        DEFAULT: "#8DC84B",
                        50: "#8DC84B",
                        foreground: "#ffffff"
                    },
                    secondary: {
                        DEFAULT: "#0c68ff",
                        50: "#0c68ff",
                    },
                    danger: {
                        DEFAULT: '#fc0303',
                        50: '#ffd4d4'
                    },
                    focus: "#F182F6",
                },
            },
        },
    })],
};
export default config;