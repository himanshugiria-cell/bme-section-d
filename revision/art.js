const glyphs={
 home:'<rect x="3" y="3" width="7" height="7" rx="1.3"/><rect x="14" y="3" width="7" height="7" rx="1.3"/><rect x="3" y="14" width="7" height="7" rx="1.3"/><rect x="14" y="14" width="7" height="7" rx="1.3"/>',
 map:'<rect x="9" y="2" width="6" height="5" rx="1"/><rect x="2" y="16" width="6" height="5" rx="1"/><rect x="16" y="16" width="6" height="5" rx="1"/><path d="M12 7v5M5 16v-4h14v4"/>',
 formula:'<path d="M19 7V4H5l8 8-8 8h14v-3"/>',
 test:'<rect x="5" y="4" width="14" height="18" rx="2"/><rect x="9" y="2" width="6" height="4" rx="1" fill="var(--card)"/><path d="m9 14 2 2 4-5"/>',
 book:'<path d="M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14"/>',
 file:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Zm0 0v6h6M8 12h8m-8 4h6"/>',
 bookmark:'<path d="M6 3h12a1 1 0 0 1 1 1v17l-7-4.6L5 21V4a1 1 0 0 1 1-1Z"/>',
 moon:'<path d="M21 13a9 9 0 1 1-10-10 7 7 0 0 0 10 10Z"/>',
 sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1"/>',
 calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 10h18M7 14h.5m4.5 0h.5m4.5 0h.5M7 17h.5m4.5 0h.5"/>',
 list:'<path d="M8 6h13M8 12h13M8 18h13M3 6h.5M3 12h.5M3 18h.5"/>',
 chevron:'<path d="m9 6 6 6-6 6"/>',back:'<path d="m15 6-6 6 6 6"/>',down:'<path d="m6 9 6 6 6-6"/>',
 shuffle:'<path d="M3 6h3c5 0 7 12 12 12h3m-3-3 3 3-3 3M3 18h3q2 0 4-3m4-6q2-3 4-3h3m-3-3 3 3-3 3"/>',
 check:'<path d="m5 12 4 4L19 6"/>',x:'<path d="m6 6 12 12M6 18 18 6"/>',
 circle:'<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',q:'<circle cx="12" cy="12" r="9"/><path d="M9 9a3 3 0 1 1 5 2.3Q12 12.4 12 14m0 3h.01"/>',
 target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
 reset:'<path d="M3 11a9 9 0 1 1 2 7M3 5v6h6"/>',
 download:'<path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/>',
 chart:'<path d="M4 20v-7m8 7V4m8 16V9" stroke-width="3"/>',
 info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-9v.25"/>'
};
function icon(k,s=20,fill=false){return '<svg aria-hidden="true" width="'+s+'" height="'+s+'" viewBox="0 0 24 24" fill="'+(fill?'currentColor':'none')+'" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round">'+glyphs[k]+'</svg>'}
function gear(x,y,r,n,deg=0){let d="";for(let i=0;i<n;i++){for(let [a,b] of [[0,.8],[.13,1],[.44,1],[.57,.8]]){const rad=(i+a)*Math.PI*2/n+deg;d+=(d?" L":"M")+(x+r*b*Math.cos(rad)).toFixed(2)+" "+(y+r*b*Math.sin(rad)).toFixed(2)}}return '<path d="'+d+'Z" fill="currentColor" fill-opacity=".12"/><circle cx="'+x+'" cy="'+y+'" r="'+r*.46+'"/><circle cx="'+x+'" cy="'+y+'" r="'+r*.22+'" fill="currentColor" fill-opacity=".28"/>'}
const pictures={
 arm:'<path fill="currentColor" fill-opacity=".14" d="M9 55h33l-3-6H13ZM17 49V39L28 34l6 15M20 34 9 20l7-7 14 17M14 10 41 6l1 9-23 5M46 9l8 11-7 5-9-12"/><path d="m48 24-4 6 2 7m6-15 6 4 1 7M22 43h6M8 55h35M24 15l8-1"/><g fill="var(--fill,#eff4ff)"><circle cx="24" cy="34" r="8"/><circle cx="14" cy="15" r="6.8"/><circle cx="41" cy="11" r="6"/></g><circle cx="24" cy="34" r="3"/><circle cx="14" cy="15" r="2"/><circle cx="41" cy="11" r="1.5"/>',
 mill:'<path fill="currentColor" fill-opacity=".13" d="M8 6h45v10H8zm8 10h29l-4 7H20zm7 7h15v6H23zM7 45h50v12H7z"/><path d="M14 11h12M27 29v11l4 3 4-3V29M27 34l8-4m-8 9 8-5m-6 8 6-4M10 41l7-2m-5-7 6 3m1-9 3 5m21 1 4-6m-2 11 9-4m-7 8 8 1M15 50l-6 6m15-6-6 6m15-6-6 6m15-6-6 6m15-6-6 6m12-6-4 5M8 49h48"/>',
 pump:'<path fill="currentColor" fill-opacity=".12" d="M42 10v12H32a15 15 0 1 1-15-2q7-8 16-10Z"/><path d="M42 6h5v20h-5zM10 54h42v4H10zm11-6-5 6m20-8 5 8M34 26h16v18H39M51 28h5v13h-5"/><circle cx="25" cy="34" r="12"/><circle cx="25" cy="34" r="3"/>'+Array.from({length:6},(_,i)=>'<path transform="rotate('+60*i+' 25 34)" d="M25 31q-1-5 4-8"/>').join(""),
 gears:gear(23,37,19,10,.25)+gear(46,17,13,8,.29)+'<path d="M41 46h12m-9-5h14M7 12h14M7 17h6"/>',
 piston:'<g transform="rotate(30 32 32)"><path fill="currentColor" fill-opacity=".13" d="M17 5h30v24h-9l-6-5-6 5h-9ZM28 28h8l2 16H26Z"/><path d="M17 10h30M17 14h30M17 18h30"/><circle cx="32" cy="23" r="4"/><circle cx="32" cy="50" r="9"/><circle cx="32" cy="50" r="5"/><path d="M32 32v8M22 51h-3m26 0h-3"/></g>'
};
function art(k){return '<svg class="drawing" aria-hidden="true" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linejoin="round" stroke-linecap="round">'+pictures[k]+'</svg>'}
const clipboard='<svg class="clipArt" viewBox="0 0 114 100" fill="none" aria-hidden="true"><g stroke="#645ade" stroke-width="2.3" stroke-linejoin="round" stroke-linecap="round"><g transform="rotate(12 58 53)"><rect x="28" y="13" width="54" height="72" rx="7" fill="#c2bdff"/><rect x="34" y="19" width="42" height="59" rx="3" fill="#fff"/><path d="M44 22V12h6a5.5 5.5 0 1 1 11 0h6v10Z" fill="#a59dfa"/><path d="m40 34 3 3 5-7m-8 19 3 3 5-7m-8 19 3 3 5-7M54 34h14M54 49h14M54 64h9"/></g><path fill="#ffe1a6" d="m65 75 27-37q4-5 8 0l2 2q2 2-1 6L74 81l-12 6Z"/><path d="m89 43 9 7M66 74l8 7M19 24l-7-5m5 13-10-1M26 17l-2-8M92 72v10m-5-5h10"/></g></svg>';

// The sheet illustrations are schematic. Text labels stay readable on narrow screens.
function diagram(u,t){
 const k=u+'.'+t;
 const label=(x,y,s)=>'<text x="'+x+'" y="'+y+'" fill="var(--ink)" stroke="none" font-size="13" text-anchor="middle">'+s+'</text>';
 const line=(d,arrow=true)=>'<path d="'+d+'" '+(arrow?'marker-end="url(#head)"':'')+'/>';
 const box=(x,y,w,s)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="32" rx="6" fill="var(--card)"/>'+label(x+w/2,y+21,s);
 let scene='',cap='';
 if(k==='0.2'){
 scene=label(35,18,'Target')+line('M8 46H53')+'<circle cx="66" cy="46" r="12"/>'+label(65,51,'Σ')+label(46,39,'+')+label(54,70,'−')+line('M78 46H97')+box(100,30,84,'Controller')+line('M184 46h17')+box(204,30,70,'Actuator')+line('M274 46H330')+label(304,29,'Output')+line('M298 46V110H217')+box(129,94,85,'Sensor')+line('M129 110H66V60');
 cap='मापा गया output लक्ष्य से घटता है। अंतर बदलने पर controller का command भी बदलता है।';
 }else if(k==='1.0'){
 scene='<rect x="12" y="33" width="316" height="111" rx="3" fill="var(--fill)"/><path fill="var(--card)" d="M36 33h32l-9 14v64h35v3h36V75h120V55l-6-22h35l-8 22v75H130v-7H94v4H38V47Z"/><rect x="164" y="87" width="45" height="25" rx="9" fill="var(--fill)"/>'+label(52,21,'Pour')+label(163,23,'Mould cavity')+line('M161 29V70')+label(262,21,'Riser')+label(91,71,'Sprue')+line('M73 79H54')+label(186,104,'Core')+label(75,165,'Runner')+line('M75 151V121')+label(127,165,'Gate')+line('M121 151L110 119');
 cap='यह सरल sand mould है। Sprue में धातु नीचे आती है। Runner और gate से cavity भरती है। Core से खाली भाग बनता है।';
 }else if(k==='2.4'){
 scene=box(11,27,120,'Compressor')+box(209,27,120,'Condenser')+box(209,107,120,'Expansion valve')+box(11,107,120,'Evaporator')+line('M131 43H205')+line('M269 59V103')+line('M209 123H135')+line('M71 107V63')+label(170,18,'High pressure')+label(170,160,'Low pressure')+label(176,77,'Heat बाहर')+line('M226 59L201 69')+label(170,96,'Heat अंदर')+line('M134 88L110 105');
 cap='Refrigerant का रास्ता घड़ी की दिशा में पढ़ें। Compressor काम लेता है और expansion valve दबाव घटाता है।';
 }else if(k==='3.0'){
 scene=['Open','Cross'].map((z,i)=>{const a=i*170;return '<g transform="translate('+a+' 0)"><circle cx="39" cy="62" r="23"/><circle cx="121" cy="62" r="23"/><circle cx="39" cy="62" r="3"/><circle cx="121" cy="62" r="3"/>'+line(i?'M52 43L108 81M52 81L108 43':'M39 39H121M39 85H121',false)+line('M12 46A31 31 0 0 1 63 42')+line(i?'M147 46A31 31 0 0 0 97 42':'M95 46A31 31 0 0 1 145 42')+label(80,111,z)+'</g>'}).join('');
 cap='बाईं pulley को clockwise घुमाएँ। Open में दाईं pulley clockwise और cross में anticlockwise घूमेगी।';
 }else if(k==='4.4'){
 scene=['Intake','Compress','Power','Exhaust'].map((z,i)=>{let down=i%2===0,y=down?83:62;return '<g transform="translate('+(i*84)+' 0)">'+line('M13 118V31H71V118',false)+'<rect x="14" y="'+y+'" width="56" height="14" rx="2" fill="var(--fill)"/>'+line('M42 '+(y+14)+'V120',false)+line(down?'M42 47V76':'M42 58V37')+label(42,144,z)+(i===0?line('M24 8V45'):i===3?line('M60 48V10'):line('M19 31H32M51 31H64',false))+'</g>'}).join('');
 cap='तीर piston की चाल दिखाते हैं। Intake और power में नीचे, compression और exhaust में ऊपर। CI में compression के अंत में fuel inject होता है।';
 }
 if(!scene)return '';
 const h=({'0.2':141,'1.0':176,'2.4':173,'3.0':126,'4.4':158})[k];
 return '<figure><svg role="img" aria-label="'+cap+'" viewBox="0 0 340 '+h+'" fill="none" stroke="var(--accent)" stroke-width="1.7" stroke-linejoin="round"><defs><marker id="head" orient="auto" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5"><path fill="var(--accent)" stroke="none" d="M0 0L10 5 0 10Z"/></marker></defs>'+scene+'</svg><figcaption>'+cap+'</figcaption></figure>';
}
