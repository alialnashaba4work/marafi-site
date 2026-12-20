// Keep the drawing work away from the controls and touch handlers.
const cache=new Map();
async function fetchFile(name,compressed=false){
 const response=await fetch('assets/'+name);
 if(!response.ok)throw Error('Asset '+name+' '+response.status);
 if(!compressed)return response.arrayBuffer();
 const data=await response.arrayBuffer();
 if(new Uint8Array(data)[0]!==31)return data;
 return new Response(new Blob([data]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()
}
function cached(file){
 if(!cache.has(file))cache.set(file,fetchFile(file,true));
 return cache.get(file)
}
function layout(key){return Promise.all([cached(key+'.bin'),cached(key+'.ao')])}
const setup=Promise.all([fetchFile('studio.wasm').then(b=>WebAssembly.instantiate(b)).catch(async()=>({instance:{exports:await import('./assets/render-fallback.js')}})),cached('studio.bin'),layout('groups')]).then(([result,studio])=>{
 const m=result.instance.exports;
 new Uint8Array(m.memory.buffer,m.input(),studio.byteLength).set(new Uint8Array(studio));
 if(!m.loadModel(0))throw Error('Studio mesh');
 return m
});
let active,painted=false;
async function update({data}){
 const m=await setup;
 if(data.type==='paint'){
  data.maps.forEach((pixels,i)=>{new Uint8Array(m.memory.buffer,m.texture(i),pixels.byteLength).set(pixels);m.mips(i)});
  painted=true;return
 }
 if(!painted)throw Error('Missing artwork');
 const {w,h,plan,pose,fx,lighting,overhead,id,save}=data;
 if(plan!==active){
  const [geo,ao]=await layout(plan);
  for(const [source,location] of [[geo,m.input()],[ao,m.lighting()]]){
    new Uint8Array(m.memory.buffer,location,source.byteLength).set(new Uint8Array(source))
  }
  if(!m.loadModel(1))throw Error('Layout mesh');
  active=plan
 }
 const [x,y,z,yaw,pitch]=pose;
 const frame=m.frame(),need=frame+8*w*h-m.memory.buffer.byteLength;
 if(need>0)m.memory.grow(Math.ceil(need/65536));
 const start=performance.now();
 const pass=(dx,dy)=>m.render(w,h,fx,x,y,z,Math.sin(yaw),Math.cos(yaw),Math.sin(pitch),Math.cos(pitch),...lighting,overhead?1:0,dx,dy);
 const offsets=save?[[.125,-.375],[-.125,.375],[.375,.125],[-.375,-.125]]:[[0,0]];
 const surface=new Uint8ClampedArray(m.memory.buffer,frame,w*h*4);
 let pixels;
 for(let k=0;k<offsets.length;k++){
  pass(...offsets[k]);
  if(!k)pixels=surface.slice();
  else for(let j=0;j<pixels.length;j++)pixels[j]+=(surface[j]-pixels[j])/(k+1);
  if(save)postMessage({progress:20*(k+1)})
 }
 postMessage({id,w,h,pixels,save,ms:performance.now()-start},[pixels.buffer])
}
let jobs=Promise.resolve();
self.onmessage=e=>{jobs=jobs.then(()=>update(e)).catch(err=>{postMessage({err:err.message});})};
