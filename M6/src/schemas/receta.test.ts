import { describe, expect, it } from 'vitest';
import { z } from 'zod';
import { esquemaReceta } from '@/schemas/receta'; // con el alias, para comprobar que Vitest lo entiende

// Lo que llega del formulario: todo texto, como lo dan los <input>.
const delFormulario = {
  nombre: '  Tortilla de patatas ',
  email: 'chef@example.com',
  categoria: 'Vegetarian',
  dificultad: 'medium',
  dieta: 'vegetarian',
  tiempo: '40',
  raciones: '4',
  ingredientes: '5 eggs\n\n  3 potatoes \n1 onion',
  instrucciones: 'Fry the potatoes and onion slowly, then mix with the eggs and set.',
  imagen: '',
  alergenos: ['eggs'],
};

const erroresDe = (datos: unknown) => {
  const resultado = esquemaReceta.safeParse(datos);
  return resultado.success ? {} : z.flattenError(resultado.error).fieldErrors;
};

describe('esquemaReceta', () => {
  it('convierte el formulario en datos limpios (números, array de ingredientes, sin espacios)', () => {
    const receta = esquemaReceta.parse(delFormulario);
    expect(receta.nombre).toBe('Tortilla de patatas');
    expect(receta.tiempo).toBe(40);
    expect(receta.ingredientes).toEqual(['5 eggs', '3 potatoes', '1 onion']);
  });

  // El cliente valida y manda el RESULTADO al API, y el servidor lo vuelve a
  // validar con el mismo esquema. Si el esquema no aceptara su propia salida
  // (por ejemplo, ingredientes ya en array), el POST de una receta buena daría 400.
  it('acepta su propia salida: lo que manda el formulario también pasa en el servidor', () => {
    const enCliente = esquemaReceta.parse(delFormulario);
    const enServidor = esquemaReceta.safeParse(enCliente);
    expect(enServidor.success).toBe(true);
    expect(enServidor.data).toEqual(enCliente);
  });

  // Alguien que llama al API sin pasar por el formulario no puede colar un enlace peligroso.
  it('rechaza una imagen que no es http(s), como javascript:', () => {
    expect(erroresDe({ ...delFormulario, imagen: 'javascript:alert(1)' })).toHaveProperty('imagen');
  });

  it('rechaza una receta vegana con huevo y dice qué alérgeno sobra', () => {
    const errores = erroresDe({ ...delFormulario, dieta: 'vegan', alergenos: ['eggs', 'nuts'] });
    expect(errores.alergenos).toEqual(['A vegan recipe can’t contain: Eggs.']);
  });
});
