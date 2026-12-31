/* ===== ตั้งค่าที่แก้เองได้ที่นี่ที่เดียว ===== */
var CFG={
 /* ระบบ Offset (เครื่องใหม่ปีหน้า): false = ซ่อนไว้ก่อน  เปลี่ยนเป็น true เมื่อพร้อมโชว์บนเว็บ
    ดูตัวอย่างก่อนเปิดจริง: ใส่ ?offset=1 ต่อท้ายลิงก์ เช่น vpackaging.github.io/?offset=1 */
 offset:false,
 line:'https://line.me/R/ti/p/@vpackprinting', lineId:'@vpackprinting',
 tel1:'02-641-6835', tel2:'02-641-6836', telLink:'026416835', tel2Link:'026416836',
 saleMail:'sale@vpackaging.net', mail:'info@vpackaging.net',
 hours:'จันทร์-เสาร์ 08:00-17:00 น.',
 enName:'V-Pack Printing &amp; Packaging Co., Ltd.', enTax:'Tax ID: 0105546027079 Branch 00001',taxTh:'เลขประจำตัวผู้เสียภาษี 0105546027079 สาขาที่ 00001',
 enAddr:'38 Soi Khwanpattana 2, Asoke-DinDaeng Rd.,<br>Din-Daeng, Bangkok, Thailand. 10400',
 addr:'38 ซอยขวัญพัฒนา 2 ถนนอโศก-ดินแดง แขวงดินแดง เขตดินแดง กรุงเทพมหานคร 10400',
 /* ลิงก์ Web App ของ Google Apps Script สำหรับฟอร์ม "ให้ทีมขายติดต่อกลับ"
    วิธีได้ลิงก์ ดูไฟล์ Code.gs  ถ้าเว้นว่างไว้ ฟอร์มจะเปิดอีเมลแทนเหมือนเดิม */
 b2bUrl:'',
 /* รหัส Google Analytics เช่น 'G-ABC123XYZ'  ถ้าเว้นว่างไว้ = ยังไม่ติดตั้ง */
 gaId:'',
 shapes:['สี่เหลี่ยม','วงกลม','วงรี','ไดคัทตามทรง','อื่นๆ'],
 materials:[
 ['สติกเกอร์กระดาษ',['กึ่งมันกึ่งด้าน (Semi-Gloss Paper)','ขาวเงา / อาร์ตมัน (Gloss Art Paper)','ขาวด้าน (Matte Paper)','กระดาษคราฟท์ (Kraft Paper)']],
 ['สติกเกอร์ PP',['PP ขาวเงา (PP White Gloss)','PP ขาวด้าน (PP White Matte)','PP ใส (Clear / Transparent PP)','PP มุก (Pearlescent PP)','PP SILVER']],
 ['สติกเกอร์ PE / PET / PVC และอื่นๆ',['PE ยืดหยุ่น (Polyethylene)','PE ขาวด้าน (PE White Matte)','PET ทนความร้อน (Polyester)','PET SILVER MAT (เงินด้าน)','PVC ใส (PVC Clear)','PVC ขาวเงา (Glossy White PVC)','Co-Ex ขาวด้าน']],
 ['สติกเกอร์ความร้อน (Thermal)',['Direct Thermal (DT)','Direct Thermal Synthetic (DTS) ฉีกไม่ขาด','Thermal Transfer (TT)']],
 ['สติกเกอร์วัสดุพิเศษ',['เปลือกไข่ (Destructible Vinyl)','วอยด์เงิน ทิ้งคราบเมื่อลอก (Silver VOID)','สุญญากาศ (Static Cling / Window Decal)']],
 ['การ์ดและกระดาษกล่อง',['การ์ดสี','กระดาษกล่องแป้งหลังเทา']],
 ['ไม่แน่ใจ',['ไม่แน่ใจ ให้แอดมินแนะนำ']]],
 qtys:['100','500','1000','5000','10000']
};
var S=[['label-roll.html','พิมพ์ฉลากม้วน (งานเหมา)'],['digital.html','พิมพ์ดิจิทัล'],['stamping.html','งานปั๊ม (รับงานนอก)'],['blank-labels.html','ฉลากเปล่า (ปั๊มเปล่า)']];
var P=[['index.html','หน้าแรก'],['about.html','เกี่ยวกับเรา'],['services.html','บริการ'],['machinery.html','เครื่องจักร'],['portfolio.html','ผลงาน'],['guide.html','คู่มือวัสดุ'],['quote.html','ขอราคา'],['contact.html','ติดต่อเรา']];

/* ===== Google Analytics + นับคลิกปุ่มโทร/Line (ทำงานเมื่อใส่ gaId ด้านบน) ===== */
if(CFG.gaId){var gs=document.createElement('script');gs.async=true;gs.src='https://www.googletagmanager.com/gtag/js?id='+CFG.gaId;document.head.appendChild(gs);
 window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};gtag('js',new Date());gtag('config',CFG.gaId)}
function track(n,p){if(window.gtag)gtag('event',n,p||{})}

/* หน้าปัจจุบัน (รองรับ URL แบบไม่มี .html ด้วย) */
var cur=location.pathname.split('/').pop()||'index.html';if(cur.indexOf('.')<0)cur+='.html';

/* ===== หัวเว็บ ===== */
var ci=0;function L(h,t,on){return '<a class="c'+(ci++%4)+(on?' on':'')+'" href="'+h+'"'+(on?' aria-current="page"':'')+'>'+t+'</a>'}
document.getElementById('hd').innerHTML='<header><div class="w hb"><a href="index.html"><img src="img/logo.png" alt="V-pack วี แพค" width="90" height="46"></a><button id="mb" type="button" aria-label="เปิดเมนู" aria-expanded="false" aria-controls="nv">☰</button><nav id="nv" aria-label="เมนูหลัก">'+P.map(function(p){return p[0]=='services.html'?'<div class="dd">'+L(p[0],p[1],p[0]==cur||S.some(function(s){return s[0]==cur}))+'<div class="sub">'+S.map(function(s){return L(s[0],s[1],s[0]==cur)}).join('')+'</div></div>':L(p[0],p[1],p[0]==cur)}).join('')+'</nav><a class="btn r" href="'+CFG.line+'" target="_blank" rel="noopener">ขอราคาผ่าน Line</a></div></header>';

/* ===== ท้ายเว็บ ===== */
var hasBand=!!document.querySelector('section.band');
document.getElementById('ft').innerHTML='<section class="cta2">'+(hasBand?'':'<div class="cta2-in"><h2><span class="nb">ส่งสเปกมา</span> <span class="nb">แอดมินแจ้งราคาให้</span></h2><p>บอกวัสดุ ขนาด และจำนวน พร้อมไฟล์งาน ทาง Line หรือโทรคุยได้เลย</p><div class="acts"><a class="btn r" href="'+CFG.line+'" target="_blank" rel="noopener">ทัก Line '+CFG.lineId+'</a><a class="btn" href="tel:'+CFG.telLink+'">โทร '+CFG.tel1+'</a></div></div>')+'<footer><div class="w grid"><div><h3>บริษัท วี แพค การพิมพ์และบรรจุภัณฑ์ จำกัด</h3><p>'+CFG.addr+'<br>'+CFG.taxTh+'</p><p style="margin-top:12px"><b>'+CFG.enName+'</b><br>'+CFG.enTax+'<br>'+CFG.enAddr+'</p></div><div><h3>ติดต่อ</h3><p>โทร <a href="tel:'+CFG.telLink+'">'+CFG.tel1+'</a>, <a href="tel:'+CFG.tel2Link+'">'+CFG.tel2+'</a><br>อีเมล <a href="mailto:'+CFG.mail+'">'+CFG.mail+'</a><br>Line OA <a href="'+CFG.line+'" target="_blank" rel="noopener">'+CFG.lineId+'</a></p><p>เวลาทำการ '+CFG.hours+'</p></div><div><h3>เมนู</h3>'+P.concat(S).map(function(p){return '<a href="'+p[0]+'">'+p[1]+'</a><br>'}).join('')+'<a href="materials.html">วัสดุที่รองรับ</a><br><a href="egat-label.html">ฉลากประหยัดไฟเบอร์ 5</a><br><a href="csr.html">กิจกรรมเพื่อสังคม</a><br></div></div></footer></section><a class="btn r fl" href="'+CFG.line+'" target="_blank" rel="noopener" aria-label="ทัก Line '+CFG.lineId+'">ทัก Line</a>';

/* ===== เมนูมือถือ: เปิด/ปิด และปิดเมื่อแตะนอกเมนู ===== */
(function(){var mb=document.getElementById('mb'),nv=document.getElementById('nv');
 function set(o){nv.classList.toggle('o',o);mb.setAttribute('aria-expanded',o);mb.setAttribute('aria-label',o?'ปิดเมนู':'เปิดเมนู');mb.textContent=o?'✕':'☰'}
 mb.onclick=function(e){e.stopPropagation();set(!nv.classList.contains('o'))};
 document.addEventListener('click',function(e){if(nv.classList.contains('o')&&!nv.contains(e.target))set(false)});
 document.addEventListener('keydown',function(e){if(e.key=='Escape'&&nv.classList.contains('o')){set(false);mb.focus()}})})();

/* ===== นับคลิกปุ่มโทร / Line ===== */
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a');if(!a)return;var h=a.getAttribute('href')||'';
 if(h.indexOf('tel:')==0)track('click_tel',{page:cur});else if(h.indexOf('line.me')>-1)track('click_line',{page:cur})});

/* ===== สไลด์หน้าแรก: หยุดเมื่อเอาเมาส์ชี้หรือกด Tab เข้าไป ===== */
var s=document.querySelectorAll('.sl');if(s.length){var i=0,t=null,d=document.getElementById('dots'),hero=document.querySelector('.hero'),rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
 s.forEach(function(_,n){var b=document.createElement('button');b.type='button';b.setAttribute('aria-label','สไลด์ '+(n+1));b.onclick=function(){go(n);start()};d.appendChild(b)});
 function go(n){i=n;document.dispatchEvent(new CustomEvent('slide',{detail:n}));s.forEach(function(e,k){var on=k==n;e.classList.toggle('on',on);d.children[k].classList.toggle('on',on);if(on)d.children[k].setAttribute('aria-current','true');else d.children[k].removeAttribute('aria-current')})}
 function stop(){clearTimeout(t);t=null}
 function start(){stop();if(!rm)t=setTimeout(function(){go((i+1)%s.length);start()},s[i].classList.contains('s1')?9000:6000)}
 go(0);start();
 if('IntersectionObserver' in window)new IntersectionObserver(function(en){var v=en[0].intersectionRatio>.55;document.body.classList.toggle('hero-vis',v);if(en[0].isIntersecting)start();else stop()},{threshold:[0,.55]}).observe(hero);
 hero.addEventListener('mouseenter',stop);hero.addEventListener('mouseleave',start);
 hero.addEventListener('focusin',stop);hero.addEventListener('focusout',start)}

/* ===== กรองผลงาน: แท็บที่ยังไม่มีรูปผลงานจะซ่อนเอง (ใส่รูปเมื่อไร แท็บจะโผล่เอง) ===== */
(function(){var tb=document.querySelectorAll('.tabs button');if(!tb.length)return;
 tb.forEach(function(b){var f=b.dataset.f;if(f!='all'&&!document.querySelector('[data-cat="'+f+'"] img')){b.hidden=true;document.querySelectorAll('[data-cat="'+f+'"]').forEach(function(c){c.remove()})}});
 tb.forEach(function(b){b.setAttribute('aria-pressed',b.classList.contains('on'));b.onclick=function(){
  tb.forEach(function(x){x.classList.remove('on');x.setAttribute('aria-pressed','false')});b.classList.add('on');b.setAttribute('aria-pressed','true');
  document.querySelectorAll('[data-cat]').forEach(function(c){c.style.display=(b.dataset.f=='all'||c.dataset.cat==b.dataset.f)?'':'none'})}})})();

/* ===== ฟอร์มจำลองสเปก -> คัดลอก -> เปิด Line ===== */
var f=document.getElementById('spec');if(f){
 var $=function(k){return document.getElementById(k)};
 function fillg(id,g){var h='<option value="">เลือกวัสดุ</option>';g.forEach(function(x){h+='<optgroup label="'+x[0]+'">'+x[1].map(function(m){return '<option>'+m+'</option>'}).join('')+'</optgroup>'});$(id).innerHTML=h}
 function fill(id,a){$(id).innerHTML=a.map(function(x){return '<option>'+x+'</option>'}).join('')}
 fill('shape',CFG.shapes);fillg('mat',CFG.materials);fill('ql',CFG.qtys);
 function txt(){var g=function(k){return $(k).value};
  var n=function(v){return Number(v).toLocaleString('en-US')},fm=(f.querySelector('input[name=fmt]:checked')||{}).value||'-',x='';
  if(fm=='แบบม้วน'){if(g('perroll'))x+=' | ดวงต่อม้วน: '+n(g('perroll'));if(g('core'))x+=' | แกน: '+g('core');if(g('apply'))x+=' | วิธีติด: '+g('apply')}
  if(fm=='แบบแผ่น'&&g('persheet'))x+=' | ดวงต่อแผ่น: '+n(g('persheet'));
  return 'สอบถามราคาสติกเกอร์ | รูปทรง: '+g('shape')+' | วัสดุ: '+g('mat')+' | ขนาด: '+(g('w')||'-')+' x '+(g('h')||'-')+' มม. | จำนวน: '+(g('qty')?n(g('qty')):'-')+' ชิ้น | รูปแบบ: '+fm+x+' | หมายเหตุ: '+(g('note')||'-')}
 function show(){var fm=(f.querySelector('input[name=fmt]:checked')||{}).value;$('rollf').hidden=fm!='แบบม้วน';$('sheetf').hidden=fm!='แบบแผ่น';$('sum').textContent=txt()}
 f.oninput=show;f.onchange=show;show();
 function copy(t){if(navigator.clipboard&&window.isSecureContext)return navigator.clipboard.writeText(t).catch(function(){return legacy(t)});return legacy(t)}
 function legacy(t){return new Promise(function(ok,no){var a=document.createElement('textarea');a.value=t;a.setAttribute('readonly','');a.style.position='fixed';a.style.opacity='0';document.body.appendChild(a);a.select();try{document.execCommand('copy')?ok():no()}catch(e){no()}a.remove()})}
 function done(okk){$('cm').textContent=okk?'คัดลอกสเปกแล้ว กดวางในแชท Line ได้เลย':'คัดลอกอัตโนมัติไม่ได้ กรุณาคัดลอกข้อความสรุปด้านบนเอง'}
 $('send').onclick=function(){
  if(!$('w').value||!$('h').value||!$('qty').value||!$('mat').value){$('cm').textContent='กรุณาเลือกวัสดุ กรอกขนาด (กว้าง ยาว) และจำนวน';return}
  var p=copy(txt());                 /* คัดลอกก่อน ขณะหน้าเว็บยังโฟกัสอยู่ */
  var w=window.open(CFG.line,'_blank');  /* แล้วค่อยเปิด Line */
  p.then(function(){done(1)},function(){done(0)});
  track('quote_send_line');
  if(!w)location.href=CFG.line};
 $('again').onclick=function(){copy(txt()).then(function(){done(1)},function(){done(0)})};

 /* ===== ฟอร์มลูกค้าองค์กร: ส่งเข้า Google Sheets (ถ้าตั้ง b2bUrl) ไม่งั้นเปิดอีเมล ===== */
 var bf=$('b2b'),bm=$('bm');
 bf.onsubmit=function(e){e.preventDefault();var g=function(k){return $(k).value.trim()};
  if(bf.website&&bf.website.value)return;   /* กันบอทสแปม */
  var ph=g('bp').replace(/[\s-]/g,'');if(!/^0\d{8,9}$/.test(ph)){bm.textContent='กรุณากรอกเบอร์โทรให้ถูกต้อง เช่น 0812345678';$('bp').focus();return}
  var data={name:g('bn'),phone:ph,company:g('bc'),detail:g('bd'),page:location.href};
  var fallback='หากส่งไม่ได้ กรุณาโทร <a href="tel:'+CFG.telLink+'">'+CFG.tel1+'</a> หรือทัก Line <a href="'+CFG.line+'" target="_blank" rel="noopener">'+CFG.lineId+'</a>';
  if(CFG.b2bUrl){var btn=bf.querySelector('button[type=submit]');btn.disabled=true;bm.textContent='กำลังส่งข้อมูล...';
   fetch(CFG.b2bUrl,{method:'POST',mode:'no-cors',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(data)})
    .then(function(){bm.textContent='ส่งข้อมูลเรียบร้อย ทีมขายจะติดต่อกลับโดยเร็วที่สุด ขอบคุณที่สนใจ';bf.reset();track('b2b_submit')},
          function(){bm.innerHTML='ส่งไม่สำเร็จ '+fallback})
    .then(function(){btn.disabled=false});
  }else{
   var body='ชื่อ: '+data.name+'\nเบอร์โทร: '+ph+'\nบริษัท: '+data.company+'\nรายละเอียดงาน: '+data.detail;
   location.href='mailto:'+CFG.saleMail+'?subject='+encodeURIComponent('ขอให้ทีมขายติดต่อกลับ (B2B)')+'&body='+encodeURIComponent(body);
   bm.innerHTML='เปิดอีเมลของคุณแล้ว กดส่งเพื่อให้ทีมขายติดต่อกลับ<br>'+fallback;track('b2b_mailto')}}}

/* ===== กันตัดคำกลางคำ: คำที่เบราว์เซอร์ตัดผิดบ่อยจะไม่ถูกตัดกลางคำ ===== */
(function(){var W=/(สติกเกอร์|ไดคัท|ออนไลน์|ฟอยล์|ดิจิทัล)/,t=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),a=[],n;
 while(n=t.nextNode()){var pe=n.parentNode;if(!/^(SCRIPT|STYLE|TEXTAREA|OPTION|text|tspan)$/.test(pe.tagName)&&!(pe.closest&&pe.closest('svg,.reveal,.panel'))&&W.test(n.nodeValue))a.push(n)}
 a.forEach(function(n){var f=document.createDocumentFragment();n.nodeValue.split(new RegExp(W.source,'g')).forEach(function(p,i){
  if(i%2){var s=document.createElement('span');s.className='nb';s.textContent=p;f.appendChild(s)}else f.appendChild(document.createTextNode(p))});
  n.parentNode.replaceChild(f,n)})})();

/* ===== คลิกภาพเพื่อดูภาพใหญ่ ===== */
(function(){var lb;function close(){if(lb){lb.remove();lb=null}}
 document.addEventListener('click',function(e){var t=e.target;
  if(lb){close();return}
  if(t.tagName=='IMG'&&t.classList.contains('pimg')){
   lb=document.createElement('div');lb.id='lb';lb.setAttribute('role','dialog');lb.setAttribute('aria-modal','true');lb.setAttribute('aria-label','ดูภาพขยาย');
   var i=document.createElement('img');i.src=t.currentSrc||t.src;i.alt=t.alt;lb.appendChild(i);
   var b=document.createElement('button');b.type='button';b.textContent='✕';b.setAttribute('aria-label','ปิด');lb.appendChild(b);
   document.body.appendChild(lb);b.focus()}});
 document.addEventListener('keydown',function(e){if(e.key=='Escape')close()})})();

/* ===== โหลดภาพสไลด์ที่ซ่อนอยู่ล่วงหน้า ไม่ให้กระพริบตอนสไลด์เปลี่ยน ===== */
window.addEventListener('load',function(){document.querySelectorAll('.sl img').forEach(function(im){var p=new Image();p.src=im.getAttribute('src')})});

/* ===== กดปุ่มแล้ว "ปั๊มไดคัท" ===== */
document.addEventListener('pointerdown',function(e){var b=e.target.closest&&e.target.closest('.btn');if(!b||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
 b.classList.remove('punch');void b.offsetWidth;b.classList.add('punch');var d=document.createElement('i');d.className='diecut';b.appendChild(d);setTimeout(function(){d.remove();b.classList.remove('punch')},450)});

/* มือถือ/แท็บเล็ต: แตะการ์ดแล้วยุบ เอียงไปทางจุดที่แตะ แล้วเด้งกลับ (แทนเอฟเฟกต์เม้าส์) */
(function(){
 if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
 var SEL='.card,.qb,.stk,.pimg,.fimg,.fc,[data-cat],.mocks figure',sx=0,sy=0;
 document.addEventListener('pointerdown',function(e){sx=e.clientX;sy=e.clientY},{passive:true});
 document.addEventListener('pointerup',function(e){
  if(e.pointerType=='mouse'||Math.abs(e.clientX-sx)>10||Math.abs(e.clientY-sy)>10)return;
  var c=e.target.closest&&e.target.closest(SEL);if(!c)return;
  var r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
  c.style.setProperty('--rx',(-y*10)+'deg');c.style.setProperty('--ry',(x*12)+'deg');
  c.classList.remove('tapb');void c.offsetWidth;c.classList.add('tapb');
  setTimeout(function(){c.classList.remove('tapb')},600)},{passive:true});
})();

/* เปิด-ปิดเนื้อหาระบบ Offset (ทุกอย่างที่มี data-offset) */
(function(){var q=/[?&]offset=1/.test(location.search);
 try{if(q)sessionStorage.setItem('offset','1')}catch(e){}
 var on=CFG.offset||q;try{on=on||sessionStorage.getItem('offset')=='1'}catch(e){}
 if(on)document.documentElement.classList.add('offset-on')})();

/* ปุ่มแชร์หน้านี้ (LINE / Facebook / คัดลอกลิงก์ / แชร์ของมือถือ) — วางก่อนท้ายเว็บทุกหน้า ยกเว้นหน้าติดต่อ ขอราคา 404 */
(function(){
 var pg=(location.pathname.split('/').pop()||'index.html').toLowerCase();
 if(/^(contact|quote|404)\.html$/.test(pg))return;
 var ft=document.getElementById('ft');if(!ft)return;
 var og=document.querySelector('meta[property="og:url"]');
 var url=(og&&og.content)||location.href.split('#')[0],
     ttl=document.title,u=encodeURIComponent(url);
 var I={
  line:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 3C6.5 3 2 6.6 2 11c0 3.9 3.5 7.2 8.3 7.9.3.1.8.2.9.5.1.3.1.7 0 1l-.1.9c0 .3-.2 1 .9.5s5.9-3.5 8.1-6C21.4 14.2 22 12.7 22 11c0-4.4-4.5-8-10-8zM8.6 13.4H6.6a.5.5 0 0 1-.5-.5V9a.5.5 0 0 1 1 0v3.4h1.5a.5.5 0 0 1 0 1zm2-.5a.5.5 0 0 1-1 0V9a.5.5 0 0 1 1 0zm4.8 0a.5.5 0 0 1-.9.3l-2-2.7v2.4a.5.5 0 0 1-1 0V9a.5.5 0 0 1 .9-.3l2 2.7V9a.5.5 0 0 1 1 0zm3.2-2.5a.5.5 0 0 1 0 1h-1.5v1h1.5a.5.5 0 0 1 0 1h-2a.5.5 0 0 1-.5-.5V9c0-.3.2-.5.5-.5h2a.5.5 0 0 1 0 1h-1.5v1z"/></svg>',
  fb:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.2H7.8v3h2.6V21z"/></svg>',
  link:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 14a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1"/><path d="M14 10a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1"/></svg>',
  more:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12v7a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7"/><path d="M16 6l-4-4-4 4M12 2v13"/></svg>'};
 var s=document.createElement('section');s.className='shr';s.setAttribute('aria-label','แชร์หน้านี้');
 s.innerHTML='<div class="shr-in"><span class="shr-t">บอกต่อเพื่อนๆ แชร์หน้านี้</span><div class="shr-b">'+
  '<a class="shr-line" href="https://social-plugins.line.me/lineit/share?url='+u+'" target="_blank" rel="noopener">'+I.line+'<span>LINE</span></a>'+
  '<a class="shr-fb" href="https://www.facebook.com/sharer/sharer.php?u='+u+'" target="_blank" rel="noopener">'+I.fb+'<span>Facebook</span></a>'+
  '<button type="button" class="shr-cp">'+I.link+'<span>คัดลอกลิงก์</span></button>'+
  (navigator.share?'<button type="button" class="shr-more">'+I.more+'<span>แชร์อื่นๆ</span></button>':'')+
  '</div></div>';
 var bd=document.querySelectorAll('section.band'),at=bd.length?bd[bd.length-1]:ft;
 at.parentNode.insertBefore(s,at);
 var cp=s.querySelector('.shr-cp'),lb=cp.querySelector('span');
 function ok(){cp.classList.add('ok');lb.textContent='คัดลอกแล้ว ✓';setTimeout(function(){cp.classList.remove('ok');lb.textContent='คัดลอกลิงก์'},2000)}
 cp.addEventListener('click',function(){
  if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(url).then(ok,fb2)}else fb2();
  function fb2(){var a=document.createElement('textarea');a.value=url;a.style.position='fixed';a.style.opacity='0';document.body.appendChild(a);a.select();try{document.execCommand('copy');ok()}catch(e){}a.remove()}
 });
 var mo=s.querySelector('.shr-more');
 if(mo)mo.addEventListener('click',function(){navigator.share({title:ttl,url:url}).catch(function(){})});
})();

/* Cloudflare Web Analytics — นับจำนวนผู้เข้าชม (ไม่ใช้คุกกี้) */
(function(){if(location.hostname.indexOf('vpackaging.net')<0)return;
 var s=document.createElement('script');s.type='module';s.defer=true;
 s.src='https://static.cloudflareinsights.com/beacon.min.js';
 s.setAttribute('data-cf-beacon','{"token": "95ea37fbc4d64ac2a1a485d15d63369d"}');
 document.body.appendChild(s)})();
