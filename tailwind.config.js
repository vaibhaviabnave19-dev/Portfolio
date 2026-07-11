/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ivory: '#FCFAF8',
        beige: '#F8F5F2',
        'beige-border': '#ECE6DF',
        ink: '#1D1D1F',
        'ink-soft': '#6E6E73',
        champagne: '#B68C65',
        'champagne-soft': '#D9C4AC',
        slate: '#34495E',
        'slate-dark': '#2A3A49',
      },
      fontFamily: {
        display: ['"Playfair Display"', 'serif'],
        body: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 4px 24px rgba(29, 29, 31, 0.05)',
        card: '0 8px 30px rgba(29, 29, 31, 0.06)',
        lift: '0 20px 40px rgba(29, 29, 31, 0.10)',
      },
      borderRadius: {
        xl2: '1.25rem',
        xl3: '1.75rem',
      },
      backgroundImage: {
        'cream-radial':
          'radial-gradient(circle at 20% 20%, rgba(182,140,101,0.08), transparent 45%), radial-gradient(circle at 85% 15%, rgba(182,140,101,0.06), transparent 40%), radial-gradient(circle at 50% 90%, rgba(182,140,101,0.05), transparent 50%)',
      },
      letterSpacing: {
        widest2: '0.2em',
      },
    },
  },
  plugins: [],
}
