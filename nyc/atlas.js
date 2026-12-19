// Transcode lossless WebP off the main thread. BC7 mode 6 stores each 4x4
// tile in 16 bytes with one index shared by the three colour channels.
function encode(rgba,w,h) {
  const blocks=new Uint32Array(Math.ceil(w/4)*Math.ceil(h/4)*4)
  const tile=new Int32Array(16)
  let offset=0
  for(let y=0;y<h;y+=4) for(let x=0;x<w;x+=4) {
    let min=2048,max=-1,a=0,b=0
    for(let i=0;i<16;i++) {
      const p=4*(Math.min(h-1,y+(i>>2))*w+Math.min(w-1,x+(i&3)))
      tile[i]=p
      const l=rgba[p]*2+rgba[p+1]*3+rgba[p+2]
      if(l<min){min=l;a=p}
      if(l>max){max=l;b=p}
    }
    let r=rgba[a],g=rgba[a+1],blue=rgba[a+2]
    let R=rgba[b],G=rgba[b+1],B=rgba[b+2]
    const dr=R-r,dg=G-g,db=B-blue
    const scale=15/Math.max(1,dr*dr+dg*dg+db*db)
    let low=0,high=0,reverse=false
    for(let i=0;i<16;i++){
      const p=tile[i]
      const f=((rgba[p]-r)*dr+(rgba[p+1]-g)*dg+(rgba[p+2]-blue)*db)*scale
      let j=Math.max(0,Math.min(15,Math.round(f)))
      if(!i)reverse=j>7
      if(reverse)j=15-j
      if(i<8)low|=j<<(4*i)
      else high|=j<<(4*i)
    }
    // The first index omits its high bit. Reverse endpoints when necessary.
    if(reverse){r=rgba[b];g=rgba[b+1];blue=rgba[b+2];R=rgba[a];G=rgba[a+1];B=rgba[a+2]}
    let p0=((r&1)+(g&1)+(blue&1))>>1,p1=((R&1)+(G&1)+(B&1))>>1
    // Uniform swatches can represent all 8 channel bits by selecting the
    // middle index between two equal-parity endpoints. This avoids hue steps.
    if(min===max && Math.max(r,g,blue)<255){
      R=r+(r&1);G=g+(g&1);B=blue+(blue&1)
      p0=p1=0
      low=0x77777777;high=low
    }else{
      // Round the minority channel evenly instead of always stripping its low bit.
      const up=((x^y)&4)?1:0
      const a0=up-p0,a1=up-p1
      r=Math.max(0,Math.min(255,r+a0))
      g=Math.max(0,Math.min(255,g+a0))
      blue=Math.max(0,Math.min(255,blue+a0))
      R=Math.max(0,Math.min(255,R+a1))
      G=Math.max(0,Math.min(255,G+a1))
      B=Math.max(0,Math.min(255,B+a1))
    }
    blocks[offset++]=64 | ((r>>1)<<7) | ((R>>1)<<14) | ((g>>1)<<21) | ((G>>1)<<28)
    blocks[offset++]=(G>>5) | ((blue>>1)<<3) | ((B>>1)<<10) | 0x7ffe0000 | (p0<<31)
    blocks[offset++]=p1 | ((low&7)<<1) | (low&0xfffffff0)
    blocks[offset++]=high
  }
  return new Uint8Array(blocks.buffer)
}
onmessage=async ({data:{url}})=>{
  try {
    const blob=await (await fetch(url)).blob()
    const image=await createImageBitmap(blob,{colorSpaceConversion:'none'})
    const canvas=new OffscreenCanvas(image.width,image.height)
    const ctx=canvas.getContext('2d',{willReadFrequently:true,alpha:false})
    ctx.drawImage(image,0,0)
    const levels=[]
    for(let w=image.width,h=image.height;w&&h;w>>=1,h>>=1){
      if(levels.length)ctx.drawImage(canvas,0,0,w*2,h*2,0,0,w,h)
      const data=encode(ctx.getImageData(0,0,w,h).data,w,h)
      levels.push({width:w,height:h,data})
    }
    image.close()
    postMessage(levels,levels.map(l=>l.data.buffer))
  } catch(e) { postMessage(null) }
}
