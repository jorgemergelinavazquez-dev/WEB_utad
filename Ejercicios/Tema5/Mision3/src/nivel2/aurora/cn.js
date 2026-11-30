import { clsx } from 'clsx'
import { extendTailwindMerge } from 'tailwind-merge'

// tailwind-merge no conoce nuestros tokens: hay que registrarlos
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      radius: ['card'],
    },
  },
})

// clsx une las clases y twMerge elimina las que chocan (gana la última)
export const cn = (...clases) => twMerge(clsx(clases))
