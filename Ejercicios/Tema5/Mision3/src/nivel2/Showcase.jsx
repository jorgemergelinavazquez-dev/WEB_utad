import Badge from './aurora/Badge'
import Boton from './aurora/Boton'
import Card from './aurora/Card'
import Input from './aurora/Input'

const VARIANTES = ['solido', 'contorno', 'fantasma']
const TAMANOS = ['sm', 'md', 'lg']

export default function Showcase() {
  return (
    <main className="flex min-h-screen flex-col gap-6 bg-aurora-50 p-8 text-gray-900 dark:bg-gray-900 dark:text-gray-100">
      <h1 className="font-display text-3xl font-bold">Aurora UI</h1>

      <h2 className="text-xl font-semibold">Boton</h2>
      {VARIANTES.map((variante) => (
        <div key={variante} className="flex flex-wrap items-center gap-4">
          {TAMANOS.map((tamano) => (
            <Boton key={tamano} variante={variante} tamano={tamano}>
              {variante} {tamano}
            </Boton>
          ))}
          <Boton variante={variante} disabled>
            {variante} disabled
          </Boton>
        </div>
      ))}
      <div>
        {/* px-8 elimina el px-4 base */}
        <Boton className="px-8">className px-8</Boton>
      </div>

      <h2 className="text-xl font-semibold">Badge</h2>
      <div className="flex gap-4">
        <Badge color="aurora">aurora</Badge>
        <Badge color="verde">verde</Badge>
        <Badge color="rojo">rojo</Badge>
      </div>

      <h2 className="text-xl font-semibold">Card</h2>
      <Card titulo="Card normal">
        <p>Con rounded-card.</p>
      </Card>
      {/* rounded-none elimina el rounded-card base */}
      <Card titulo="Card con rounded-none" className="rounded-none">
        <p>Esquinas rectas.</p>
      </Card>

      <h2 className="text-xl font-semibold">Input</h2>
      <Input etiqueta="Nombre" placeholder="Ada" />
      <Input etiqueta="Email" error="Email no válido" defaultValue="ada@" />
      <Input etiqueta="Desactivado" disabled />
    </main>
  )
}
