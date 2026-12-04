// OPTIONAL: Cloudflare Worker that forwards requests to Supabase.
// Only needed if some users' ISPs block *.supabase.co.
// Deploy it, then set the repo variable/secret VITE_SUPABASE_PROXY_URL to the worker URL.
const SUPABASE_ORIGIN = "https://lwiwrkcfizhyomudqjsr.supabase.co";

const CORS = {
  "access-control-allow-origin": "*",
  "access-control-allow-headers": "*",
  "access-control-allow-methods": "GET,POST,PUT,PATCH,DELETE,OPTIONS",
};

export default {
  async fetch(request) {
    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: CORS });
    const url = new URL(request.url);
    if (!/^\/(rest|auth)\/v1\//.test(url.pathname))
      return new Response("Not found", { status: 404 });
    const upstream = await fetch(SUPABASE_ORIGIN + url.pathname + url.search, {
      method: request.method,
      headers: request.headers,
      body: ["GET", "HEAD"].includes(request.method) ? undefined : request.body,
    });
    const headers = new Headers(upstream.headers);
    for (const [k, v] of Object.entries(CORS)) headers.set(k, v);
    return new Response(upstream.body, { status: upstream.status, headers });
  },
};
