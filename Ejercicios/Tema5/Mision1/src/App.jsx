import BotonTema from './BotonTema'
import Features from './Features'
import Hero from './Hero'
import Precios from './Precios'

export default function App() {
  return (
    <div className="bg-white text-gray-900 dark:bg-gray-900 dark:text-gray-100">
      <BotonTema />
      <Hero />
      <Features />
      <Precios />
    </div>
  )
}
