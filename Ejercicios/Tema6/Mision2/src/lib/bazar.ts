export interface Producto {
  id: number;
  title: string;
  description: string;
  price: number;
  thumbnail: string;
}

export async function getProductos(q = ''): Promise<Producto[]> {
  const url = q
    ? `https://dummyjson.com/products/search?q=${encodeURIComponent(q)}`
    : 'https://dummyjson.com/products?limit=12';
  // revalidate: el catálogo cambia poco, basta con refrescarlo cada hora
  const res = await fetch(url, { next: { revalidate: 3600 } }); // ISR: 1 h
  if (!res.ok) throw new Error('El bazar no responde');
  return (await res.json()).products;
}

export async function getProducto(id: string): Promise<Producto | null> {
  // revalidate: igual que el catálogo, la ficha de un producto cambia poco
  const res = await fetch(`https://dummyjson.com/products/${encodeURIComponent(id)}`, {
    next: { revalidate: 3600 },
  });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error('El bazar no responde');
  return res.json();
}

export async function getOferta(): Promise<Producto> {
  await new Promise((r) => setTimeout(r, 2000)); // simula una consulta lenta
  // El día del mes (1-31) decide el producto
  const id = new Date().getDate();
  // no-store: una oferta debe mostrar siempre el precio del momento
  const res = await fetch(`https://dummyjson.com/products/${id}`, { cache: 'no-store' });
  if (!res.ok) throw new Error('El bazar no responde');
  return res.json();
}
