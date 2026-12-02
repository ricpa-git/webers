import type { ReactNode } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { legal } from "@/lib/legal";

/** Plantilla de las páginas legales: columna de lectura estrecha bajo la barra de navegación. */
export default function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <>
      <Navbar />
      <main className="flex-1 pt-12">
        <article className="mx-auto w-full max-w-[44rem] px-5 sm:px-8 py-16 sm:py-24">
          <h1 className="type-headline text-text text-balance">{title}</h1>
          <p className="text-[14px] text-text-muted mt-4">Última actualización: {legal.actualizado}</p>
          <div className="mt-12 space-y-12">{children}</div>
        </article>
      </main>
      <Footer />
    </>
  );
}

export function LegalSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="text-[21px] leading-[1.2] font-semibold tracking-[-0.016em] text-text">{title}</h2>
      <div className="mt-4 space-y-4 text-text-muted text-pretty [&_strong]:font-semibold [&_strong]:text-text [&_a]:text-link [&_a:hover]:underline [&_a]:underline-offset-2 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-2">
        {children}
      </div>
    </section>
  );
}

/** Lista de datos «Etiqueta: valor» */
export function DataList({ items }: { items: [string, ReactNode][] }) {
  return (
    <dl className="rounded-[28px] bg-tile p-6 sm:p-8 grid sm:grid-cols-[10rem_1fr] gap-x-6 gap-y-3">
      {items.map(([label, value]) => (
        <div key={label} className="contents">
          <dt className="text-[14px] sm:text-[17px] text-text-muted">{label}</dt>
          <dd className="text-text break-words -mt-2 sm:mt-0">{value}</dd>
        </div>
      ))}
    </dl>
  );
}
