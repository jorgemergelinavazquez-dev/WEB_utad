// Portada (Server Component, sin JavaScript en el cliente).
// De momento solo el cartel y la frase; el buscador y «Surprise me» llegan en el paso 4.
export default function Inicio() {
  return (
    <section className="flex flex-col items-center gap-5 py-6 text-center">
      {/* De día, cartel de madera de tienda; de noche, pizarra de emplatado.
          Al cargar se «cuelga» desde su borde de arriba, solo con motion-safe. */}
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
    </section>
  );
}
