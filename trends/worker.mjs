import { DurableObject } from 'cloudflare:workers'

const origin = 'https://dealatlas.github.io'
const headers = { 'Access-Control-Allow-Origin': origin, 'Cache-Control': 'no-store' }
const minute = () => Math.floor(Date.now()/60000)

export class Counts extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env)
    this.sql = ctx.storage.sql
    this.sql.exec('CREATE TABLE IF NOT EXISTS clicks (t INTEGER, deal TEXT, n INTEGER, PRIMARY KEY(t,deal))')
  }
  async record(id) {
    const t = minute()
    this.sql.exec('INSERT INTO clicks VALUES (?,?,1) ON CONFLICT(t,deal) DO UPDATE SET n=n+1',t,id)
    if (!(await this.ctx.storage.getAlarm())) await this.ctx.storage.setAlarm(Date.now()+3600000)
  }
  async alarm() {
    this.sql.exec('DELETE FROM clicks WHERE t<=?',minute()-10080)
    if (this.sql.exec('SELECT 1 FROM clicks LIMIT 1').toArray().length)
      await this.ctx.storage.setAlarm(Date.now()+3600000)
  }
  rankings() {
    const t = minute()
    return this.sql.exec('SELECT deal AS id, sum(CASE WHEN t>? THEN n ELSE 0 END) AS day, sum(n) AS week FROM clicks WHERE t>? GROUP BY deal',t-1440,t-10080).toArray()
  }
}

let valid, until = 0
async function listed(id) {
  if (Date.now() >= until) {
    const res = await fetch(origin+'/awesome-new-year/deals.json')
    if (!res.ok) return false
    valid = new Map((await res.json()).offers.filter(r=>r.status==='seasonal').map(r=>[r.id,Date.parse(r.end)]))
    until = Date.now()+300000
  }
  return valid.get(id)>Date.now()
}

export default {
  async fetch(req,env,ctx) {
    const url = new URL(req.url)
    const counts = env.COUNTS.getByName('new-year-2027')
    if (req.method==='GET' && url.pathname==='/trends') {
      const cache = caches.default
      const key = url.origin+'/trends'
      const hit = await cache.match(key)
      if (hit) return hit
      const res = Response.json(await counts.rankings(), {headers:{...headers,'Cache-Control':'public, max-age=60'}})
      ctx.waitUntil(cache.put(key,res.clone()))
      return res
    }
    if (req.method!=='POST' || url.pathname!=='/click' || req.headers.get('Origin')!==origin)
      return new Response(null,{status:403,headers})
    const id = url.searchParams.get('id') || ''
    if (!/^[a-z0-9-]{1,100}$/.test(id)) return new Response(null,{status:400,headers})
    const limit = await env.LIMIT.limit({key:req.headers.get('CF-Connecting-IP') || 'unknown'})
    if (!limit.success) return new Response(null,{status:429,headers})
    if (!await listed(id)) return new Response(null,{status:404,headers})
    await counts.record(id)
    return new Response(null,{status:204,headers})
  }
}
