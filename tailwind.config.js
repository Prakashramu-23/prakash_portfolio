/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            fontFamily: {
                sans: ['Inter', 'system-ui', 'sans-serif'],
                mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
            },
            colors: {
                primary: {
                    50: 'hsl(270, 100%, 95%)',
                    100: 'hsl(270, 100%, 90%)',
                    200: 'hsl(270, 100%, 80%)',
                    300: 'hsl(270, 100%, 70%)',
                    400: 'hsl(270, 100%, 60%)',
                    500: 'hsl(270, 100%, 50%)',
                    600: 'hsl(270, 100%, 40%)',
                    700: 'hsl(270, 100%, 30%)',
                },
                accent: {
                    purple: 'hsl(270, 100%, 65%)',
                    violet: 'hsl(280, 100%, 60%)',
                    magenta: 'hsl(290, 100%, 55%)',
                    pink: 'hsl(310, 100%, 60%)',
                    cyan: 'hsl(185, 100%, 55%)',
                    green: 'hsl(150, 100%, 50%)',
                },
                dark: {
                    900: 'hsl(0, 0%, 2%)',
                    800: 'hsl(0, 0%, 5%)',
                    700: 'hsl(270, 10%, 10%)',
                    600: 'hsl(270, 8%, 15%)',
                    500: 'hsl(270, 6%, 22%)',
                }
            },
            animation: {
                'float': 'float 6s ease-in-out infinite',
                'pulse-glow': 'pulseGlow 2s ease-in-out infinite',
                'gradient': 'gradient 8s ease infinite',
            },
            keyframes: {
                float: {
                    '0%, 100%': { transform: 'translateY(0px)' },
                    '50%': { transform: 'translateY(-20px)' },
                },
                pulseGlow: {
                    '0%, 100%': { opacity: 0.4 },
                    '50%': { opacity: 1 },
                },
                gradient: {
                    '0%, 100%': { backgroundPosition: '0% 50%' },
                    '50%': { backgroundPosition: '100% 50%' },
                },
            },
        },
    },
    plugins: [],
}
