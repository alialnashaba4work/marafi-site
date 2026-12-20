import {icon} from './icons.js'
async function canvasPage(pdf,n,maxSize){
 const page=await pdf.getPage(n);
 const rect=page.getViewport({scale:1}),scale=maxSize/Math.max(rect.width,rect.height);
 const viewport=page.getViewport({scale});
 const c=document.createElement('canvas');c.width=Math.round(viewport.width);c.height=Math.round(viewport.height);
 const ctx=c.getContext('2d',{willReadFrequently:true});
 await page.render({canvasContext:ctx,viewport,background:'white'}).promise;
 return c
}
function crop(c){
 const w=c.width,h=c.height,a=c.getContext('2d').getImageData(0,0,w,h).data;
 let x0=w,y0=h,x1=-1,y1=-1;
 const start=(Math.floor(.03*w)+w*Math.floor(.03*h))*4;
 const diff=i=>Math.abs(a[i]-a[start])+Math.abs(a[i+1]-a[start+1])+Math.abs(a[i+2]-a[start+2]);
 let maximum=0;
 for(let i=0;i<a.length;i+=4)maximum=Math.max(maximum,diff(i));
 const cutoff=Math.max(42,Math.min(198,.52*maximum));
 for(let i=0;i<a.length;i+=4){
  if(diff(i)<cutoff)continue;
  const x=i/4%w,y=Math.floor(i/4/w);
  x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y)
 }
 if(x1-x0<16||y1-y0<10)return c;
 let pad=Math.ceil(Math.min(x1-x0,y1-y0)*.13);
 x0=Math.max(0,x0-pad);x1=Math.min(w,x1+pad+1);y0=Math.max(0,y0-pad);y1=Math.min(h,y1+pad+1);
 const clipped=document.createElement('canvas');
 clipped.width=x1-x0;clipped.height=y1-y0;
 clipped.getContext('2d').drawImage(c,-x0,-y0);
 return clipped
}
export async function choosePage(file){
 const box=document.createElement('dialog');
 box.setAttribute('aria-labelledby','pdfTitle');
 box.innerHTML='<div class="pdfhead"><h2 id="pdfTitle">اختر صفحة الشعار</h2><button type="button" aria-label="إلغاء">'+icon('x')+'</button></div><p class="pdfstatus" role="status">جارٍ تحضير الصفحات…</p><div class="thumbs"></div><div class="pdffoot"><label><input type="checkbox" checked> قص الهوامش تلقائيًا</label><button type="button" class="apply" disabled>تطبيق الشعار</button></div>';
 document.body.append(box);
 const head=box.querySelector('.pdfhead button'),grid=box.querySelector('.thumbs'),apply=box.querySelector('.apply'),status=box.querySelector('p');
 let doc=null,pick=1,index=0,stopped=false,finish;
 const result=new Promise(resolve=>{finish=resolve});
 const stop=()=>{stopped=true;finish(null)};
 head.onclick=stop;
 box.oncancel=e=>{e.preventDefault();stop()};
 box.showModal();
 try{
  const lib=await import('./assets/pdf/pdf.min.mjs');
  lib.GlobalWorkerOptions.workerSrc=new URL('./assets/pdf/pdf.worker.min.mjs',import.meta.url).href;
  const job=lib.getDocument({data:await file.arrayBuffer(),isEvalSupported:false,useWasm:false,useSystemFonts:true});
  const protectedFile=new Promise((resolve,reject)=>{job.onPassword=()=>{reject(Error('protected'));job.destroy().catch(()=>{})}});
  doc=await Promise.race([job.promise,protectedFile]);
  if(stopped)return null;
  status.textContent='الصفحة 1 من '+doc.numPages;
  const onPick=n=>{
   pick=n;status.textContent='الصفحة '+pick+' من '+doc.numPages;
   grid.querySelectorAll('button[data-n]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.n===n))
  };
  const next=async()=>{
   grid.querySelector('.more')?.remove();
   const end=Math.min(doc.numPages,index+12);
   while(index<end&&!stopped){
    const n=++index,c=await canvasPage(doc,n,330);
    if(stopped)break;
    const b=document.createElement('button');b.type='button';b.dataset.n=n;b.setAttribute('aria-pressed',n===pick);
    b.append(c,document.createTextNode('صفحة '+n));b.onclick=()=>onPick(n);grid.append(b);apply.disabled=false
   }
   if(index<doc.numPages&&!stopped){
    let b=document.createElement('button');b.textContent='صفحات إضافية';b.className='more';b.onclick=()=>next().catch(stop);grid.append(b)
   }
  };
  apply.onclick=()=>{apply.disabled=true;stopped=true;finish(pick)};
  next().catch(stop);
  const n=await result;
  if(!n)return null;
  status.textContent='جارٍ تجهيز الشعار…';
  const chosen=await canvasPage(doc,n,1900);
  const out=box.querySelector('input').checked?crop(chosen):chosen;
  return new Promise(resolve=>out.toBlob(resolve,'image/png'))
 }finally{
  box.close();box.remove();if(doc)doc.destroy()
 }
}
