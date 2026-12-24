// Standing benefits have no campaign deadline. Keep them out of the sale count and RSS.
export const standing = new Map([
  ['Ongoing cloud credits','Ongoing'],
  ['Free developer tools','Free tier'],
  ['GitHub Student Deals','Student benefit'],
  ['AI coding assistants','Free tier'],
  ['AI chat and inference','Free tier'],
  ['Creative AI and video','Free tier'],
  ['VPN and security','Free tier'],
  ['Cloud storage','Free tier'],
  ['Startup programs','Startup benefit'],
  ['Marketing and SEO','Free tier'],
  ['Desktop and productivity','Free tier'],
  ['Free learning','Free tier'],
  ['GPU notebooks','Free tier']
])

const names = list => new Set(list.split('|'))
const byCategory = (...categories) => r => categories.includes(r.category)
const coding = byCategory('AI coding assistants')
const ai = r=>r.category==='AI chat and inference'||['Adobe Firefly Free','ElevenLabs Free','Leonardo Free'].includes(r.name)
const gpu = names('AMD Developer Cloud|Modal Starter|Runpod Startup Program|Vast.ai Startup Match|Nebius AI Builder')
const big = names('github|microsoft|google-cloud|google|azure|aws|openai|anthropic|cloudflare|dropbox|adobe|notion|docker|figma|logitech|epic-games|steam|jetbrains|gitlab|postman')
const exclusive = names('rackvector-starter-vps|rackvector-yearly-gpu')
export const collections = [
  ['ai-coding','AI Coding Deals','Compare coding assistants by editor, monthly quota and eligibility. A completion and an agent request can consume different allowances.',r=>coding(r)||['GitHub Copilot Student','Camber Student','MCPMate'].includes(r.name)],
  ['free-ai','Free AI Tools','Start with a small prompt, a short clip or a single API request. Compare how often each allowance resets before moving a project into production.',r=>r.status==='ongoing'&&(coding(r)||ai(r)||r.category==='GPU notebooks')],
  ['gpu-cloud','GPU Cloud Deals','Compare on-demand GPUs, prepaid rentals, notebooks and compute credits. Check the GPU count, storage fees and whether stopped instances still cost money.',r=>byCategory('GPU & AI Infrastructure','GPU notebooks')(r)||gpu.has(r.name)],
  ['lifetime','Lifetime Deals','Compare the one-time licence with annual billing for the same number of seats. Check which updates and devices are covered.',r=>/\blifetime\b/i.test(r.price)],
  ['big-brands','Big Brands','Explore well-known vendors across coding, cloud and creative work. This is an editorial selection. The order does not measure popularity.',r=>big.has(r.brand)],
  ['exclusives','New Year Exclusives','Campaigns with a DealAtlas redemption code. Verify the required term and the full first invoice before paying.',r=>exclusive.has(r.id)],
  ['free-forever','Free Forever','Ongoing no-cost plans with no published trial deadline. Plans can change. Stay within usage caps and check whether commercial work qualifies.',r=>standing.get(r.category)==='Free tier'],
  ['privacy','VPN & Security','Compare data caps, device limits, encrypted mail and password management. Check server locations before choosing a VPN.',byCategory('VPN and security')],
  ['storage','Cloud Storage','Compare personal file space with object storage. Check download, operation and retention charges separately.',byCategory('Cloud storage','Security and storage')],
  ['startup','Startup Toolkit','Check eligibility, application steps and credit expiry before budgeting for a new project. Separate application-only grants from self-service plans.',byCategory('Startup programs','Ongoing cloud credits','Marketing and SEO')],
  ['learning','Courses & Student Deals','Compare public lessons with campus benefits and GitHub Education offers. Check renewal and certificate fees before enrolling.',byCategory('Learning','Free learning','GitHub Student Deals')],
  ['hardware','Hardware Deals','Regional offers for physical products. Check shipping, taxes, stock and the local return policy before paying.',byCategory('Hardware')],
  ['gaming','Gaming Deals','Compare store promotions in your region. Check the supported platform, edition and end time before buying.',byCategory('Gaming')]
].map(([slug,title,summary,match])=>({slug,title,summary,match}))

export function memberships(r,now) {
  if (r.status==='upcoming'||(r.start && r.start>now)||(r.end && r.end<=now)) return []
  return collections.filter(c=>c.match(r)).map(c=>c.slug)
}

export function collectionPage(c,records) {
  const rows=records.filter(r=>r.collections.includes(c.slug)).sort((a,b)=>
    (a.end||Infinity)-(b.end||Infinity)||a.name.localeCompare(b.name,'en'))
  const clean=s=>s.replaceAll('|','\\|').replaceAll('<','&lt;').replaceAll('>','&gt;')
  return [
    '# '+c.title+' · 2027', c.summary,
    ...(rows.length ? [
      '**'+rows.length+' offers** · [Filter the directory and compare plans](../../#type=collection-'+c.slug+') · [All collections](../)',
      ['| Offer | Price or benefit | Conditions | Availability |','| --- | --- | --- | --- |',
        ...rows.map(r=>'| ['+clean(r.name)+'](../../deals/'+r.brand+'/) | '+clean(r.price)+' | '+clean(r.terms)+' | '+(r.deadline?'Ends '+clean(r.deadline):standing.get(r.category))+' · ['+clean(r.checked)+']('+r.source+') |')
      ].join('\n'),
      'December dates are in 2026 and January dates in 2027. Open the dated source to check local prices and current limits.'
    ] : ['No active offers in this collection. [Browse other collections](../)']),
    '[How offers are checked](../../editorial/)'
  ].join('\n\n')
}
