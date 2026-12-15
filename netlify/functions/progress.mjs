import { getStore } from "@netlify/blobs";

export default async (req) => {
  const k = new URL(req.url).searchParams.get("k") || "";
  if (!/^[a-f0-9]{64}$/.test(k)) return new Response("bad key", { status: 400 });
  const store = getStore("progress");
  if (req.method === "GET") {
    const v = await store.get(k, { type: "json" });
    return new Response(JSON.stringify(v ?? null), {
      headers: { "content-type": "application/json", "cache-control": "no-store" },
    });
  }
  if (req.method === "PUT") {
    const body = await req.text();
    if (body.length > 20000) return new Response("too big", { status: 413 });
    let o;
    try { o = JSON.parse(body); } catch { return new Response("bad json", { status: 400 }); }
    if (!o || typeof o !== "object" || Array.isArray(o)) return new Response("bad body", { status: 400 });
    await store.setJSON(k, o);
    return new Response("ok");
  }
  return new Response("method not allowed", { status: 405 });
};
