import { getOferta } from "@/lib/bazar";

export default async function OfertaDelDia() {
  const oferta = await getOferta();

  return (
    <p className="my-4 rounded bg-yellow-100 p-4">
      Oferta del día: {oferta.title} por {oferta.price} $
    </p>
  );
}
