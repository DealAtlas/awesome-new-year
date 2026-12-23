import { createCanvas, GlobalFonts, loadImage } from '@napi-rs/canvas'

export const formats = [
  ['social', 'Landscape', 1200, 630],
  ['square', 'Square', 1080, 1080],
  ['story', 'Story', 1080, 1920]
]

export async function cardRenderer() {
  for (const weight of [500,700]) {
    const path = 'node_modules/@fontsource/geist/files/geist-latin-' + weight + '-normal.woff'
    if (!GlobalFonts.registerFromPath(path, 'Atlas'+weight)) throw Error('Missing font ' + path)
  }
  const globe = await loadImage('brand/globe.png')
  const icon = await loadImage('brand/avatar.png')
  return (brand, width, height) => {
    const canvas = createCanvas(width, height)
    const ctx = canvas.getContext('2d')
    const wide = width > height
    const tall = height > width
    const left = wide ? 64 : 78
    const top = tall ? 210 : 58
    const edge = tall ? 1670 : height-62
    const backdrop = ctx.createRadialGradient(width*.86,height*.36,0,width*.8,height*.32,width)
    backdrop.addColorStop(0,'#2546b5')
    backdrop.addColorStop(.6,'#101e50')
    backdrop.addColorStop(1,'#081434')
    ctx.fillStyle = backdrop
    ctx.fillRect(0,0,width,height)
    function text(value,x,y,size,max,color='#fff',weight=700) {
      do { ctx.font = size-- + 'px Atlas' + weight } while (ctx.measureText(value).width > max && size>20)
      ctx.fillStyle=color
      ctx.fillText(value,x,y)
    }
    const size = wide ? 518 : tall ? 910 : 555
    const x = wide ? 644 : (width-size)/2
    const y = wide ? 8 : tall ? 300 : 94
    for (const radius of [0.49,0.57,0.68]) {
      ctx.beginPath()
      ctx.arc(x+size/2,y+size/2,radius*size,0,2*Math.PI)
      ctx.strokeStyle='#99c5ff29'
      ctx.lineWidth=1.5
      ctx.stroke()
    }
    ctx.drawImage(globe,x,y,size,size)
    ctx.drawImage(icon,left,top,62,62)
    text('DealAtlas',left+76,top+46,42,240)
    const baseline = wide ? 324 : tall ? 1370 : 775
    const max = wide ? 596 : width-2*left
    text('F E A T U R E D   B R A N D',left,baseline-(wide?109:119),wide?19:25,max,'#62f5bc')
    text(brand.name,left,baseline,wide?88:112,max)
    text('New Year Deals 2027',left,baseline+(wide?68:83),wide?44:62,max,'#d5e0ff',500)
    ctx.fillStyle='#889de559'
    ctx.fillRect(left,edge-58,width-2*left,2)
    text('dealatlas.github.io/awesome-new-year/deals/'+brand.slug+'/',left,edge,wide?24:29,width-2*left,'#c4d2ff',500)
    return canvas.toBuffer('image/jpeg', 93)
  }
}
