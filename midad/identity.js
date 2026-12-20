export async function image(src){
 const el=new Image();el.src=src;await el.decode();return el;
}
const blue='#1C75BC',ink='#0E2A47',mist='#E8F1FA',sand='#E3C58F',white='#FBFCFE';
let logo={},font='Greta Arabic';
export async function prepare(){
 const keys=['blue-mark','white-mark','blue-full','white-full'];
 await Promise.all([...keys.map(async k=>{logo[k]=await image('assets/marafi-'+k+'.svg')}),...['700 80px "Greta Arabic"','500 42px "Greta Arabic"','400 35px "Greta Arabic"','300 35px "Greta Arabic"'].map(pk=>document.fonts.load(pk,'أهلًا وسهلًا بكم'))])
}
function surface(w,h,bg){
 const c=document.createElement('canvas');c.width=w;c.height=h;
 const p=c.getContext('2d',{alpha:false,willReadFrequently:true});p.fillStyle=bg;p.fillRect(0,0,w,h);
 p.direction='rtl';p.textBaseline='middle';p.textAlign='center';p.imageSmoothingQuality='high';
 p.label=(s,x,y,size,color,weight=700,align='center',width=w*.94)=>{
  p.fillStyle=color;p.font=weight+' '+size+'px "'+font+'",sans-serif';p.textAlign=align;p.fillText(s,x,y,width)
 };
 p.logo=(img,x,y,mw,mh)=>{
   let sc=Math.min(mw/img.naturalWidth,mh/img.naturalHeight),iw=img.naturalWidth*sc,ih=img.naturalHeight*sc;
   p.drawImage(img,x-iw/2,y-ih/2,iw,ih)
 };
 p.rect=(x,y,w,h,c)=>{p.fillStyle=c;p.fillRect(x,y,w,h)};
 p.waves=(x,y,d,n,c)=>{p.save();p.strokeStyle=c;p.lineWidth=2;p.globalAlpha=.18;for(let i=1;i<=n;i++){p.beginPath();p.arc(x,y,d*i,0,Math.PI*2);p.stroke()}p.restore()};
 p.bytes=()=>p.getImageData(0,0,w,h).data;
 return p;
}
function palette(img){
 const t=document.createElement('canvas');t.width=t.height=196;
 const p=t.getContext('2d',{willReadFrequently:true});p.drawImage(img,0,0,196,196);
 const a=p.getImageData(0,0,196,196).data;let bins={},win=0,best=null,high=0,low=0;
 for(let i=0;i<a.length;i+=4){
  if(a[i+3]<80)continue;
  const [r,g,b]=a.slice(i,i+3),light=(r*3+g*6+b)*.1,chrom=Math.max(r,g,b)-Math.min(r,g,b);
  if(light>204)high++;else low++;
  if(light>210||light<18)continue;
  const k=(r>>5)*64+(g>>5)*8+(b>>5),bin=bins[k]??=[0,0,0,0];
  bin[0]+=r;bin[1]+=g;bin[2]+=b;bin[3]++;const rank=bin[3]*(.06+Math.pow(chrom/160,2.4));
  if(rank>win){best=bin;win=rank}
 }
 let rgb=best?best.slice(0,3).map(c=>c/best[3]):[34,53,73];
 let scale=Math.min(1,120/(rgb[0]*.3+rgb[1]*.6+rgb[2]*.1));
 return {main:'rgb('+rgb.map(c=>Math.round(c*scale)).join(',')+')',dark:high>low*8&&high+low<34700}
}
export function artwork(brand,img,slide){
 const user=brand&&img,m=brand&&!img;
 const {main,dark}=user?palette(img):{main:m?blue:'#34455a',dark:false};
 const textCol=m?ink:'#1c2a3a',detail=m?sand:'#c2cbd8';
 font='Greta Arabic';
 function badge(p,x,y,w,h,neg=false,full=false){
  if(!brand)return;
  if(m){p.logo(logo[(neg?'white':'blue')+(full?'-full':'-mark')],x,y,w,h);return}
  const ratio=user.naturalWidth/user.naturalHeight;
  if(ratio>1.86){
   if(full){w*=1.33;y+=24}
   else if(p.canvas.width===1280){w*=1.235}
   else {x-=37;w*=1.52}
  }
  if(neg!==dark){
   let safe=Math.min(w,h)/16,iw=Math.min(w-2*safe,(h-2*safe)*ratio),ih=iw/ratio;
   w=iw+2*safe;h=ih+2*safe;
   p.fillStyle=neg?'white':main;p.beginPath();p.roundRect(x-w/2,y-h/2,w,h,Math.min(w,h)*.084);p.fill();w=iw;h=ih;
  }
  p.logo(user,x,y,w,h)
 }
 const tv=surface(1280,720,main);
 if(brand)tv.waves(-80,756,61,7,white);
 const title=['ورشة عمل','محاور الورشة','تطبيق عملي'][slide],sub=['من الفكرة إلى التطبيق','الفكرة، النقاش، التطبيق','من الفكرة إلى التطبيق'][slide];
 if(slide===1){
  tv.rect(0,0,1280,720,white);tv.rect(0,0,25,720,main);if(brand)tv.waves(-50,640,65,6,main);
  badge(tv,176,144,182,181);
  tv.label(title,1187,163,104,main,700,'right');tv.rect(1024,254,161,9,detail);
  for(let [i,t] of ['الفكرة','النقاش','تطبيق عملي'].entries()){let x=1010-i*359;tv.rect(x-150,362,298,149,'#eff4f9');tv.label(t,x,435,58,textCol,500)}
 }else{
  if(brand)badge(tv,302,329,385,372,true);
  let x=brand?1184:640,al=brand?'right':'center';
  tv.label(title,x,302,brand?140:115,white,700,al,667);
  tv.rect(brand?1054:576,406,130,10,detail);
  tv.label(sub,x,509,57,white,500,al,650);
 }
 tv.rect(0,702,1280,18,'#0002');tv.rect(0,702,(slide+1)*1280/3,18,detail);
 const ban=surface(600,1420,main);
 if(brand){ban.waves(557,1427,66,7,white);ban.waves(0,-80,57,4,white);badge(ban,300,335,372,417,true,true)}
 let start=brand?679:536;
 ban.rect(232,start-91,136,8,detail);
 ban.label('أهلًا وسهلًا',300,start+43,102,white,700,'center',505);
 ban.label('بكم',300,start+186,113,white);
 ban.rect(0,1384,600,36,detail);
 const paper=surface(640,904,'#ffffff');
 if(brand){badge(paper,526,117,147,145);paper.waves(8,867,33,5,main)}
 paper.label('ملاحظات الورشة',51,120,brand?44:40,main,700,'left',311);
 paper.rect(48,209,544,3,main);
 for(let j=0;j<11;j++)paper.rect(48,279+j*48,544,2,'#c4d4e1');
 paper.rect(0,872,640,32,main);paper.rect(552,872,88,32,detail);
 return [tv.bytes(),ban.bytes(),paper.bytes()]
}
