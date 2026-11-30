import { useEffect, useState } from 'react'
import { TemaContext } from './TemaContext'
import Cabecera from './Cabecera'
import Catalogo from './Catalogo'
import './estilos.css'

export default function App() {
  const [tema, setTema] = useState(() => localStorage.getItem('tema') ?? 'claro')

  const alternarTema = () => setTema((t) => (t === 'claro' ? 'oscuro' : 'claro'))

  // Justificado: sincroniza React con algo externo (la pestaña y localStorage)
  useEffect(() => {
    document.title = `Videoclub Nébula (${tema})`
    localStorage.setItem('tema', tema)
  }, [tema])

  return (
    <TemaContext value={{ tema, alternarTema }}>
      <Cabecera />
      <Catalogo />
    </TemaContext>
  )
}
