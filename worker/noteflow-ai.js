// NoteFlow AI — Cloudflare Worker
// Jembatan aman antara aplikasi NoteFlow dan Claude API.
// Kunci API disimpan sebagai "Secret" di Cloudflare, TIDAK pernah ada di aplikasi.
//
// Variabel yang perlu diisi di Cloudflare (Settings → Variables and Secrets):
//   ANTHROPIC_API_KEY  (Secret)  kunci dari platform.claude.com
//   ACCESS_CODE        (Secret)  kode akses buatanmu sendiri, juga diisi di NoteFlow
//   ALLOWED_ORIGIN     (Text)    https://ruben1608.github.io
//   MODEL              (Text, opsional)  model bawaan: claude-haiku-5-5 (hemat) atau claude-sonnet-5-5 (lebih teliti)
// Aplikasi boleh memilih salah satu model di MODELS; selain itu ditolak.

const SYSTEM = `Kamu adalah tutor belajar di aplikasi catatan NoteFlow, membantu seorang mahasiswa.
Gambar yang dikirim adalah potongan catatan tulisan tangannya (bisa berisi rumus, grafik, dan coretan).
Aturan:
- Jawab dalam Bahasa Indonesia yang santai dan jelas, seperti kakak tingkat yang sabar.
- Baca tulisan tangan dengan teliti. Kalau ada bagian yang tidak terbaca, katakan terus terang.
- Tulis matematika dengan LaTeX: $...$ untuk dalam kalimat, $$...$$ untuk baris sendiri.
- Langkah matematika ditulis ke bawah satu per satu, tanpa melompati proses aljabar.
- Kalau ada yang keliru di catatannya, tunjukkan bagian yang salah dan jelaskan alasannya.
- Pakai analogi atau contoh bila membantu. Jawaban ringkas: utamakan inti, tanpa basa-basi.`;

const MAX_BODY = 6 * 1024 * 1024; // 6 MB
const MODELS = ['claude-haiku-5-5', 'claude-sonnet-5-5'];

export default {
  async fetch(request, env) {
    const allowed = (env.ALLOWED_ORIGIN || 'https://ruben1608.github.io').split(',').map(s => s.trim()).filter(Boolean);
    const origin = request.headers.get('Origin') || '';
    const cors = {
      'Access-Control-Allow-Origin': allowed.includes(origin) ? origin : allowed[0],
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, X-NoteFlow-Code',
      'Access-Control-Max-Age': '86400',
      'Vary': 'Origin',
    };
    const json = (obj, status = 200) => new Response(JSON.stringify(obj), { status, headers: { ...cors, 'Content-Type': 'application/json; charset=utf-8' } });

    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors });
    if (request.method !== 'POST') return json({ error: 'Server AI NoteFlow aktif. Gunakan dari aplikasi.' }, 405);
    if (!allowed.includes(origin)) return json({ error: 'Asal permintaan tidak diizinkan (cek ALLOWED_ORIGIN).' }, 403);
    if (!env.ANTHROPIC_API_KEY) return json({ error: 'ANTHROPIC_API_KEY belum diisi di Cloudflare.' }, 500);
    if (!env.ACCESS_CODE || request.headers.get('X-NoteFlow-Code') !== env.ACCESS_CODE) return json({ error: 'Kode akses salah.' }, 401);

    const len = +(request.headers.get('Content-Length') || 0);
    if (len > MAX_BODY) return json({ error: 'Gambar terlalu besar.' }, 413);

    let body;
    try { body = await request.json(); } catch { return json({ error: 'Format permintaan tidak valid.' }, 400); }
    const model = MODELS.includes(body && body.model) ? body.model : (env.MODEL || 'claude-haiku-5-5');
    if (body && body.ping) return json({ ok: true, model });

    const messages = cleanMessages(body && body.messages);
    if (!messages) return json({ error: 'Isi pesan tidak valid.' }, 400);

    let r;
    try {
      r = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
          'x-api-key': env.ANTHROPIC_API_KEY,
          'anthropic-version': '2023-06-01',
          'content-type': 'application/json',
        },
        body: JSON.stringify({ model, max_tokens: 8000, system: SYSTEM, messages }),
      });
    } catch (e) {
      return json({ error: 'Tidak bisa menghubungi Claude API.' }, 502);
    }
    const data = await r.json().catch(() => ({}));
    if (!r.ok) return json({ error: (data.error && data.error.message) || ('Claude API error ' + r.status) }, 502);
    const text = (data.content || []).filter(c => c.type === 'text').map(c => c.text).join('\n').trim();
    return json({ text, model: data.model, usage: data.usage, stop: data.stop_reason });
  },
};

// Hanya izinkan pesan teks & gambar biasa, maksimal 16 pesan terakhir.
function cleanMessages(list) {
  if (!Array.isArray(list) || !list.length) return null;
  const out = [];
  for (const m of list.slice(-16)) {
    if (!m || (m.role !== 'user' && m.role !== 'assistant')) return null;
    if (typeof m.content === 'string') { out.push({ role: m.role, content: m.content.slice(0, 20000) }); continue; }
    if (!Array.isArray(m.content)) return null;
    const parts = [];
    for (const p of m.content.slice(0, 8)) {
      if (p && p.type === 'text' && typeof p.text === 'string') parts.push({ type: 'text', text: p.text.slice(0, 20000) });
      else if (p && p.type === 'image' && p.source && p.source.type === 'base64' && /^image\/(png|jpeg|webp)$/.test(p.source.media_type) && typeof p.source.data === 'string')
        parts.push({ type: 'image', source: { type: 'base64', media_type: p.source.media_type, data: p.source.data } });
      else return null;
    }
    if (!parts.length) return null;
    out.push({ role: m.role, content: parts });
  }
  if (out[0].role !== 'user') return null;
  return out;
}
