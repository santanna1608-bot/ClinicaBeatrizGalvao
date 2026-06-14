import type {Metadata} from 'next';
import { Inter, Cormorant_Garamond } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  variable: '--font-serif',
  weight: ['300', '400', '500', '600', '700'],
  style: ['normal', 'italic'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Clínica Dra. Beatriz Galvão | Harmonização & Terapia Capilar',
  description: 'Referência em Harmonização Facial e Terapia Capilar no Rio de Janeiro. Tratamentos personalizados com Ultraformer MPT e Lavieen em Botafogo.',
  keywords: ['Harmonização Facial Botafogo', 'Terapia Capilar RJ', 'Clínica Estética Rio de Janeiro', 'Ultraformer MPT Botafogo', 'Lavieen RJ'],
  icons: {
    icon: 'https://lh3.googleusercontent.com/d/1ZTM3vPXqxo5lTO9GkgulBODKY93yslkh',
  },
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="pt-BR" className={`${inter.variable} ${cormorant.variable} scroll-smooth`}>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                const suppressError = function(e) {
                  if (e.message && (e.message.includes('Cannot set property fetch') || e.message.includes('getter only'))) {
                    e.stopImmediatePropagation();
                    e.preventDefault();
                    return true;
                  }
                  return false;
                };
                window.addEventListener('error', suppressError, true);
                window.addEventListener('unhandledrejection', function(e) {
                  if (e.reason && e.reason.message && e.reason.message.includes('Cannot set property fetch')) {
                    e.stopImmediatePropagation();
                    e.preventDefault();
                  }
                }, true);
              })();
            `,
          }}
        />
      </head>
      <body className="antialiased font-sans text-[#333333] bg-[#FDFBF9]" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
