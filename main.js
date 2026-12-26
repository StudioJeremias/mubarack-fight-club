// WhatsApp da academia (só números, com 55). Vazio = os botões levam ao Instagram.
const ZAP = "5535991946923";
const INSTA = "https://www.instagram.com/mubarack_fightclub/";
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const calmo = document.documentElement.classList.contains("calmo");
const link = (a, t) => { a.href = ZAP ? `https://wa.me/${ZAP}?text=${encodeURIComponent(t)}` : INSTA; a.target = "_blank"; a.rel = "noopener"; };
$$("[data-zap]").forEach(a => link(a, a.dataset.zap));

// menu depois do topo
new IntersectionObserver(([e]) => { const on = !e.isIntersecting; $(".barra").classList.toggle("on", on); $(".barra").inert = !on; }, { rootMargin: "-80px 0px 0px" }).observe($(".topo"));

// entradas, uma vez só
const ver = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting || e.boundingClientRect.top < 0) { e.target.classList.add("v"); ver.unobserve(e.target); } }), { threshold: .25 });
$$(".dedos figure,.porta").forEach(e => ver.observe(e));
const quad = new IntersectionObserver(([e]) => { if (e.isIntersecting) { quad.disconnect(); setTimeout(() => $(".dedos").classList.add("pronto"), 1500); } }, { threshold: .4 });
quad.observe($(".dedos"));
/* o que tem: os itens entram uma vez */
;(()=>{const s=document.querySelector(".oq"),g=s&&s.querySelector(".oq__g");if(!g||!("IntersectionObserver" in window))return;s.classList.add("esp");const o=new IntersectionObserver(([e])=>{if(e.isIntersecting){o.disconnect();s.classList.remove("esp")}},{threshold:.12});o.observe(g)})();
/* barra do topo: logo pequena depois da logo grande e menu de tela cheia no celular */
;(()=>{const b=document.querySelector(".bx"),h=b.querySelector(".bx__h"),m=document.getElementById("bx-menu"),t=document.querySelector(".topo"),a=v=>{m.hidden=!v;h.setAttribute("aria-expanded",v);h.setAttribute("aria-label",v?"Fechar menu":"Abrir menu");document.body.style.overflow=v?"hidden":"";r()},r=()=>b.classList.toggle("on",!m.hidden||scrollY>t.offsetHeight*.6);h.addEventListener("click",()=>a(m.hidden));m.querySelectorAll("a").forEach(x=>x.addEventListener("click",()=>a(false)));addEventListener("keydown",e=>{if(e.key=="Escape"&&!m.hidden){a(false);h.focus()}});matchMedia("(min-width:901px)").addEventListener("change",e=>{if(e.matches&&!m.hidden)a(false)});addEventListener("scroll",r,{passive:true});r()})();
