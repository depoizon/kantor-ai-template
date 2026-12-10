import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
const assets = new Map([
  ['/', ['index.html', 'text/html']],
  ['/office.js', ['office.js', 'text/javascript']],
  ['/vendor/three.module.js', ['vendor/three.module.js', 'text/javascript']],
]);
const roles = new Set(['manager','designer','scholar','validator','writer','paraphraser','coder','auditor','parser','formatter']);
const phases = new Set(['running','processing','queued','waiting','done','failed','cancelled','unknown']);
function demo() {
  return { connected:true, observed_at:Math.floor(Date.now()/1000), active_turns:1,
    label:'Mode demo', workers:[{to:'designer',phase:'running'}],
    tasks:[{role:'designer',phase:'running'},{role:'manager',phase:'done'}], handoffs:[] };
}
async function runtime() {
  const url = process.env.OFFICE_STATE_URL;
  if (!url) return demo();
  const endpoint = new URL(url);
  if (endpoint.protocol !== 'https:' || endpoint.username || endpoint.password) throw Error('HTTPS required');
  const token = process.env.OFFICE_STATE_TOKEN;
  const response = await fetch(endpoint,{headers:token?{Authorization:'Bearer '+token}:{},redirect:'error',signal:AbortSignal.timeout(2700)});
  if (!response.ok) throw Error('Provider unavailable');
  const {runtime:rt} = await response.json();
  if (!rt || typeof rt.observed_at !== 'number') throw Error('Invalid runtime');
  const entries = (input, key) => Array.isArray(input) ? input.slice(0,30)
    .filter(item=>roles.has(item?.[key]) && phases.has(item?.phase))
    .map(item=>({[key]:item[key],phase:item.phase})) : [];
  return {connected:rt.connected===true,observed_at:rt.observed_at,
    active_turns:Number.isSafeInteger(rt.active_turns)?Math.max(0,rt.active_turns):0,label:'Runtime AI',
    workers:entries(rt.workers,'to'),tasks:entries(rt.tasks,'role'),
    handoffs:Array.isArray(rt.handoffs)?rt.handoffs.slice(-8).filter(item=>roles.has(item?.from_role)&&roles.has(item?.to_role)&&item.evidence==='explicit_runtime_handoff').map(item=>({from_role:item.from_role,to_role:item.to_role,evidence:'explicit_runtime_handoff'})):[]};
}
createServer(async (req,res)=>{
  const route=new URL(req.url,'http://localhost').pathname;
  res.setHeader('X-Content-Type-Options','nosniff');
  try {
    if (req.method!=='GET') {res.writeHead(405).end();return;}
    if (route==='/api/state') {
      const state=await runtime();
      res.writeHead(200,{'Content-Type':'application/json','Cache-Control':'no-store'}).end(JSON.stringify({runtime:state}));
      return;
    }
    const asset=assets.get(route);
    if (!asset) {res.writeHead(404).end();return;}
    const body=await readFile(new URL('./public/'+asset[0],import.meta.url));
    res.writeHead(200,{'Content-Type':asset[1]+'; charset=utf-8'}).end(body);
  } catch {res.writeHead(502,{'Content-Type':'application/json'}).end('{"error":"Status tidak tersedia"}');}
}).listen(Number(process.env.PORT||4173),process.env.HOST||'127.0.0.1');
