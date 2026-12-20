const paths={
 pin:'M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0ZM15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',
 camera:'M3.8 6.5h3.4L9 3.7h6l1.8 2.8h3.4A1.8 1.8 0 0 1 22 8.3v10a1.8 1.8 0 0 1-1.8 1.8H3.8A1.8 1.8 0 0 1 2 18.3v-10a1.8 1.8 0 0 1 1.8-1.8ZM16 13a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z',
 reset:'M3 4v6h6M3.6 9.6A8.5 8.5 0 1 1 4 16',
 expand:'M3 9V4a1 1 0 0 1 1-1h5m6 0h5a1 1 0 0 1 1 1v5m0 6v5a1 1 0 0 1-1 1h-5m-6 0H4a1 1 0 0 1-1-1v-5',
 shrink:'M9 3v6H3m12-6v6h6m-6 12v-6h6M9 21v-6H3',
 back:'M5 12h14m-6-6 6 6-6 6',
 plus:'M5 12h14M12 5v14',minus:'M5 12h14',x:'M6 6l12 12M18 6 6 18',
 lamp:'M8.6 15.5C8.6 13 5 12.2 5 8.4a7 7 0 0 1 14 0c0 3.8-3.6 4.6-3.6 7.1M9 18h6m-5 3h4',
 sun:'M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0ZM12 1.5V4m0 16v2.5M1.5 12H4m16 0h2.5M4.5 4.5l1.8 1.8m11.4 11.4 1.8 1.8m0-15-1.8 1.8M6.3 17.7l-1.8 1.8',
 moon:'M21.2 14.3A9.5 9.5 0 0 1 9.7 2.8 9.5 9.5 0 1 0 21.2 14.3Z',
 curtain:'M2 3h20M4 3v18h5l-1.6-8C11 9 11 3 11 3m9 0v18h-5l1.6-8C13 9 13 3 13 3M4 13h3.5m9 0H20',
 upload:'M12 16V3M7 8l5-5 5 5M3 14v5a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5',
 cube:'m12 2 9 5v10l-9 5-9-5V7l9-5Zm0 20V12M3 7l9 5 9-5M7.5 4.5l9 5',
 scan:'M3 8V4a1 1 0 0 1 1-1h4m8 0h4a1 1 0 0 1 1 1v4m0 8v4a1 1 0 0 1-1 1h-4m-8 0H4a1 1 0 0 1-1-1v-4M4 12q8-10 16 0-8 10-16 0Zm10 0a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z',
 present:'M2 4h20m-18 0v12h16V4M12 16v5m-5 0 5-3 5 3M8 12l3-3 2 2 3-3',
 paper:'M5 3h10l4 4v14H5V3Zm9 0v5h5M8 12h8m-8 4h6',
 sofa:'M5 11V7a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v4M6 14h12v-2a2 2 0 1 1 4 0v5a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-5a2 2 0 1 1 4 0v2ZM5 19v2m14-2v2',
 fold:'M2.5 4.5h19v15h-19zM3 14h18M9.5 8.5l2.5 2 2.5-2',
 drag:'M9 13V5a1.7 1.7 0 0 1 3.4 0v7-3a1.6 1.6 0 0 1 3.2 0v3-1.5a1.5 1.5 0 0 1 3 0V13v-1a1.5 1.5 0 0 1 3 0v4c0 3-2 6-6 6h-2c-3 0-4-1-6-3l-4-5q-.5-3 2-2l3.4 3',
 measure:'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6M8 8h8v8H8Z',
 chair:'M6 12V6a3 3 0 0 1 3-3h6a3 3 0 0 1 3 3v6m-13 0h14a1 1 0 0 1 1 1v3H4v-3a1 1 0 0 1 1-1ZM6 16l-1 5m13-5 1 5',
 desk:'M2 6h20v4H2zM4 10v10m16-10v10M4 13h16',
 speaker:'M5 2h14v20H5V2Zm10.5 12.5a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0ZM13 6.5a1 1 0 1 1-2 0 1 1 0 0 1 2 0Z',
 screen:'M3 4.5h18a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1v-11a1 1 0 0 1 1-1ZM8 21h8m-4-3.5V21'
};
const plans={
groups:[2,13].flatMap(x=>[3.5,14.5].map(y=>'<rect x="'+x+'" y="'+y+'" width="8.5" height="6" rx="1.4"/><path d="M'+(x+2.6)+' '+(y-2)+'h3.3m-3.3 10h3.3"/>')).join(''),
meeting:'<rect x="7" y="4.7" width="10" height="14.6" rx="2.5"/><path d="M10 2h4m-4 20h4M4 6v2m0 3v2m0 3v2M20 6v2m0 3v2m0 3v2"/>',
theatre:'<path d="M4 2.5h16"/>'+[6,12,18].flatMap(y=>[2,10,18].map(x=>'<rect x="'+x+'" y="'+y+'" width="4" height="3.7" rx=".8"/>')).join('')
};
export function icon(k){
 return '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="'+(plans[k]?1.35:1.7)+'" stroke-linejoin="round" stroke-linecap="round">'+(plans[k]||'<path d="'+paths[k]+'"/>')+'</svg>';
}
document.querySelectorAll('[data-i]').forEach(el=>el.innerHTML=icon(el.dataset.i));
