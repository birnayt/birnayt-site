import { readFile } from 'node:fs/promises';
// Requires a Cloudflare API token with Workers Scripts: Edit, scoped to the site account.
// This updates the existing dedicated Worker only. It never writes DNS or email configuration.
const account = process.env.CLOUDFLARE_ACCOUNT_ID;
const token = process.env.CLOUDFLARE_API_TOKEN;
if (!/^[a-f0-9]{32}$/i.test(account || '') || !token) {
  console.error('Set CLOUDFLARE_ACCOUNT_ID and CLOUDFLARE_API_TOKEN in your environment.');
  process.exit(1);
}
const data = new FormData();
data.append('metadata', new Blob([JSON.stringify({main_module:'worker.mjs',compatibility_date:'2026-12-23',observability:{enabled:true,traces:{enabled:true}}})],{type:'application/json'}));
data.append('worker.mjs',new Blob([await readFile(new URL('./worker.mjs',import.meta.url))],{type:'application/javascript+module'}),'worker.mjs');
const result=await fetch('https://api.cloudflare.com/client/v4/accounts/'+account+'/workers/scripts/birnayt-personal-site',{method:'PUT',headers:{Authorization:'Bearer '+token},body:data});
const payload=await result.json();
if (!result.ok || !payload.success) { console.error('Deployment failed:',payload.errors); process.exit(1); }
console.log('Deployment complete:',payload.result.id,payload.result.deployment_id);
