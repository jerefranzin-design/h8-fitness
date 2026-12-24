{const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const wa=t=>"https://wa.me/5515997176233?text="+encodeURIComponent(t),liga=(a,t)=>{a.href=wa(t);a.target="_blank";a.rel="noopener"};
$$("[data-wa]").forEach(a=>liga(a,"Olá! Vi o site da H8 Fitness e quero saber como começar a treinar."));
$("[data-year]").textContent=new Date().getFullYear();
// menu
const nav=$(".nav"),bg=$(".nav__burger"),abre=v=>{nav.classList.toggle("open",v);bg.setAttribute("aria-expanded",v);bg.setAttribute("aria-label",v?"Fechar menu":"Abrir menu")};
bg.onclick=()=>abre(!nav.classList.contains("open"));$$(".nav__mobile a").forEach(a=>a.onclick=()=>abre(false));addEventListener("keydown",e=>e.key=="Escape"&&abre(false));
// horário de Itapetininga
const H={1:[5,24],2:[5,24],3:[5,24],4:[5,24],5:[5,24],6:[8,18],0:[8,13]},ate=f=>f==24?"até a meia-noite":`até as ${f}h`;
const hora=()=>{const p=Object.fromEntries(new Intl.DateTimeFormat("en-US",{timeZone:"America/Sao_Paulo",weekday:"short",hour:"numeric",minute:"numeric",hourCycle:"h23"}).formatToParts(new Date()).map(x=>[x.type,x.value]));
const d=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].indexOf(p.weekday),h=+p.hour+p.minute/60,o=H[d],on=h>=o[0]&&h<o[1],s=on?ate(o[1]):h<o[0]?`abre hoje às ${o[0]}h`:`abre amanhã às ${H[(d+1)%7][0]}h`;
document.body.classList.toggle("on",on);$("[data-est]").textContent=on?"Aberta":"Fechada";$("[data-status]").textContent=s[0].toUpperCase()+s.slice(1);$("[data-status2]").textContent=on?`Aberta agora, ${s}.`:`Fechada agora, ${s}.`;
$$(".sem li").forEach(l=>{const t=+l.dataset.d==d;l.classList.toggle("hoje",t);l.querySelector(".agora")?.remove();if(t&&on){const a=document.createElement("i");a.className="agora";a.style.top=Math.min(98,Math.max(1,(h-5)/19*100))+"%";l.querySelector(".tr").append(a)}})};
hora();setInterval(hora,6e4);
// série de 8
const bt=$$(".oito button"),it=$$(".rep__i"),mais=$("[data-mais]");let n=0;
const vai=k=>{n=k;$(".oito").style.setProperty("--f",k==7?1:bt[k].dataset.f);bt.forEach((b,i)=>{b.classList.toggle("ja",i<k);b.classList.toggle("eu",i==k);b.setAttribute("aria-pressed",i==k)});it.forEach((e,i)=>e.hidden=i!=k);
const t=it[k].querySelector("h3").textContent.toLowerCase();$("[data-tema]").textContent=t;mais.textContent=k==7?"Recomeçar":"Mais uma";liga($("[data-rep]"),`Olá! Vi o site da H8 Fitness e quero saber mais sobre ${t}.`)};
bt.forEach((b,i)=>b.onclick=()=>vai(i));mais.onclick=()=>vai((n+1)%8);vai(0);
// a logo do menu e o WhatsApp aparecem quando a logo grande sai da tela
new IntersectionObserver(([e])=>{nav.classList.toggle("s",!e.isIntersecting);$(".wa").classList.toggle("off",e.isIntersecting)},{rootMargin:"-70px 0px 0px"}).observe($(".topo__l"));
const olho=new IntersectionObserver(es=>es.forEach(({isIntersecting:v,target:e})=>{if(v){olho.unobserve(e);e.classList.add("vi")}}),{threshold:.2});$$("[data-v]").forEach(e=>olho.observe(e))}
