export default function TarjetaProyecto({ proyecto }) {
  const { id, titulo, descripcion, imagen, etiquetas } = proyecto

  return (
    // overflow-hidden recorta el zoom de la imagen y conserva las esquinas
    <a
      href={`#${id}`}
      className="group overflow-hidden rounded-xl bg-white shadow-md focus-visible:ring-2 focus-visible:ring-violet-600 focus-visible:outline-hidden"
    >
      <div className="overflow-hidden">
        <img
          src={imagen}
          alt=""
          className="h-48 w-full object-cover transition duration-300 group-hover:scale-105"
        />
      </div>
      <div className="p-4">
        <h2 className="text-lg font-semibold transition duration-300 group-hover:text-violet-600">
          {titulo}{' '}
          <span className="inline-block transition duration-300 group-hover:translate-x-1">→</span>
        </h2>
        <p className="mt-1 text-gray-600">{descripcion}</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {etiquetas.map((etiqueta) => (
            <span key={etiqueta} className="rounded-full bg-violet-100 px-2 py-1 text-xs text-violet-800">
              {etiqueta}
            </span>
          ))}
        </div>
      </div>
    </a>
  )
}
