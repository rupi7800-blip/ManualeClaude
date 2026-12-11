import { NextResponse } from "next/server";
import { cerca } from "@/lib/ricerca";
import { haAccesso } from "@/lib/accesso";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const u = new URL(req.url);
  const q = (u.searchParams.get("q") || "").slice(0, 100);
  const sez = (u.searchParams.get("sez") || "").slice(0, 20);
  const r = await cerca(q, sez, await haAccesso());
  return NextResponse.json(r, { headers: { "Cache-Control": "private, no-store" } });
}
