import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { strToU8, zipSync } from 'fflate'
import { cardRenderer, formats } from './cards.mjs'

const esc = text => text.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const plain = text => text.replace(/\[([^\]]+)\]\([^)]+\)/g,'$1').replace(/\*\*|`/g,'').trim()
const sentence = value => value && /[.!?]$/.test(value) ? value : value+'.'

export function kitText(b,base) {
  const url = base+'deals/'+b.slug+'/'
  const badge = base+'featured.svg'
  const alt = 'Featured on DealAtlas 2027'
  const html = '<a href="'+esc(url)+'">\n  <img src="'+esc(badge)+'" alt="'+alt+'" width="240" height="64">\n</a>'
  const markdown = '[!['+alt+']('+badge+')]('+url+')'
  const active = b.rows.filter(r=>r.status!=='Archived')
  const offers = active.map(r=>{
    const [,price,terms,date] = r.values.map(plain)
    const timing = r.status==='Upcoming' ? 'Scheduled for '+terms :
      r.status==='Seasonal' ? 'Ends '+date : r.status==='Ongoing' ? 'Ongoing benefit' : r.status
    return r.name+' — '+timing+'\n'+sentence(price)+(r.status==='Upcoming'?'':' '+sentence(terms))
  }).join('\n\n')
  const subject = b.name+' in the DealAtlas New Year 2027 guide'
  const message = active.length
    ? subject+'\n\n'+offers+'\n\nDecember dates are in 2026 and January dates are in 2027. Check eligibility, availability and the final price before ordering.'
    : subject+'\n\nThe offer window has closed. The archived guide preserves the original terms.'
  return {url,html,markdown,announcement:message+'\n\nRead the full guide at '+url,
    social:subject+(active.length ? ' — see the terms and availability.' : ' — archived offers.')+'\n'+url}
}

export function kitDirectory(entries, repo) {
  return ['# Promote your product sale','',
    'Submit a seasonal offer, launch discount or coupon for review. Listings are free. If your offer is accepted, shoppers can find it in the directory and follow a direct link to your offer page.','',
    '[Submit a deal](https://github.com/' + repo + '/issues/new?template=deal.yml) · [Listing criteria](../editorial/)','',
    '## Seller sharing kits','',
    'Find your brand to download three social images, a badge and announcement templates for your campaign. Sharing is optional and has no effect on placement.','',
    '| Brand | Products | Assets |','| --- | --- | --- |',
    ...entries.map(b=>'| ['+b.name+'](../deals/'+b.slug+'/#share-kit) | '+b.products.join(', ')+' | [Download ZIP](../deals/'+b.slug+'/'+b.slug+'-dealatlas.zip) |')
  ].join('\n')
}

export async function kitBuilder(base) {
  const render = await cardRenderer()
  const badge = await readFile('brand/featured.svg')
  await writeFile('dist/featured.svg',badge)
  return async b => {
    const folder = 'dist/deals/'+b.slug+'/'
    await mkdir(folder,{recursive:true})
    const copy = kitText(b,base)
    const files = {'featured.svg':badge}
    const cards = formats.map(([key,label,w,h])=>{
      const file = b.slug+'-'+key+'.jpg'
      files[file] = render(b,w,h)
      return '<a href="'+file+'" download><img loading="lazy" width="'+w+'" height="'+h+'" src="'+file+'" alt="'+esc(b.name)+' '+label+' card">'+label+' ↓<small>'+w+' × '+h+'</small></a>'
    })
    const fields = [
      ['html','HTML','embed.html'],['markdown','Markdown','embed.md'],
      ['social','Social post','social.txt'],['announcement','Announcement','announcement.txt']
    ].map(([id,label,filename])=>{
      files[filename]=strToU8(copy[id]+'\n')
      return '<div class="kit-field"><label for="kit-'+id+'">'+label+'</label><button type="button" hidden data-copy="kit-'+id+'">Copy '+label.toLowerCase()+'</button><textarea id="kit-'+id+'" readonly rows="'+(id==='announcement'?7:3)+'">'+esc(copy[id])+'</textarea></div>'
    })
    files['README.txt']=strToU8('DealAtlas 2027 · '+b.name+'\n'+copy.url+'\n\nSharing is optional. The badge indicates inclusion, not endorsement. Check the latest prices and dates before posting. Use the badge and cards as supplied to share your listing.\n')
    await Promise.all(Object.entries(files).filter(([file])=>file.endsWith('.jpg')).map(([file,data])=>writeFile(folder+file,data)))
    await writeFile(folder+b.slug+'-dealatlas.zip',zipSync(files,{level:0}))
    return `<aside id="share-kit" aria-labelledby="kit-heading">
      <div class="line"><h2 id="kit-heading">Share ${esc(b.name)} on DealAtlas</h2>
      <a class="kit-download" href="${b.slug}-dealatlas.zip" download>Download kit ↓ ZIP</a></div>
      <p>Choose a format to download or get the complete kit. <a href="../../share/">All brands →</a></p>
      <div class="kit-cards">${cards.join('')}</div>
      <div class="kit-badge"><img width="240" height="64" src="../../featured.svg" alt="Featured on DealAtlas 2027"><a href="../../featured.svg" download>Download SVG ↓</a></div>
      <small>The badge links to this guide. Sharing is optional. Inclusion does not imply endorsement.</small>
      ${fields.slice(0,2).join('')}
      <h3>Announce your listing</h3>
      <small>Adapt the wording and check the dates, availability and prices before publishing.</small>
      ${fields.slice(2).join('')}
      <div aria-live="polite" class="kit-notice"></div>
    </aside>`
  }
}
