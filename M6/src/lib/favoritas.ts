// Favoritas guardadas en localStorage (solo en el navegador de cada usuario).
// Las usan Client Components: BotonFavorito, ListaFavoritas y ContadorFavoritas.
//
// useSyncExternalStore conecta React con un «almacén externo» (localStorage):
// todos los componentes leen lo mismo y se vuelven a pintar cuando cambia,
// tanto si cambia en esta pestaña (evento propio) como en otra (evento storage).
import { useMemo, useSyncExternalStore } from 'react';
import type { RecetaResumen } from '@/lib/mealdb-transformar';

// Misma clave que en la M4/M5: quien ya tenía favoritas las conserva.
export const CLAVE_FAVORITAS = 'recetario:favoritas';
const EVENTO = 'recetario:favoritas-cambiadas';

// Lo guardado puede venir de la M5, de otra versión o haberlo tocado alguien a
// mano: solo se aceptan entradas con lo necesario para pintar una ficha.
export function parsearFavoritas(texto: string): RecetaResumen[] {
  let datos: unknown;
  try {
    datos = JSON.parse(texto);
  } catch {
    return [];
  }
  if (!Array.isArray(datos)) return [];
  return datos.flatMap((dato) =>
    dato &&
    typeof dato.id === 'string' &&
    typeof dato.nombre === 'string' &&
    typeof dato.imagen === 'string' &&
    typeof dato.categoria === 'string'
      ? [
          {
            id: dato.id,
            nombre: dato.nombre,
            imagen: dato.imagen,
            categoria: dato.categoria,
            origen: typeof dato.origen === 'string' ? dato.origen : null,
          },
        ]
      : [],
  );
}

const leerTexto = () => {
  try {
    return localStorage.getItem(CLAVE_FAVORITAS) ?? '[]';
  } catch {
    return '[]'; // modo incógnito estricto o almacenamiento bloqueado
  }
};

function suscribirse(avisar: () => void) {
  window.addEventListener('storage', avisar); // cambios hechos en OTRA pestaña
  window.addEventListener(EVENTO, avisar); // cambios hechos en esta
  return () => {
    window.removeEventListener('storage', avisar);
    window.removeEventListener(EVENTO, avisar);
  };
}

// El «snapshot» es el TEXTO guardado (y no el array ya leído): un texto igual es
// === igual, así que React no vuelve a pintar si nada ha cambiado.
// En el servidor no hay localStorage: null significa «todavía no se sabe».
export function useFavoritas() {
  const texto = useSyncExternalStore(suscribirse, leerTexto, () => null);
  const favoritas = useMemo(() => (texto === null ? [] : parsearFavoritas(texto)), [texto]);
  return { favoritas, cargadas: texto !== null };
}

// Si estaba, la quita; si no, la añade al final. Solo se guarda lo que hace falta
// para pintar la ficha (no las instrucciones ni los ingredientes).
export function alternarFavorita({ id, nombre, imagen, categoria, origen }: RecetaResumen) {
  const actuales = parsearFavoritas(leerTexto());
  const nuevas = actuales.some((favorita) => favorita.id === id)
    ? actuales.filter((favorita) => favorita.id !== id)
    : [...actuales, { id, nombre, imagen, categoria, origen }];
  try {
    localStorage.setItem(CLAVE_FAVORITAS, JSON.stringify(nuevas));
  } catch {
    return; // sin almacenamiento no se puede guardar: no cambia nada
  }
  window.dispatchEvent(new Event(EVENTO));
}
