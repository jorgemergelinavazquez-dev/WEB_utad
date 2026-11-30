import { z } from 'zod'

export const esquema = z
  .object({
    nombre: z.string().trim().min(1, 'El nombre es obligatorio'),
    email: z.email('Email no válido'),
    nivel: z.enum(['principiante', 'intermedia', 'avanzada'], 'Elige un nivel'),
    lenguajes: z.array(z.string()).min(1, 'Marca al menos un lenguaje'),
    github: z.url('La URL no es válida').optional().or(z.literal('')),
    aceptaNormas: z.literal(true, 'Debes aceptar las normas'),
  })
  // Validación cruzada: path coloca el error en el campo github
  .refine((datos) => datos.nivel !== 'avanzada' || Boolean(datos.github), {
    message: 'En nivel avanzada el GitHub es obligatorio',
    path: ['github'],
  })
