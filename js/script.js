const G='Group Project', K='Tulis keterangan foto di sini...';
const DATA={
 web:{t:'Web',d:'Website yang pernah saya bangun, dari proyek pribadi sampai kerja kelompok.',i:[
  {t:'CV',d:'Berisi informasi pribadi saya · HTML, CSS, JS',img:'assets/projects/web/web-1.png',link:'https://aurelliafr.github.io/CV/'},
  {t:'Campus Notes Sharing',d:'Platform untuk berbagi catatan kuliah · HTML, CSS, JS',img:'assets/projects/web/web-2.png',tag:G},
  {t:'My Planner',d:'Aplikasi perencanaan tugas & aktifitas · HTML, CSS, JS',img:'assets/projects/web/web-3.png',link:'https://my-planner.infinityfree.io/'},
  {t:'Klasifikasi Tingkat Obesitas',d:'Aplikasi untuk mengklasifikasikan tingkat obesitas · HTML, Flask',img:'assets/projects/web/web-4.png',tag:G}]},
 uiux:{t:'UI/UX',d:'Desain antarmuka dan prototype yang saya buat.',i:[
  {t:'Task Flow',d:'Desain aplikasi pengelolaan tugas dengan tampilan Light dan Dark Mode. · Figma',img:'assets/projects/uiux/uiux-1.png',link:''},
  {t:'CilaShop',d:'Desain aplikasi e-commerce dengan tema belanja hemat dan tampilan Light dan Dark Mode · Figma',img:'assets/projects/uiux/uiux-2.png',link:''},
  {t:'Solene',d:'Desain aplikasi fashion e-commerce dengan fitur belanja, wishlist, dan checkout produk. · Figma',img:'assets/projects/uiux/uiux-3.png',link:''}]},
 iot:{t:'IoT',d:'GardenTech: An Internet of Things-Based Plant Monitoring and Watering System Using ESP32, MQTT Broker, and Web.',i:[
  {t:'GardenTech',d:'Hasil',img:'assets/projects/iot/iot-1-foto-saya.jpeg'},
  {t:'GardenTech',d:'Jobdesk: Embedded Systems Programmer',img:'assets/projects/iot/iot-2.png'},
  {t:'GardenTech',d:'Hardware Wiring',img:'assets/projects/iot/iot-3.png'},
  {t:'GardenTech',d:'Final Prototype',img:'assets/projects/iot/iot-4.png'},
  {t:'GardenTech',d:'Website GardenTech',img:'assets/projects/iot/iot-5.png',link:'https://garden-tech-front-end.vercel.app/'},
  {t:'GardenTech',d:'Documentation',img:'assets/projects/iot/iot-6.png'}]},
 cert:{t:'Sertifikat',d:'Sertifikat yang pernah saya peroleh.',cert:1,i:[
  {t:'Microsoft Office Specialist: Word 2019',d:'Microsoft · 26 Februari 2025',img:'assets/certificates/sertifikat-1.jpeg'},
  {t:'Basic English Standardization (BEES)',d:'Language Development Center ITPLN · Skor 82 / B1 · Februari 2025',img:'assets/certificates/sertifikat-2.jpeg'},
  {t:'Workshop AI Smart Chatbots',d:'Fakultas Telematika Energi ITPLN · 1 Juni 2025',img:'assets/certificates/sertifikat-3.jpeg'},
  {t:'FLAIR: Flutter Learning & App Implementation Race',d:'Information Retrieval Laboratory · 4 Januari 2026',img:'assets/certificates/sertifikat-4.jpeg'},
  {t:'Workshop Web 101: Tailwind CSS & Golang',d:'Software Engineering Laboratory · 25 Mei 2025',img:'assets/certificates/sertifikat-5.jpeg'},
  {t:'Workshop Mastering UI/UX With Figma',d:'Multimedia Laboratory · 24 November 2024',img:'assets/certificates/sertifikat-6.jpeg'},
  {t:'Intro to Data Analytics',d:'RevoU Mini Course · 24 Juli 2026',img:'assets/certificates/sertifikat-7.jpeg'},
  {t:'Seminar Nasional HIMASI 2026',d:'Agentic AI & Green Industry · 19 Mei 2026',img:'assets/certificates/sertifikat-8.jpeg'}]}
};

const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
/* Tab + carousel */
const tabs=$('#tabs'),track=$('#track');
tabs.innerHTML=Object.entries(DATA).map(([k,v])=>`<button data-k="${k}">${v.t}</button>`).join('');
function show(k){
  const v=DATA[k];
  $$('#tabs button').forEach(b=>b.classList.toggle('on',b.dataset.k===k));
  $('#lead').textContent=v.d;
  track.innerHTML=v.i.map((c,n)=>`<article class="pc${v.cert?' ct':''}" style="animation-delay:${n*.08}s">
   <figure data-l="${c.t}"><img src="${c.img}" alt="${c.t}" loading="lazy" onerror="this.parentNode.classList.add('miss');this.remove()">${v.cert?`<a class="vc" href="${c.img}" target="_blank" rel="noopener">View Certificate</a>`:''}</figure>
   <div class="b"><h5>${c.t}</h5><p>${c.d}</p>${c.link?`<a class="db" href="${c.link}" target="_blank" rel="noopener">Details →</a>`:c.tag?`<span class="tg">${c.tag}</span>`:''}</div></article>`).join('');
  track.scrollLeft=0;
}
tabs.addEventListener('click',e=>{const b=e.target.closest('button');if(b)show(b.dataset.k)});
$('#pl').onclick=()=>track.scrollBy({left:-320,behavior:'smooth'});
$('#pr').onclick=()=>track.scrollBy({left:320,behavior:'smooth'});
show('web');
/* Folder -> loncat ke tab / pengalaman */
$$('.fd').forEach(f=>f.onclick=()=>{
  const g=f.dataset.go;
  if(g==='exp'){$('#experience').scrollIntoView({behavior:'smooth'});return}
  show(g);$('#portfolio').scrollIntoView({behavior:'smooth'});
});
/* Bintang di hero */
$('#stars').innerHTML=Array.from({length:80},()=>`<span style="left:${Math.random()*100}%;top:${Math.random()*55}%;animation-delay:${Math.random()*3}s"></span>`).join('');
/* Parallax hero */
const far=$('.far'),mid=$('.mid'),ht=$('#heroT'),hp=$('#heroP');
addEventListener('scroll',()=>{const y=scrollY;if(y>innerHeight*1.2)return;
  far.style.transform=`translateY(${y*.22}px)`;mid.style.transform=`translateY(${y*.1}px)`;
  hp.style.transform=`translateY(${y*.3}px)`;
  ht.style.transform=`translateY(${y*.45}px)`;ht.style.opacity=Math.max(0,1-y/(innerHeight*.7));},{passive:true});
/* Navbar: indikator + maskot ikut menu aktif, tema gelap/terang ikut section */
const nav=$('#nav'),ind=$('.ind'),links=$$('.nav a');
function setNav(id,theme){
  links.forEach(a=>{const on=a.getAttribute('href')==='#'+id;a.classList.toggle('on',on);
    if(on){ind.style.width=a.offsetWidth+'px';ind.style.transform=`translateX(${a.offsetLeft}px)`}});
  nav.classList.toggle('light',theme==='light');
}
let cur='home';
const so=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){cur=e.target.id;setNav(cur,e.target.dataset.theme)}}),{rootMargin:'-50% 0px -50% 0px'});
$$('#home,#about,#portfolio,#contact').forEach(s=>so.observe(s));
addEventListener('resize',()=>setNav(cur,nav.classList.contains('light')?'light':'dark'));
setNav('home','dark');
/* Muncul saat scroll + timeline menyala bergantian */
$$('[data-r]').forEach((e,i)=>e.style.setProperty('--d',(i%3)*.12+'s'));
const ro=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');ro.unobserve(x.target)}}),{threshold:.15});
$$('[data-r],.ttl').forEach(e=>ro.observe(e));
const to=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){
  x.target.parentNode.querySelectorAll('li').forEach(l=>l.classList.remove('on'));x.target.classList.add('on')}}),{rootMargin:'-35% 0px -45% 0px'});
$$('.tl li').forEach(l=>to.observe(l));
/* Form kontak -> buka aplikasi email */
$('#f').addEventListener('submit',e=>{e.preventDefault();const f=e.target;
  location.href=`mailto:aurellia2432049@itpln.ac.id?subject=${encodeURIComponent('Pesan dari '+f.n.value)}&body=${encodeURIComponent(f.m.value+'\n\n'+f.n.value+' ('+f.e.value+')')}`});