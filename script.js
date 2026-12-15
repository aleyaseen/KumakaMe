// pengaturan dari config.js
const srcOf=f=>typeof IMG!=='undefined'&&IMG[f]||'images/'+encodeURIComponent(f);
(()=>{const w=CONFIG.warna,r=document.documentElement.style,n=parseInt(w.aksen.slice(1),16);
r.setProperty('--paper',w.latar);r.setProperty('--ink',w.teks);r.setProperty('--town',w.kotak);r.setProperty('--accent',w.aksen);
r.setProperty('--on-accent',(n>>16)*.299+(n>>8&255)*.587+(n&255)*.114>140?'#000':'#fff');
['.fv-slider','.fv-peek'].forEach((s,k)=>document.querySelectorAll(s+' .fv-slide').forEach((i,x)=>{if(CONFIG.hero[x])i.src=srcOf(CONFIG.hero[x])}));
document.querySelector('.end img').src=srcOf(CONFIG.footer)})();
const WA=CONFIG.whatsapp;
const $=s=>document.querySelector(s),all=s=>document.querySelectorAll(s);
$('#tape').innerHTML=('small setup, big memories<img src="'+$('a.logo img').src+'" alt="">KumakaMe.<img src="'+$('a.logo img').src+'" alt="">').repeat(12);
const reduceMotion=matchMedia('(prefers-reduced-motion: reduce)').matches;
document.documentElement.classList.add('js');setTimeout(()=>document.documentElement.classList.add('loaded'),100);
// ① 縦書きコピーを1文字ずつポップさせる
{
  let n = 0;
  document.querySelectorAll("[data-pop]").forEach((col) => {
    const chars = [...col.textContent];
    col.textContent = "";
    chars.forEach((c) => {
      const s = document.createElement("span");
      s.className = "ch";
      s.textContent = c;
      s.setAttribute("aria-hidden", "true");
      s.dataset.i = n++;
      col.appendChild(s);
    });
  });
  const pop = () => document.querySelectorAll("[data-pop] .ch").forEach((s) => {
    setTimeout(() => s.classList.add("on"), 300 + s.dataset.i * 70);
  });
  if (reduceMotion) document.querySelectorAll("[data-pop] .ch").forEach((s) => s.classList.add("on"));
  else pop();
}

// ② 画像をフェードで切り替える（左端ののぞき画像はひとつ前の画像）
{
  const slider = document.getElementById("fv-slider");
  if (slider) {
    const main = [...slider.querySelectorAll(".fv-slides .fv-slide")];
    const peek = [...document.querySelectorAll(".fv-slides--peek .fv-slide")];
    const DUR = 5000;
    let i = 0, timer;
    const go = (k) => {
      i = (k + main.length) % main.length;
      main.forEach((m, j) => m.classList.toggle("is-on", j === i));
      peek.forEach((m, j) => m.classList.toggle("is-on", j === (i - 1 + main.length) % main.length));
    };
    go(0);
    if (!reduceMotion) timer = setInterval(() => go(i + 1), DUR);
  }
}

// ③ 画像の外周を、英字がぐるっと流れ続ける
{
  const svgEl = document.getElementById("fv-ring");
  if (svgEl) {
    const path = document.getElementById("fv-ring-path");
    const tp = document.getElementById("fv-ring-text");
    const UNIT = ["SMALL SETUP, BIG MEMORIES.", "MOMENTS WORTH BEWITCHING.", "KumakaMe."];
    let unitLen = 0, offset = 0;
    const build = () => {
      const r = svgEl.getBoundingClientRect();
      const w = r.width, h = r.height, rad = h / 2;
      path.setAttribute("d", `M 0 0 L ${w - rad} 0 A ${rad} ${rad} 0 0 1 ${w - rad} ${h} L 0 ${h}`);
      const total = path.getTotalLength();
      tp.innerHTML = UNIT.map((t, k) => `<tspan class="${k === 2 ? "dim" : ""}">${t}</tspan><tspan class="dim"> ・ </tspan>`).join("");
      unitLen = tp.getComputedTextLength();
      const reps = Math.ceil(total / unitLen) + 2;
      tp.innerHTML = tp.innerHTML.repeat(reps);
    };
    build();
    let rt;
    addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(build, 150); });
    if (document.fonts) document.fonts.ready.then(build);
    if (!reduceMotion) {
      const loop = () => {
        offset = (offset + 0.35) % unitLen;
        tp.setAttribute("startOffset", -offset);
        requestAnimationFrame(loop);
      };
      loop();
    }
  }
}

const works=CONFIG.foto.map(f=>[f.file,f.ja,f.kategori]);
$('#grid').innerHTML=works.map(([f,t,c])=>`<button class="shot" data-c="${c}"><img src="${srcOf(f)}" alt="${t}" loading="lazy"><span>${t}</span></button>`).join('');
$('#tabs').innerHTML=[['','すべて'],['g','グループ'],['w','卒業'],['p','ポートレート'],['s','風景']].map(([c,t])=>`<button class="btn" data-f="${c}" aria-pressed="${!c}">${t}</button>`).join('');
$('#tabs').onclick=e=>{const b=e.target.closest('button');if(!b)return;all('#tabs button').forEach(x=>x.setAttribute('aria-pressed',x===b));all('.shot').forEach(s=>s.hidden=!!b.dataset.f&&s.dataset.c!==b.dataset.f)};
all('.shot img').forEach(i=>{const fit=()=>{const r=i.naturalWidth/i.naturalHeight;i.parentElement.style.flex=`${r} 1 ${r*260}px`};i.loading='eager';i.complete&&i.naturalWidth?fit():i.addEventListener('load',fit)});
const box=$('#box');$('#grid').onclick=e=>{const s=e.target.closest('.shot');if(!s)return;const i=box.querySelector('img'),o=s.querySelector('img');i.src=o.src;i.alt=o.alt;box.showModal()};
box.onclick=e=>{if(e.target===box)box.close()};
const f=$('#form'),el=f.elements,rp=v=>'Rp '+v.toLocaleString('id-ID');let total=0;
const d=new Date(Date.now()+864e5);el.date.min=d.toLocaleDateString('en-CA');
function calc(){const g=el.plan.value==='g';el.people.min=g?2:1;el.people.max=g?50:1;el.people.value=g?Math.max(2,+el.people.value):1;
const num=k=>Math.max(0,Math.floor(+el[k].value||0));
total=(g?500000+Math.max(0,num('people')-5)*50000:350000)+num('hours')*200000+num('packs')*35000+(el.instant.checked?100000:0);
$('#total').textContent=rp(total);$('#dp').textContent=rp(total/2);$('#rest').textContent=rp(total/2);$('#result').hidden=true}
f.onchange=calc;calc();
all('[data-plan]').forEach(a=>a.onclick=()=>{el.plan.value=a.dataset.plan;calc()});
f.onsubmit=e=>{e.preventDefault();calc();
const t=`Halo KumakaMe., saya ingin booking.\nNama: ${el.nama.value}\nPaket: ${el.plan.value==='g'?'Group':'Personal'} Session (${el.people.value} orang)\nTanggal: ${el.date.value}\nLokasi: ${el.place.value}\nTambahan jam: ${el.hours.value}\nTambahan 10 foto: ${el.packs.value}x\nInstant delivery: ${el.instant.checked?'Ya':'Tidak'}\nCatatan: ${el.note.value||'-'}\nEstimasi: ${rp(total)}\nDP 50%: ${rp(total/2)}`;
$('#text').value=t;$('#result').hidden=false;if(WA){$('#wa').hidden=false;$('#wa').href=`https://wa.me/${WA}?text=${encodeURIComponent(t)}`}};
$('#copy').onclick=async e=>{try{await navigator.clipboard.writeText($('#text').value);e.target.textContent='コピーしました';setLang(lang)}catch{$('#text').select();e.target.textContent='選択した文章をコピーしてください';setLang(lang)}};
const L=`何気ない今日が、いつか大切な思い出になる。|Hari yang biasa, kelak jadi kenangan berharga.|Dinten biasa, engké janten kenangan nu berharga.
笑い合った時間も、ふとした瞬間の表情も|Waktu tertawa bersama, juga ekspresi di momen tak terduga,|Waktos seuseurian babarengan, ogé roman dina waktos teu kahaja,
その一瞬を、そっと写真に。|sekejap itu, kami simpan dalam foto.|sakedapan éta, ku abdi disimpen dina poto.
卒業|Wisuda|Wisuda
卒業の日|Hari wisuda|Poé wisuda
草原でひと休み|Rehat di padang rumput|Reureuh di tegalan
木々のそばで|Di tepi pepohonan|Sisi tatangkalan
これからの道|Langkah ke depan|Léngkah ka hareup
学びの証|Bukti perjuangan|Bukti perjuangan
食堂の前で|Di depan kantin|Payuneun kantin
静かな読書|Membaca dalam hening|Maca dina jempling
作品|Karya|Karya
料金|Harga|Harga
ご利用規約|Ketentuan|Katangtuan
撮影を予約|Booking|Buking
何気ない放課後も、|Sore biasa sepulang sekolah,|Sonten biasa sabada sakola,
仲間と笑った一瞬も。|sampai tawa sekejap bersama teman.|dugi ka seuri sakedapan sareng réréncangan.
あなたの小さなひとときを、|Momen-momen kecilmu,|Waktos-waktos alit anjeun,
写真に残します。|kami abadikan dalam foto.|ku abdi diabadikeun dina poto.
ひとときは|Momen|Waktos
心奪われる|yang layak|nu pantes
価値がある|memikat|mikat haté
撮影した作品|Hasil Karya|Hasil Karya
すべて|Semua|Sadayana
グループ|Grup|Grup
ポートレート|Potret|Potrét
風景|Pemandangan|Kaendahan Alam
輪になって|Melingkar bersama|Ngariung babarengan
木陰の集合写真|Foto grup di bawah pohon|Poto lobaan handapeun tangkal
足並み|Seirama langkah|Léngkah
見上げる笑顔|Senyum dari bawah|Imut ti handap
屋上からの一枚|Dilihat dari atas|Katingali ti luhur
青空と仲間|Langit biru dan sahabat|Langit biru jeung balad
青いスニーカー|Sneakers biru|Sapatu biru
読みかけの午後|Sore dan buku|Senja jeung Buku
光の中の祈り|Doa seorang anak|Du’a budak
木漏れ日|Cahaya di sela daun|Cahaya di sela daun
花畑と青空|Ladang bunga dan langit|Kebon kembang sareng langit
閉じる|Tutup|Tutup
撮影プランと料金|Paket Foto & Harga|Pakét Poto & Harga
パーソナル撮影|Sesi Personal|Sési Pribadi
グループ撮影|Sesi Grup|Sési Grup
1名様|Mulai 1 orang|1 jalmi
2〜5名様|2–5 orang|2–5 jalmi
撮影時間60分、カメラマン1名|Sesi 60 menit, 1 fotografer|Sési 60 menit, 1 potograper
ポートレート撮影|Sesi potret personal|Sési potrét pribadi
自然な表情とポーズ指導|Foto candid & pose terarah|Poto candid & pose diarahkeun
グループならではの構図づくり|Pose & komposisi grup kreatif|Pose & komposisi grup kréatif
集合写真と個人ポートレート|Potret grup & individu|Potrét grup & pribadi
基本的な色調補正と編集|Color grading & editing dasar|Color grading & éditan dasar
セレクトした編集済み写真30枚|30 foto pilihan yang diedit|30 poto pilihan nu diédit
Google Driveで納品|Dikirim lewat Google Drive|Dikirim via Google Drive
このプランで予約|Pilih paket ini|Pilih pakét ieu
追加オプション|Layanan Tambahan|Layanan Tambihan
撮影時間の延長（1時間）|Tambahan waktu (1 jam)|Tambih waktos (1 jam)
編集写真の追加（10枚）|Tambahan 10 foto edit|Tambih 10 poto édit
人数追加（グループ撮影、1名）|Tambahan orang (grup, per orang)|Tambih jalmi (grup, per jalmi)
即日データ渡し|Kirim instan|Kirim harita kénéh
撮影のご予約|Booking Sesi Foto|Buking Sési Poto
内容を選ぶと、お見積もりがすぐに分かります。|Pilih kebutuhanmu, estimasi langsung muncul.|Pilih kabutuhan anjeun, perkiraan langsung némbongan.
お名前|Nama|Wasta
プラン|Paket|Pakét
人数|Jumlah orang|Jumlah jalmi
希望日|Tanggal|Tanggal
延長（時間）|Tambahan jam|Tambih jam
写真の追加（10枚単位）|Tambahan foto (per 10)|Tambih poto (per 10)
撮影場所|Lokasi|Tempat
ご要望|Catatan|Catetan
即日データ渡し（Rp 100K）|Kirim instan (Rp 100K)|Kirim harita kénéh (Rp 100K)
ご利用規約に同意します|Saya setuju dengan ketentuan|Abdi satuju kana katangtuana
お見積もり|Estimasi|Perkiraan
予約金（50%）|DP (50%)|DP (50%)
撮影当日のお支払い|Pelunasan di hari sesi|Lunas dina poé sési
交通費・入場料・駐車場代・会場費は含まれません。|Belum termasuk transport, tiket, parkir, dan sewa tempat.|Teu kalebet ongkos, tikét, parkir, sareng séwa tempat.
予約内容を作成|Buat pesan booking|Damel pesen buking
メッセージをコピー|Salin pesan|Salin kalimah
コピーしました|Tersalin|Parantos disalin
選択した文章をコピーしてください|Salin teks yang dipilih|Mangga salin téks nu dipilih
WhatsAppで送る|Kirim via WhatsApp|Kirim via WhatsApp
ご予約とお支払い|Booking & Pembayaran|Buking & Pangmayaran
ご予約には50%の予約金が必要です。|Booking memerlukan DP 50%.|Buking peryogi DP 50%.
残金は撮影当日にお支払いください。|Sisa pembayaran dilunasi di hari sesi.|Sésana dilunasan dina poé sési poto.
日程変更は24時間前までにご連絡ください。|Ubah jadwal paling lambat 24 jam sebelumnya.|Robih jadwal paling telat 24 jam sateuacanna.
予約金のお支払い後、予約確定となります。|Booking sah setelah DP dibayar.|Buking sah saparantos DP dibayar.
写真の納品|Pengiriman Foto|Pangiriman Poto
納品の目安は3〜5営業日です。|Estimasi 3–5 hari kerja.|Kinten-kinten 3–5 poé.
Google Driveでお届けします。|Foto dikirim lewat Google Drive.|Poto dikirim via Google Drive.
編集済み写真は高解像度JPEGです。|Foto edit berformat JPEG resolusi tinggi.|Poto édit formatna JPEG résolusi nu saéna.
RAWデータは含まれません。|File RAW tidak termasuk.|File RAW teu kalebet.
撮影場所と交通費|Lokasi & Transportasi|Tempat & Transportasi
撮影場所は相談のうえ決定します。|Lokasi ditentukan bersama.|Tempat ditangtukeun babarengan.
場所により交通費がかかる場合があります。|Biaya transport dapat berlaku sesuai lokasi.|Tiasa aya ongkos gumantung tempatna.
入場料・駐車場代・会場費は別途となります。|Tiket, parkir, dan sewa tempat tidak termasuk.|Tikét, parkir, sareng séwa tempat teu kalebet.
あなたの小さなひとときに、立ち会わせてくれてありがとう。|Terima kasih sudah mengizinkan kami jadi bagian momen kecilmu.|Hatur nuhun parantos masihan kasempetan janten bagian waktos alit anjeun.
レンズ越しに、また会いましょう。|Sampai jumpa di balik lensa.|Paturai Patepang Deui.`;
const D=Object.fromEntries(L.split('\n').map(r=>{const [j,id,su]=r.split('|');return[j,{id,su}]}));
const TITLE={ja:['今日を、','ちょっと特別に。'],id:['Hari ini,','sedikit lebih istimewa.'],su:['Dinten ieu,','rada langkung istiméwa.']};
CONFIG.foto.forEach(f=>D[f.ja]={id:f.id||f.ja,su:f.su||f.ja});
let lang='ja';
const NAME={ja:'日本',id:'ID',su:'SU'},NEXT_LABEL={ja:'Ganti ke Bahasa Indonesia',id:'Ganti ka Basa Sunda',su:'日本語に切り替える'};
function setLang(l,title){lang=TITLE[l]?l:'ja';document.documentElement.lang=lang;
const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let t;
while(t=w.nextNode()){if(t.parentElement.closest('script,textarea,.fv-title'))continue;t._ja??=t.nodeValue;const k=t._ja.trim(),v=D[k]?.[lang];t.nodeValue=v?t._ja.replace(k,v):t._ja}
if(title){all('.fv-col').forEach((c,i)=>{const s=TITLE[lang][i];c.textContent='';(lang==='ja'?[...s]:s.split(' ')).forEach((x,n)=>{if(n&&lang!=='ja')c.append(' ');const e=document.createElement('span');e.className='ch on';e.textContent=x;c.append(e)})});
$('.fv-title').setAttribute('aria-label',TITLE[lang].join(' '))}
$('#lang').textContent=NAME[lang];$('#lang').setAttribute('aria-label',NEXT_LABEL[lang]);
try{localStorage.setItem('lang',lang)}catch{}}
const ORDER=['ja','id','su'];$('#lang').onclick=()=>setLang(ORDER[(ORDER.indexOf(lang)+1)%3],true);
try{const s=localStorage.getItem('lang');if(s&&s!=='ja')setLang(s,true)}catch{}
const hd=$('header'),mn=$('#menu'),menu=o=>{hd.classList.toggle('open',o);mn.setAttribute('aria-expanded',o)};
mn.onclick=()=>menu(!hd.classList.contains('open'));
all('nav a').forEach(a=>a.addEventListener('click',()=>menu(false)));
addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});
let raf;const stop=()=>cancelAnimationFrame(raf);
['wheel','touchstart','keydown','mousedown'].forEach(ev=>addEventListener(ev,stop,{passive:true}));
all('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{const t=$(a.getAttribute('href'));if(!t)return;e.preventDefault();stop();
const from=scrollY,max=document.documentElement.scrollHeight-innerHeight,to=Math.max(0,Math.min(max,t.id==='top'?0:t.getBoundingClientRect().top+from-$('header').offsetHeight));
if(reduceMotion){scrollTo({top:to,behavior:'instant'});return}
const dur=Math.min(2600,1200+Math.abs(to-from)*.25),start=performance.now(),ease=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;
const step=now=>{const x=Math.max(0,Math.min(1,(now-start)/dur));scrollTo({top:from+(to-from)*ease(x),behavior:'instant'});if(x<1)raf=requestAnimationFrame(step)};
raf=requestAnimationFrame(step)}));
// Text scramble
const JP='アイウエオカキクケコサシスセソタチツテトナニヌネノハマヤラワ撮影写光瞬',AZ='abcdefghijklmnopqrstuvwxyz';
const running=new Map();
const rand=c=>{if(/[\u3040-\u30ff\u4e00-\u9fff]/.test(c))return JP[Math.random()*JP.length|0];if(/\d/.test(c))return String(Math.random()*10|0);if(/\p{L}/u.test(c)){const r=AZ[Math.random()*26|0];return c===c.toUpperCase()?r.toUpperCase():r}return c};
function scramble(n){n._done=true;n._ja??=n.nodeValue;const final=n.nodeValue,chars=[...final],dur=Math.min(1500,700+chars.length*10),start=performance.now();let last=0;
const tick=now=>{const p=Math.max(0,(now-start)/dur);if(p>=1){n.nodeValue=final;running.delete(n);return}
if(now-last>45){last=now;n.nodeValue=chars.map((c,i)=>i<p*chars.length?c:rand(c)).join('')}running.get(n).id=requestAnimationFrame(tick)};
running.set(n,{final,id:requestAnimationFrame(tick)})}
const stopAll=()=>{running.forEach((r,n)=>{cancelAnimationFrame(r.id);n.nodeValue=r.final});running.clear()};
const nodesIn=el=>[...el.childNodes].filter(n=>n.nodeType===3&&n.nodeValue.trim());
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;io.unobserve(e.target);nodesIn(e.target).forEach(n=>{if(!n._done)scramble(n)})}));
function scan(){if(reduceMotion)return;all('body *').forEach(el=>{if(!el.closest('script,style,textarea,select,svg,#tape,output,#book,#terms')&&el.closest('h1,#works h2,#price h2,.moods figcaption')&&nodesIn(el).some(n=>!n._done))io.observe(el)})}
const translate=setLang;
setLang=(l,replay)=>{stopAll();translate(l,replay);if(replay){const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode())n._done=false;io.disconnect()}scan()};
scan();
// scramble saat hover
const SKIP='script,style,textarea,select,svg,#tape,output,#book,#terms';
document.addEventListener('pointerover',e=>{if(reduceMotion||e.pointerType!=='mouse')return;
const el=e.target.closest('nav a:not(.btn),h1,#works h2,#price h2,.moods figcaption,.shot');if(!el)return;
if(el.closest(SKIP)||el.contains(e.relatedTarget))return;
const w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode())if(n.nodeValue.trim()&&!running.has(n))scramble(n)});
// pop-up tombol bahasa
(()=>{const tip=$('#tip');let hide;const close=()=>{clearTimeout(hide);tip.classList.remove('show')};
const open=setTimeout(()=>{tip.classList.add('show');hide=setTimeout(close,6000)},1200);
$('#lang').addEventListener('click',()=>{clearTimeout(open);close()})})();
// tema light / dark
(()=>{const root=document.documentElement,btn=$('#theme'),w=CONFIG.warna;
const on=c=>{const n=parseInt(c.slice(1),16);return (n>>16)*.299+(n>>8&255)*.587+(n&255)*.114>140?'#000':'#fff'};
function theme(dark){const a=dark?(on(w.aksen)==='#fff'?'#ffffff':w.aksen):w.aksen;
const v=dark?{paper:'#0b0b0b',ink:'#ffffff',town:'#181818',blue:'#ffffff'}:{paper:w.latar,ink:w.teks,town:w.kotak,blue:'#000000'};
Object.entries({...v,accent:a,'on-accent':on(a)}).forEach(([k,c])=>root.style.setProperty('--'+k,c));
root.dataset.theme=dark?'dark':'light';btn.textContent=dark?'\u2600\uFE0E':'\u263E\uFE0E';btn.setAttribute('aria-label',dark?'Light mode':'Dark mode')}
let dark=false;try{dark=localStorage.getItem('theme')==='dark'}catch{}
theme(dark);btn.onclick=()=>{dark=!dark;theme(dark);try{localStorage.setItem('theme',dark?'dark':'light')}catch{}}})();
// kutipan per bahasa
(()=>{const h=$('.msg h2'),ja='何気ない放課後も、<br>仲間と笑った一瞬も。<br>あなたの小さなひとときを、<br>写真に残します。',teks={id:'Semesta memberikan pelajaran yang sangat berharga tentang keindahan melalui indahnya pelangi dengan adanya warna yang beraneka ragam',su:'Warna-warni kajadian. Teu kapireng<br>Da puguh katalimbeng rusiah'},prev=setLang;
const isi=()=>{h.innerHTML=teks[lang]||ja};setLang=(l,replay)=>{prev(l,replay);isi()};isi()})();
