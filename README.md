# CISO website
React (Vite) frontend + one Vercel serverless function (`api/help.js`).

## Setup
1. `npm install` then `npm run dev` (the help form needs `vercel dev` to run `/api` locally).
2. AMap: create a **Web端 (JS API)** key at console.amap.com → put key + security code in `VITE_AMAP_KEY` / `VITE_AMAP_SECURITY_CODE`. Add your Vercel domain to the key's allowed domains.
3. Supabase: new project → SQL editor → run `supabase.sql`. Copy URL + service_role key to `SUPABASE_URL` / `SUPABASE_SERVICE_ROLE_KEY` (server only, never `VITE_`).
4. Notifications: in a 企业微信 (WeCom) group → add group robot → copy webhook to `WECOM_WEBHOOK_URL`.
5. Edit `src/config.js` (contact phone, WeChat ID) and replace `public/images/wechat-qr.png`.
6. Push to GitHub → import in Vercel → add the env vars → deploy.

A request counts as delivered if it is saved to the database **or** sent to WeCom. If both fail, the student sees the contact person's phone + QR.
