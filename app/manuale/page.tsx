import Ricerca from "./Ricerca";
import { leggiVoci } from "@/lib/contenuti";

export const dynamic = "force-dynamic";
export const metadata = { title: "Manuale dei comandi «/» — Manuale Claude" };

export default async function Manuale() {
  const voci = await leggiVoci();
  const gratis = voci.filter((v) => v.gratuita).length;
  return (
    <>
      <h1>Manuale dei comandi «/»</h1>
      <p className="sottotitolo">Ciao! 👋 Scrivi qui sotto cosa cerchi, e tocca il nome per copiarlo.</p>
      {voci.length === 0 ? (
        <p className="avviso">I contenuti non sono ancora collegati.</p>
      ) : (
        <>
          <p className="tenue">Parte gratuita: {gratis} voci su {voci.length}. Le altre sono nella guida completa.</p>
          <Ricerca />
        </>
      )}
    </>
  );
}
