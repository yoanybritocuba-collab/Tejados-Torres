/*
  ROBOT ANTI-PAUSA (Vercel Cron)
  Vercel llama a esta dirección cada día (ver "crons" en vercel.json).
  Esta función hace una pequeña escritura en Supabase para que el proyecto
  no se pause por inactividad.

  Variables de entorno en Vercel (Project > Settings > Environment Variables):
    SUPABASE_URL        = https://xxxxxxxx.supabase.co
    SUPABASE_ANON_KEY   = tu clave "anon public"
    CRON_SECRET         = (opcional pero recomendado) una cadena larga aleatoria.
                          Si existe, Vercel la envía sola al llamar al robot y
                          nadie más podrá activarlo.
*/
module.exports = async (req, res) => {
  res.setHeader("Cache-Control", "no-store");
  const secret = process.env.CRON_SECRET;
  if (secret && req.headers.authorization !== `Bearer ${secret}`) {
    return res.status(401).json({ ok: false, error: "no autorizado" });
  }
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_ANON_KEY;
  if (!url || !key) {
    return res.status(500).json({ ok: false, error: "Faltan SUPABASE_URL o SUPABASE_ANON_KEY en las variables de entorno de Vercel" });
  }
  try {
    const r = await fetch(url.replace(/\/$/, "") + "/rest/v1/rpc/keepalive_ping", {
      method: "POST",
      headers: { apikey: key, Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: "{}"
    });
    const text = await r.text();
    if (!r.ok) return res.status(502).json({ ok: false, status: r.status, detalle: text.slice(0, 300) });
    return res.status(200).json({ ok: true, at: new Date().toISOString() });
  } catch (e) {
    return res.status(500).json({ ok: false, error: String((e && e.message) || e) });
  }
};
