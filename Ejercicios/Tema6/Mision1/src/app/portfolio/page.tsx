import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mi portfolio",
  description: "Portfolio de desarrollo web.",
};

export default function PortfolioPage() {
  return (
    <>
      <h1 className="text-2xl font-bold">Mi portfolio</h1>
      <p>Proyectos de desarrollo web.</p>
    </>
  );
}
