import type { Metadata } from 'next';
import Link from 'next/link';
import { DM_Sans, Fraunces } from 'next/font/google';
import { BotonTema } from '@/components/BotonTema';
import { Navegacion } from '@/components/Navegacion';
import { FOCO, TEXTO_SUAVE } from '@/lib/estilos';
import { SCRIPT_TEMA } from '@/lib/tema';
import './globals.css';

// next/font descarga las fuentes al compilar y las sirve desde mi dominio
// (en la M5 era un <link> a Google Fonts). Son fuentes variables, así que no
// hace falta elegir pesos; opsz es el eje de «tamaño óptico» que ya usaba la M5.
const fraunces = Fraunces({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  axes: ['opsz'],
  variable: '--font-fraunces',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  axes: ['opsz'],
  variable: '--font-dm-sans',
});

// Las páginas hijas solo ponen su parte del título: «Teriyaki Chicken · Recipe Box».
export const metadata: Metadata = {
  title: { default: 'Recipe Box', template: '%s · Recipe Box' },
  description: 'Recipes from around the world, one search away.',
};

// Layout raíz (Server Component): envuelve todas las páginas y no se vuelve a
// pintar al navegar entre ellas, así que la cabecera y el pie se quedan fijos.
export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${dmSans.variable} scheme-light dark:scheme-dark`}
      // El script del <head> añade data-tema a <html> antes de que React hidrate.
      // Sin esto, React vería un atributo que no estaba en el HTML del servidor y
      // daría un error de hidratación. Solo afecta a <html>, no a sus hijos.
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: SCRIPT_TEMA }} />
      </head>
      {/* Mantel de cuadros de fondo (de la M5); el texto nunca va directamente encima */}
      <body className="mantel min-h-screen font-body text-tinta antialiased dark:mantel-noche dark:text-crema">
        {/* La app es una hoja de cuaderno sobre el mantel; desde xl se centra con ancho máximo */}
        <div className="mx-3 my-4 flex max-w-6xl flex-col rounded-ficha bg-papel px-4 pt-6 pb-8 shadow-hoja sm:mx-6 sm:my-8 sm:px-8 xl:mx-auto dark:bg-cafe">
          <header className="mb-6 flex flex-col gap-5">
            <div className="flex items-center justify-between gap-4">
              <Link
                href="/"
                className={`rounded-campo font-display text-2xl font-bold tracking-tight text-madera dark:font-semibold dark:text-tiza ${FOCO}`}
              >
                Recipe <em className="font-medium text-tomate dark:text-tiza-tomate">Box</em>
              </Link>
              <BotonTema />
            </div>
            <Navegacion />
          </header>

          <main className="flex-1">{children}</main>

          <footer className={`mt-12 border-t border-borde pt-6 text-center text-sm dark:border-borde-noche ${TEXTO_SUAVE}`}>
            <p>
              Recipes and photos from{' '}
              <a
                href="https://www.themealdb.com"
                className={`rounded-xs font-medium text-tomate-oscuro underline underline-offset-2 hover:text-tomate dark:text-tomate-claro dark:hover:text-tomate-claro-hover ${FOCO}`}
              >
                TheMealDB
              </a>
              . Recipe Box · final project for Web Programming 1 (U-tad).
            </p>
          </footer>
        </div>
      </body>
    </html>
  );
}
