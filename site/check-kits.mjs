import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { unzipSync, strFromU8 } from 'fflate'
import { loadImage } from '@napi-rs/canvas'
import { brands } from './brands.mjs'
import { formats } from './cards.mjs'

const badge = await readFile('dist/featured.svg')
const directory = await readFile('dist/share/index.html','utf8')
for (const {slug} of brands) {
  const path = 'deals/'+slug+'/'
  const folder = 'dist/'+path
  const archive = slug+'-dealatlas.zip'
  const page = await readFile(folder+'index.html','utf8')
  assert.ok(page.includes('id="share-kit"'))
  assert.ok(page.includes('href="'+archive+'"'))
  assert.ok(directory.includes('../'+path+'#share-kit'))
  assert.ok(directory.includes('../'+path+archive))
  const files = unzipSync(await readFile(folder+archive))
  assert.ok(badge.equals(files['featured.svg']))
  for (const name of ['embed.html','embed.md','announcement.txt','social.txt']) {
    assert.ok(strFromU8(files[name]).includes('/'+path))
  }
  for (const [key,,w,h] of formats) {
    const name = slug+'-'+key+'.jpg'
    assert.ok((await readFile(folder+name)).equals(files[name]))
    const img = await loadImage(Buffer.from(files[name]))
    assert.equal(img.width,w)
    assert.equal(img.height,h)
    if (key==='social') assert.ok(page.match(/property="og:image" content="([^"]+)"/)[1].endsWith('/'+path+name))
  }
}
console.log('Verified '+brands.length+' vendor kits and '+brands.length*formats.length+' images')
