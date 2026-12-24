/**
 * Identidade do MenuBuilder: a mesa da cantina.
 * - `tinta`: neutros puxados para o vinho. `slate` e `gray` apontam para a mesma escala,
 *   assim qualquer tela fica no mesmo tom.
 * - `molho`: o vermelho da marca. `brand` e `primary` são apelidos dele.
 * - `manjericao`: sucesso e o que está ativo.
 * @type {import('tailwindcss').Config}
 */
const tinta = {
  50: '#F9F6F5', 100: '#F1ECEA', 200: '#E3DBD8', 300: '#CCBFBB', 400: '#85736D',
  500: '#6B5A54', 600: '#574741', 700: '#41332E', 800: '#2E211D', 900: '#201412',
};
const molho = {
  50: '#FDF2F0', 100: '#FBE0DC', 200: '#F5BFB8', 300: '#EB9388', 400: '#E05F50',
  500: '#CF2E20', 600: '#B32318', 700: '#921B12', 800: '#77160F', 900: '#5C110B',
};
const manjericao = {
  50: '#EFF6EF', 100: '#DCEBDD', 200: '#B9D6BC', 500: '#3D7F49', 600: '#2F6B3B', 700: '#26562F', 800: '#1E4526',
};

module.exports = {
  content: ["./src/**/*.{html,ts}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Figtree Variable"', 'system-ui', 'sans-serif'],
        display: ['Caprasimo', 'Georgia', 'serif'],
      },
      colors: {
        slate: tinta,
        gray: tinta,
        red: molho,
        green: manjericao,
        primary: { DEFAULT: molho[500], hover: molho[600], light: molho[50] },
        brand: {
          ...molho,
          accent: molho[500],
          primary: tinta[900],
          secondary: tinta[700],
          dark: tinta[900],
          surface: tinta[50],
        },
        mostarda: { 100: '#FDF0CC', 400: '#F4B52B', 800: '#6E4A00' },
      },
      borderRadius: { lg: '0.5rem', xl: '0.625rem', '2xl': '0.875rem', '3xl': '1rem' },
      boxShadow: {
        sm: '0 1px 2px rgb(32 20 18 / 0.06)',
        md: '0 2px 6px rgb(32 20 18 / 0.10)',
        lg: '0 6px 16px rgb(32 20 18 / 0.12)',
        xl: '0 14px 32px rgb(32 20 18 / 0.16)',
        '2xl': '0 24px 56px rgb(32 20 18 / 0.24)',
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/container-queries'),
  ],
}
