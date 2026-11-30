const imagen = (semilla) => `https://picsum.photos/seed/${semilla}/600/400`

export const proyectos = [
  { id: 'clima', titulo: 'App del tiempo', descripcion: 'Consulta el tiempo de cualquier ciudad.', imagen: imagen('clima'), etiquetas: ['React', 'API'] },
  { id: 'recetas', titulo: 'Recetario', descripcion: 'Recetas con buscador y favoritas.', imagen: imagen('recetas'), etiquetas: ['React', 'Tailwind'] },
  { id: 'tareas', titulo: 'Gestor de tareas', descripcion: 'Lista de tareas con filtros.', imagen: imagen('tareas'), etiquetas: ['JavaScript'] },
  { id: 'blog', titulo: 'Blog personal', descripcion: 'Artículos sobre desarrollo web.', imagen: imagen('blog'), etiquetas: ['Next.js'] },
  { id: 'quiz', titulo: 'Trivial', descripcion: 'Preguntas y respuestas con puntuación.', imagen: imagen('quiz'), etiquetas: ['React'] },
  { id: 'musica', titulo: 'Playlist', descripcion: 'Organiza tus canciones por género.', imagen: imagen('musica'), etiquetas: ['TypeScript', 'Vite'] },
]
