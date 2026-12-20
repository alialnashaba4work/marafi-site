import {icon} from './icons.js';
import {artwork,prepare,image} from './identity.js';
const $=id=>document.getElementById(id);
const viewer=$('viewer'),canvas=$('room'),ctx=canvas.getContext('2d',{alpha:false}),loading=$('loading');
const worker=new Worker('./render.js');
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),pi=Math.PI;
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
let state={},ready=false,initialized=false,blocked=false,queued=null,nextID=0,busy=false;
let activeFile='',custom=null,uploadToken=0,toastTimer,pose,zoom,animating=false,animateEnv=0,settle,memScans=false;
let lighting=[1,1,0],pointers=new Map(),oldPinch=0;
const shots=$('shot'),brand=$('brand');
const slideBtn=document.createElement('button');
slideBtn.id='slides';viewer.append(slideBtn);
slideBtn.title='تبديل شريحة العرض';
slideBtn.addEventListener('click',()=>{state.slide=(state.slide+1)%3;sync();paint();draw()});
const title=['ورشة عمل','محاور الورشة','تطبيق عملي'];
function fresh(){
 state={plan:'groups',view:'entry',day:true,light:true,open:false,brand:true,slide:0};
 lighting=[1,1,0];let a=animateEnv;cancelAnimationFrame(a);animating=false;newCamera();
}
function camera(){
 if(state.view==='entry')return [-.225,1.724,4.129,.027,.118];
 if(state.view==='stage')return [.025,1.435,-.616,-.026,.083];
 if(state.view==='lounge')return [.54,1.554,.34,-pi+.21,.189];
 if(state.view==='top')return [0,0,0,-1.23,.826];
 if(state.plan==='theatre')return [-.819,1.372,-4.484,pi,.678];
 if(state.plan==='meeting')return [.972,1.329,.61,-pi/2,.971];
 return [.971,1.277,2.269,-.021,.889]
}
function newCamera(){pose=camera();zoom=1}
function setPressed(att,val){
 document.querySelectorAll('[data-'+att+']').forEach(b=>b.setAttribute('aria-pressed',b.dataset[att]===val))
}
function sync(){
 setPressed('view',state.view);setPressed('plan',state.plan);setPressed('time',state.day?'day':'night');
 $('lights').setAttribute('aria-checked',state.light);
 $('blinds').setAttribute('aria-checked',state.open);
 brand.setAttribute('aria-checked',state.brand);
 document.querySelector('.branding').classList.toggle('muted',!state.brand);
 viewer.classList.toggle('plan',state.view==='top');
 $('remove').hidden=!custom;
 $('brandname').textContent=custom?activeFile:'مرافئ';
 $('brandname').title=custom?activeFile:'مركز مرافئ للتدريب والتطوير';
 $('logo').src=custom?custom.src:'assets/marafi-blue-mark.svg';
 slideBtn.hidden=state.view!=='stage';slideBtn.innerHTML=icon('present')+'<span>تبديل الشريحة</span><b dir="ltr">'+(state.slide+1)+' / 3</b>';
 slideBtn.setAttribute('aria-label','تبديل الشريحة، '+title[state.slide]);
}
function paint(){
 if(!ready)return;
 const maps=artwork(state.brand,custom,state.slide);
 worker.postMessage({type:'paint',maps},maps.map(d=>d.buffer));
}
function notify(msg){
 clearTimeout(toastTimer);$('toast').textContent=msg;$('toast').classList.add('show');
 $('hint').classList.remove('show');slideBtn.classList.add('invisible');
 toastTimer=setTimeout(()=>{$('toast').classList.remove('show');slideBtn.classList.remove('invisible')},2400);
}
function fail(msg){
 console.error(msg);if(blocked)return;blocked=true;
 loading.classList.remove('done');loading.hidden=false;loading.querySelector('div').textContent='تعذّر تحميل القاعة. تحقّق من الاتصال وحاول من جديد.';
 const retry=document.createElement('button');retry.textContent='إعادة المحاولة';retry.onclick=()=>location.reload();loading.append(retry);
}
function config(w,h,save){
 let p=pose.slice(),ar=w/h,q=0,overhead=state.view==='top';
 if(overhead){
   if(ar<1.2)p[3]+=1.54;
   const a=p[3],b=p[4],d=23;
   const sa=Math.sin(a),ca=Math.cos(a),sp=Math.sin(b),cp=Math.cos(b);
   p[0]=-d*sa*cp;p[1]=1.08+d*sp;p[2]=d*ca*cp;
   let maxH=0,maxW=0;
   for(let x of [-3,3])for(let z of [-5,5])for(let y of [-.1,2.9]){
    const D=d+(x*sa-z*ca)*cp-(y-1.08)*sp;
    maxW=Math.max(maxW,Math.abs(x*ca+z*sa)/D);
    maxH=Math.max(maxH,Math.abs((x*sa-z*ca)*sp+(y-1.08)*cp)/D);
   }
   q=Math.min(.457*w/maxW,(canvas.clientWidth>730&&h/w<.86?.405:.395)*h/maxH);
   if(canvas.clientWidth>730){const rise=.057*h/q*d;p[0]-=rise*sa*sp;p[1]-=rise*cp;p[2]+=rise*ca*sp}
 }else if(state.view==='stage'){
   q=Math.min(.686*w,1.43*h);
   p[4]+=(ar<1.4?.047:0);
 }else if(state.view==='table'){
   q=Math.min(1.36*w,1.34*h)*(state.plan==='meeting'?1.06:1);
   if(ar<1.4)p[4]+=.024;
 }else if(state.view==='lounge'){
   q=Math.min(.46*w,1.04*h);if(ar<1.64)q=Math.min(.605*w,.92*h)
 }else {
   q=Math.min(w*.536,h*1.315);
   if(ar<1.69)q=Math.min(w*.733,h*.913);
   if(ar<1.2){p[0]*=.35;p[3]-=.019;p[4]+=.019;q=Math.max(q,h*.565)}
 }
 return {w,h,plan:state.plan,pose:p,fx:q*zoom,lighting:[...lighting],overhead,id:++nextID,save}
}
let fastTarget=205000,waitingSave=false;
function draw(fast=false,save=false){
 if(!ready||blocked)return;
 if(busy){if(save)waitingSave=true;else queued={fast};return}
 const w=canvas.clientWidth||1000,h=canvas.clientHeight||550;
 let ratio=fast?Math.min(1,Math.sqrt(fastTarget/(w*h))):Math.min(2,Math.sqrt(8294400/(w*h)),Math.max(Math.min(1.65,Math.sqrt(2850000/(w*h))),devicePixelRatio));
 const msg=save?config(3840,2160,true):config(Math.round(w*ratio),Math.round(h*ratio),false);
 busy=true;memScans=fast;
 worker.postMessage(msg);
}
function settleSoon(){
 clearTimeout(settle);draw(true);
 settle=setTimeout(()=>{if(!animating)draw()},120)
}
function exportShot(data){
 const target=document.createElement('canvas');target.width=data.width;target.height=data.height;
 target.getContext('2d').putImageData(data,0,0);
 target.toBlob(blob=>{
  shots.disabled=false;shots.querySelector('span').innerHTML='حفظ لقطة <bdi>4K</bdi>';
  if(!blob){notify('تعذّر حفظ اللقطة');return}
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='Midad-'+state.plan+'-'+state.view+'-4K.png';document.body.appendChild(a);a.click();a.remove();
  setTimeout(()=>URL.revokeObjectURL(a.href),40000);notify('تم تجهيز لقطة 4K بجودة 3840 × 2160')
 },'image/png')
}
worker.onerror=e=>fail(e.message);
worker.onmessage=({data})=>{
 if(!data.progress)busy=false;
 if(data.err){fail(data.err);return}
 if(data.progress){shots.querySelector('span').textContent='تجهيز '+data.progress+'٪';return}
 const {w,h,pixels,save,ms}=data,im=new ImageData(pixels,w,h);
 if(save)exportShot(im);
 else{
  if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}
  ctx.putImageData(im,0,0);
  if(memScans)fastTarget=clamp(fastTarget*(.6+.4*42/Math.max(ms,6)),107000,486000);
  if(!initialized){
    initialized=true;loading.classList.add('done');setTimeout(()=>{loading.hidden=true},255);
    $('hint').classList.add('show');setTimeout(()=>$('hint').classList.remove('show'),3500);
  }
 }
 if(waitingSave){waitingSave=false;draw(false,true)}
 else if(queued){const f=queued.fast;queued=null;draw(f)}
};
function rerender(){sync();draw()}
function changeEnv(){
 cancelAnimationFrame(animateEnv);
 const start=performance.now(),from=[...lighting],to=[+state.light,+state.day,+state.open];
 const duration=reduce?0:(from[2]!==to[2]?780:345);
 sync();animating=true;
 function tick(t){
   let k=duration?clamp((t-start)/duration,0,1):1;k=k*k*(3-2*k);
   lighting=from.map((a,i)=>a+(to[i]-a)*k);
   animating=k<1;draw(animating);if(animating)animateEnv=requestAnimationFrame(tick)
 }
 tick(start)
}
$('lights').onclick=()=>{state.light=!state.light;changeEnv()};
$('blinds').onclick=()=>{state.open=!state.open;changeEnv()};
brand.onclick=()=>{state.brand=!state.brand;sync();paint();draw()};
document.querySelectorAll('[data-plan]').forEach(b=>b.onclick=()=>{
 if(state.plan===b.dataset.plan)return;
 state.plan=b.dataset.plan;if(state.view==='table')newCamera();rerender()
});
document.querySelectorAll('[data-view]').forEach(b=>b.onclick=()=>{
 state.view=b.dataset.view;newCamera();rerender()
});
document.querySelectorAll('[data-time]').forEach(b=>b.onclick=()=>{state.day=b.dataset.time==='day';changeEnv()});
function zoomBy(k,fast=false){zoom=clamp(zoom*k,state.view==='top'?.72:.73,3.45);if(fast)settleSoon();else draw()}
$('plus').onclick=()=>zoomBy(1.23);$('minus').onclick=()=>zoomBy(1/1.23);
function dropBrand(){++uploadToken;if(custom)URL.revokeObjectURL(custom.src);custom=null;activeFile='';$('upload').value=''}
$('remove').onclick=()=>{dropBrand();state.brand=true;sync();paint();draw();notify('عادت هوية مرافئ')};
$('reset').onclick=()=>{
 dropBrand();fresh();sync();paint();draw();notify('تمت إعادة ضبط القاعة')
};
shots.onclick=()=>{if(!ready)return;shots.disabled=true;shots.querySelector('span').textContent='جارٍ الحفظ…';draw(false,true)};
$('fold').onclick=()=>{
 let closed=document.body.classList.toggle('folded');
 $('details').hidden=closed;$('fold').setAttribute('aria-expanded',!closed);
 $('fold').querySelector('span').textContent=closed?'إظهار التفاصيل':'إخفاء التفاصيل';
 window.scrollTo(0,0);draw()
};
function refreshFull(){
 const full=document.fullscreenElement||viewer.classList.contains('full');
 $('expand').innerHTML=icon(full?'shrink':'expand');
 $('expand').title=full?'إنهاء ملء الشاشة':'ملء الشاشة';
 $('expand').setAttribute('aria-label',$('expand').title);
 document.body.style.overflow=full?'hidden':'';
}
$('expand').onclick=async()=>{
 if(document.fullscreenElement){await document.exitFullscreen();return}
 if(viewer.classList.contains('full'))viewer.classList.remove('full');
 else {try{await viewer.requestFullscreen()}catch{viewer.classList.add('full')}}
 refreshFull()
};
document.addEventListener('fullscreenchange',refreshFull);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&viewer.classList.contains('full')){viewer.classList.remove('full');refreshFull()}});
const pos=e=>[e.clientX,e.clientY],pinch=()=>{let [a,b]=[...pointers.values()];return Math.hypot(a[0]-b[0],a[1]-b[1])};
canvas.onpointerdown=e=>{
 if(e.button!==0)return;
 canvas.setPointerCapture(e.pointerId);pointers.set(e.pointerId,pos(e));
 if(pointers.size===2)oldPinch=pinch();canvas.classList.add('dragging')
};
canvas.onpointermove=e=>{
 const old=pointers.get(e.pointerId);if(!old)return;
 const p=pos(e);pointers.set(e.pointerId,p);
 if(pointers.size===2){const dist=pinch();zoomBy(dist/Math.max(1,oldPinch),true);oldPinch=dist;return}
 const m=state.view==='top'?1:0,r=(m?3:1.55)/(canvas.clientWidth*zoom);
 pose[3]+=(old[0]-p[0])*r;
 pose[4]=clamp(pose[4]+(old[1]-p[1])*r,m?.36:-1.36,m?1.52:1.53);
 settleSoon()
};
canvas.onlostpointercapture=canvas.onpointercancel=canvas.onpointerup=e=>{
 if(!pointers.delete(e.pointerId))return;
 if(!pointers.size){canvas.classList.remove('dragging');clearTimeout(settle);draw()}
};
canvas.ondblclick=()=>{newCamera();draw()};
canvas.addEventListener('wheel',e=>{
 if(!(e.ctrlKey||e.metaKey||document.fullscreenElement||viewer.classList.contains('full')||document.body.classList.contains('folded')||canvas===document.activeElement))return;
 e.preventDefault();zoomBy(Math.exp(-e.deltaY*.0018),true)
},{passive:false});
canvas.onkeydown=e=>{
 if(e.key==='ArrowLeft')pose[3]-=.12;
 else if(e.key==='ArrowRight')pose[3]+=.12;
 else if(e.key==='ArrowUp'||e.key==='ArrowDown')pose[4]=clamp(pose[4]+(e.key==='ArrowUp'?-.08:.08),state.view==='top'?.36:-1.36,1.52);
 else if(['+','=','-'].includes(e.key))return zoomBy(e.key==='-'?.85:1.17);
 else if(e.key==='Home')newCamera();else return;
 e.preventDefault();settleSoon()
};
async function upload(file){
 if(!file||!ready)return;
 if(!/\.(png|jpe?g|svg|webp|pdf)$/i.test(file.name)){notify('ارفع صورة للشعار أو ملف PDF');return}
 if(file.size>20*1024*1024){notify('حجم الشعار أكبر من 20 ميغابايت');return}
 const token=++uploadToken;let url='';
 try{
  let source=file;
  if(/\.pdf$/i.test(file.name)){
    const {choosePage}=await import('./pdf.js');
    source=await choosePage(file);if(!source)return
  }
  url=URL.createObjectURL(source);
  const img=await image(url);
  if(token!==uploadToken){URL.revokeObjectURL(url);return}
  const newMaps=artwork(true,img,state.slide);
  if(custom)URL.revokeObjectURL(custom.src);
  custom=img;activeFile=file.name.replace(/\.[^.]+$/,'');state.brand=true;sync();
  worker.postMessage({type:'paint',maps:newMaps},newMaps.map(x=>x.buffer));draw();
  notify('تم تطبيق الشعار على الشاشة والرول أب والأوراق')
 }catch{
  URL.revokeObjectURL(url);notify('تعذّرت قراءة الشعار. جرّب ملفًا آخر.')
 }
}
$('brandBtn').onclick=()=>$('upload').click();
$('upload').onchange=()=>{upload($('upload').files[0]);$('upload').value=''};
for(let name of ['dragover','dragleave','drop'])$('brandBox').addEventListener(name,e=>{
 e.preventDefault();$('brandBox').classList.toggle('hover',name==='dragover');if(name==='drop')upload(e.dataTransfer.files[0])
});
new ResizeObserver(()=>{if(ready)settleSoon()}).observe(viewer);
fresh();sync();
prepare().then(()=>{ready=true;paint();draw()}).catch(fail);
