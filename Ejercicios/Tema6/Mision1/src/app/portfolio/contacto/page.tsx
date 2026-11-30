import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contacto",
  description: "Cómo contactar conmigo.",
};

export default function ContactoPage() {
  return (
    <>
      <h1 className="text-2xl font-bold">Contacto</h1>
      <p>Escríbeme a hola@ejemplo.com</p>
    </>
  );
}
