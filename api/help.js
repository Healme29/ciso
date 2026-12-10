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

  let id = null, saved = false
  const { SUPABASE_URL: U, SUPABASE_SERVICE_ROLE_KEY: K } = process.env
  if (U && K) try {
    const r = await fetch(`${U}/rest/v1/help_requests`, { method: 'POST',
      headers: { apikey: K, Authorization: `Bearer ${K}`, 'Content-Type': 'application/json', Prefer: 'return=representation' },
      body: JSON.stringify(row) })
    if (r.ok) { saved = true; id = (await r.json())[0]?.id ?? null }
  } catch (e) { console.error('db', e) }

  if (!saved) return res.status(502).json({ error: 'Request not delivered.' })
  return res.status(200).json({ ok: true, id })
}
