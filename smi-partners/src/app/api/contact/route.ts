const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const LIMITS = { name: 200, organisation: 200, email: 200, subject: 200, message: 5000 } as const;

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const data: Record<string, string> = {};
  for (const [key, max] of Object.entries(LIMITS)) {
    const v = typeof body[key] === "string" ? (body[key] as string).trim() : "";
    if (v.length > max) return Response.json({ error: `${key} too long` }, { status: 400 });
    data[key] = v;
  }
  if (!data.name || !data.subject || !data.message || !EMAIL.test(data.email)) {
    return Response.json({ error: "Missing or invalid fields" }, { status: 400 });
  }

  // shortcut: message is only logged on the server, wire to the client's email/CRM provider before launch.
  console.info("[contact]", { ...data, receivedAt: new Date().toISOString() });
  return Response.json({ ok: true });
}
