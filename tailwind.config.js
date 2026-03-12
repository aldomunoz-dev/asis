/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                accent: 'var(--color-acento)',
                primary: 'var(--color-primario)',
                secondary: 'var(--color-secundario)',
                dark: 'var(--color-texto-principal)',
            }
        },
    },
    plugins: [],
}
