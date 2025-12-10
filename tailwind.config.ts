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
                    DEFAULT: "#DE4538",
                    50: "#fde8e6",
                    100: "#fbd1cd",
                    200: "#f7a39b",
                    300: "#f37569",
                    400: "#ef4737",
                    500: "#DE4538",
                    600: "#b2372d",
                    700: "#862922",
                    800: "#5a1b17",
                    900: "#2e0e0c",
                    foreground: "#ffffff"
                },
                secondary: {
                    DEFAULT: "#30384A",
                    50: "#e8e9ed",
                    100: "#d1d4db",
                    200: "#a3a9b7",
                    300: "#757e93",
                    400: "#47536f",
                    500: "#30384A",
                    600: "#262d3b",
                    700: "#1d222c",
                    800: "#13171e",
                    900: "#0a0b0f",
                    foreground: "#ffffff"
                },
                text: {
                    DEFAULT: "#30384A",
                    secondary: "#5b6a67",
                    muted: "#7f8c8a",
                    link: "#DE4538",
                    danger: "#DE4538"
                },
                background: {
                    DEFAULT: "#ffffff",
                }
            }
        },
    },
    plugins: [
        // require('@tailwindcss/line-clamp'),
        heroui({
        themes: {
            light: {
                extend: "light",
                colors: {
                    background: {
                        DEFAULT: "#ffffff",
                        foreground: "#30384A"
                    },
                    primary: {
                        DEFAULT: "#DE4538",
                        50: "#fde8e6",
                        foreground: "#ffffff"
                    },
                    secondary: {
                        DEFAULT: "#30384A",
                        50: "#e8e9ed",
                        foreground: "#ffffff"
                    },
                    danger: {
                        DEFAULT: '#DE4538',
                        50: '#fde8e6'
                    },
                    focus: "#DE4538",
                },
            },
        },
    })],
};
export default config;