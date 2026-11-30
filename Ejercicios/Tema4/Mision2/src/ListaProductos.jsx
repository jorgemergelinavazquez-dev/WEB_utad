export default function ListaProductos({ productos, onElegir }) {
  return (
    <ul>
      {productos.map(({ id, title, price }) => (
        <li key={id}>
          <button onClick={() => onElegir(id)}>{title}</button> {price} $
        </li>
      ))}
    </ul>
  )
}
