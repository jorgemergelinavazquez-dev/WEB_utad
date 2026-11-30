import { useCallback, useEffect, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { buscarRecetas, recetaAleatoria } from './services/mealdb';
import { useLocalStorage } from './hooks/useLocalStorage';
import { Buscador } from './components/Buscador';
import { Pestanas } from './components/Pestanas';
import { FiltroCategoria } from './components/FiltroCategoria';
import { ListaRecetas } from './components/ListaRecetas';
import { DetalleReceta } from './components/DetalleReceta';
import { BotonTema } from './components/BotonTema';
import { MisRecetas } from './components/MisRecetas';
import { Estado } from './components/Estado';
import { Boton } from './components/Boton';

// Si el usuario nunca ha elegido tema, usamos el de su sistema operativo.
const temaDelSistema = () =>
  window.matchMedia('(prefers-color-scheme: dark)').matches ? 'oscuro' : 'claro';

function App() {
  // Estado mínimo: solo lo que el usuario ha decidido.
  const [peticion, setPeticion] = useState(null); // { tipo: 'busqueda', texto } | { tipo: 'sorpresa', n }
  const [vista, setVista] = useState('resultados');
  const [categoria, setCategoria] = useState('todas');
  const [idAbierta, setIdAbierta] = useState(null);
  const [favoritas, setFavoritas] = useLocalStorage('recetario:favoritas', []);
  const [tema, setTema] = useLocalStorage('recetario:tema', temaDelSistema);

  // Todo lo demás se deriva en el render.
  const esBusqueda = peticion?.tipo === 'busqueda';

  // La clave lleva sus parámetros: cada búsqueda (y cada sorpresa, por su "n")
  // tiene su propia entrada en la caché de TanStack Query.
  const consulta = useQuery({
    queryKey: esBusqueda ? ['recetas', peticion.texto] : ['aleatoria', peticion?.n],
    queryFn: ({ signal }) => (esBusqueda ? buscarRecetas(peticion.texto, signal) : recetaAleatoria(signal)),
    enabled: Boolean(peticion), // sin búsqueda ni sorpresa todavía, no se pide nada
    staleTime: Infinity, // una receta de TheMealDB no cambia: no hace falta volver a pedirla
  });
  // Una query desactivada también está "pending" (no tiene datos), así que solo
  // contamos como carga cuando de verdad hay una petición en marcha.
  const cargando = Boolean(peticion) && consulta.isPending;
  const error = consulta.error;

  const resultados = consulta.data ?? [];
  const base = vista === 'favoritas' ? favoritas : resultados;
  const categorias = [...new Set(base.map((receta) => receta.categoria))].sort();
  const categoriaActiva = categorias.includes(categoria) ? categoria : 'todas';
  const visibles =
    categoriaActiva === 'todas' ? base : base.filter((receta) => receta.categoria === categoriaActiva);
  const idsFavoritas = new Set(favoritas.map((receta) => receta.id));
  const recetaAbierta = [...resultados, ...favoritas].find((receta) => receta.id === idAbierta);

  // Sincronizar el título de la pestaña del navegador (sistema externo a React).
  useEffect(() => {
    document.title = esBusqueda ? `"${peticion.texto}" · Recipe Box` : 'Recipe Box';
  }, [esBusqueda, peticion]);

  // El tema se aplica como atributo en <html> y el CSS cambia las variables de color.
  useEffect(() => {
    document.documentElement.dataset.tema = tema;
  }, [tema]);

  const alternarTema = () => setTema((actual) => (actual === 'oscuro' ? 'claro' : 'oscuro'));

  const buscar = (texto) => {
    setPeticion({ tipo: 'busqueda', texto });
    setVista('resultados');
  };

  const sorprender = () => {
    setPeticion({ tipo: 'sorpresa', n: Date.now() });
    setVista('resultados');
  };

  const alternarFavorita = (receta) => {
    setFavoritas((anteriores) =>
      anteriores.some((fav) => fav.id === receta.id)
        ? anteriores.filter((fav) => fav.id !== receta.id)
        : [...anteriores, receta],
    );
  };

  // useCallback para que DetalleReceta no vuelva a registrar el listener en cada render.
  const cerrarDetalle = useCallback(() => setIdAbierta(null), []);

  let mensajeVacio = 'Search for a dish or hit 🎲 Surprise me.';
  if (vista === 'favoritas') mensajeVacio = 'No favorites yet. Tap ☆ on a recipe to save it.';
  else if (esBusqueda) mensajeVacio = `No recipes found for "${peticion.texto}". Try another word.`;

  return (
    // La app es una hoja de cuaderno sobre el mantel: deja ver el mantel alrededor
    // (más margen al crecer) y a partir de xl se centra con un ancho máximo.
    <div className="mx-3 my-4 max-w-6xl rounded-ficha bg-papel px-4 pt-6 pb-12 shadow-hoja sm:mx-6 sm:my-8 sm:px-8 xl:mx-auto dark:bg-cafe">
      {/* Portada (hero): cartel con el nombre, frase y buscador como llamada a la acción */}
      <header className="mb-6 flex flex-col items-center gap-5 text-center">
        {/* El botón de tema va en su propia fila, a la derecha (antes era position: absolute) */}
        <div className="flex w-full justify-end">
          <BotonTema tema={tema} onAlternar={alternarTema} />
        </div>
        {/* De día, cartel de madera de tienda; de noche, pizarra de emplatado.
            Al cargar se «cuelga»: gira desde el borde de arriba (origin-top), solo con motion-safe. */}
        <div className="origin-top cartel-marco motion-safe:animate-colgar dark:pizarra-sombra">
          <div className="cartel-panel dark:pizarra">
            {/* text-4xl en móvil para que «Recipe Box» quepa en una línea a 360px */}
            <h1 className="font-display text-4xl leading-tight font-bold tracking-tight texto-madera sm:text-5xl md:text-6xl dark:font-semibold dark:texto-tiza">
              Recipe <em className="font-medium dark:texto-tiza-tomate">Box</em>
            </h1>
          </div>
        </div>
        <p className="max-w-prose text-lg text-tinta-suave dark:text-crema-suave">
          Recipes from around the world, one search away.
        </p>
        <Buscador onBuscar={buscar} onSorpresa={sorprender} />
      </header>

      {/* Pestañas a la izquierda y filtro a la derecha; en móvil el filtro baja debajo */}
      <div className="mb-6 flex flex-wrap items-end justify-between gap-x-4 gap-y-3">
        <Pestanas vista={vista} totalFavoritas={favoritas.length} onCambiar={setVista} />
        {vista !== 'mias' && categorias.length > 1 && (
          <FiltroCategoria categorias={categorias} valor={categoriaActiva} onCambiar={setCategoria} />
        )}
      </div>

      <main>
        {vista === 'mias' ? (
          <MisRecetas />
        ) : (
          <>
            {vista === 'resultados' && cargando && <Estado role="status">Loading recipes… ⏳</Estado>}
            {vista === 'resultados' && error && (
              <Estado error role="alert">
                {error.message}{' '}
                <Boton variante="secundario" className="ml-2 align-middle" onClick={() => consulta.refetch()}>
                  Try again
                </Boton>
              </Estado>
            )}
            {(vista === 'favoritas' || (!cargando && !error)) && (
              <ListaRecetas
                recetas={visibles}
                idsFavoritas={idsFavoritas}
                mensajeVacio={mensajeVacio}
                onAbrir={setIdAbierta}
                onAlternarFavorita={alternarFavorita}
              />
            )}
          </>
        )}
      </main>

      {recetaAbierta && (
        <DetalleReceta
          receta={recetaAbierta}
          esFavorita={idsFavoritas.has(recetaAbierta.id)}
          onAlternarFavorita={alternarFavorita}
          onCerrar={cerrarDetalle}
        />
      )}
    </div>
  );
}

export default App;
