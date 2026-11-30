import EnlaceActivo from "@/components/EnlaceActivo";

export default function PortfolioLayout({ children }: { children: React.ReactNode }) {
  return (
    <div>
      <nav className="flex gap-4 bg-gray-200 p-4">
        <EnlaceActivo href="/portfolio">Portfolio</EnlaceActivo>
        <EnlaceActivo href="/portfolio/proyectos">Proyectos</EnlaceActivo>
        <EnlaceActivo href="/portfolio/contacto">Contacto</EnlaceActivo>
      </nav>
      <main className="p-8">{children}</main>
    </div>
  );
}
