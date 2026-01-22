/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    darkMode: 'class',
    theme: {
        extend: {
            colors: {
                primary: "#1F6AFF", // Electric Blue
                action: "#1F6AFF",

                // Core Dark Palette
                navy: {
                    900: "#0B1C2D", // Midnight Navy (Background)
                    800: "#12263A", // Deep Blue Slate (Secondary Surface)
                    700: "#162E44", // Charcoal Blue (Elevated Card)
                    600: "#223A52", // Soft Steel (Border)
                    sidebar: "#0F2338", // Admin Sidebar
                },

                // Functional Colors
                success: "#22C55E", // Signal Green
                warning: "#F59E0B", // Amber Glow
                danger: "#EF4444", // Emergency Red
                sos: "#EF4444",

                // Text
                "text-primary": "#FFFFFF",
                "text-secondary": "#94A3B8", // Cool Grey

                // Legacy/Aliases to minimize breakage
                dark: "#0B1C2D",
                surface: "#12263A",
                glass: "rgba(18, 38, 58, 0.6)",
            },
            borderRadius: {
                xl: '1.25rem',
                '2xl': '1.75rem',
            },
            boxShadow: {
                glass: '0 8px 32px rgba(0, 0, 0, 0.12)',
            },
            backdropBlur: {
                xs: '2px',
            }
        },
    },
    plugins: [],
}
