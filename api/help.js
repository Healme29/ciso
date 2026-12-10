const NEEDS = ['Mandarin translator','Can’t call 120 myself — please call an ambulance','Accompany me to the hospital','Accompany me to the police','Other (write below)']
const TYPES = ['Traffic accident','Injury','Sudden illness','Lost / unsafe','Other']
const s = (v, n) => (typeof v === 'string' ? v.trim().slice(0, n) : '')
const num = (v, lo, hi) => (typeof v === 'number' && v >= lo && v <= hi ? v : null)

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Use POST' })
  const b = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body || {}
  if (b.website) return res.status(200).json({ ok: true }) // honeypot
  const row = {
    name: s(b.name, 80), contact: s(b.contact, 80),
    incident: TYPES.includes(b.incident) ? b.incident : 'Other',
    needs: Array.isArray(b.needs) ? b.needs.filter(n => NEEDS.includes(n)) : [],
    injured: !!b.injured, people: Math.min(Math.max(parseInt(b.people) || 1, 1), 50),
    lat: num(b.lat, -90, 90), lng: num(b.lng, -180, 180),
    address: s(b.address, 300), notes: s(b.notes, 1000),
  }
  if (!row.name || !row.contact) return res.status(400).json({ error: 'Name and phone/WeChat are required.' })
  if (row.lat === null || row.lng === null) row.lat = row.lng = null

  let id = null, saved = false, notified = false
  const { SUPABASE_URL: U, SUPABASE_SERVICE_ROLE_KEY: K, WECOM_WEBHOOK_URL: W } = process.env
  if (U && K) try {
    const r = await fetch(`${U}/rest/v1/help_requests`, { method: 'POST',
      headers: { apikey: K, Authorization: `Bearer ${K}`, 'Content-Type': 'application/json', Prefer: 'return=representation' },
      body: JSON.stringify(row) })
    if (r.ok) { saved = true; id = (await r.json())[0]?.id ?? null }
  } catch (e) { console.error('db', e) }

  if (W) try {
    const map = row.lat !== null ? `[Open in AMap](https://uri.amap.com/marker?position=${row.lng},${row.lat}&name=CISO%20help)` : 'No GPS shared'
    const content = [`## 🚨 CISO help request${id ? ` #${id}` : ''}`,
      `**${row.incident}** · injured: ${row.injured ? 'yes' : 'no'} · people: ${row.people}`,
      `Name: ${row.name}`, `Contact: ${row.contact}`,
      `Needs: ${row.needs.join('; ') || '-'}`, `Place: ${row.address || '-'}`, map,
      `Notes: ${row.notes || '-'}`].join('\n')
    const r = await fetch(W, { method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ msgtype: 'markdown', markdown: { content: content.slice(0, 4000) } }) })
    notified = r.ok && (await r.json()).errcode === 0
  } catch (e) { console.error('notify', e) }

  if (!saved && !notified) return res.status(502).json({ error: 'Request not delivered.' })
  return res.status(200).json({ ok: true, id, notified })
}
