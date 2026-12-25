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

// ---------- toque de luva ----------
const palco = $("#palco"), nossa = $("#nossa"), sua = $("#sua"), cv = $("#po"), cx = cv.getContext("2d");
let W, F, meio, casaN, casaS, escala;             // medidas
let xs, vs = 0, xn, vn = 0, yk = 0, tocou = false; // punhos: posição e velocidade (px, px/s)
let preso = null, solto = false, indo = false, rodando = false, antes = 0, graos = [], riscos = 0, encostado = false, toques = 0;

function medir() {
  const r = palco.getBoundingClientRect(); W = r.width; F = Math.min(W * .35, 400, (r.height - 34) * 1.32);
  casaN = W * .5 - F - Math.min(W * .1, 130); casaS = W - F - casaN; meio = casaN + F;
  palco.style.setProperty("--f", F + "px");
  escala = Math.min(devicePixelRatio || 1, 2); cv.width = W * escala; cv.height = (r.height + 120) * escala;
  if (!preso) { xs = casaS; xn = casaN; vs = vn = 0; } pintar();
}
function pintar() {
  const h = F * .715 / 2 + 14, ap = Math.max(0, Math.min(1, 1 - (xs - xn - F) / (casaS - meio)));
  nossa.style.transform = `translate(${xn}px,${-h + yk}px)`; sua.style.transform = `translate(${xs}px,${-h - yk}px) rotate(${(1 - ap) * 4}deg)`;
  cx.setTransform(escala, 0, 0, escala, 0, 0); cx.clearRect(0, 0, W, cv.height);
  const px = xn + F, py = cv.height / escala / 2 - 14;
  if (riscos > 0) { // cunhas do impacto, acima e abaixo do encontro
    const k = 1 - riscos, r0 = F * (.42 + k * .3), r1 = r0 + F * .34 * Math.sin(Math.PI * Math.min(1, k * 1.1 + .1));
    [-115, -100, -84, -68, 64, 80, 97, 113].forEach((g, i) => { const a = g * Math.PI / 180, u = Math.cos(a), v = Math.sin(a), e = F * .016 * (i % 2 ? 1.5 : 1);
      cx.fillStyle = i % 2 ? "#fff" : "#0b0909"; cx.beginPath(); cx.moveTo(px + u * r0 - v * e, py + v * r0 + u * e); cx.lineTo(px + u * r1, py + v * r1); cx.lineTo(px + u * r0 + v * e, py + v * r0 - u * e); cx.fill(); });
  }
  for (const g of graos) { cx.save(); cx.translate(g.x, g.y); cx.rotate(g.a); cx.fillStyle = g.c; cx.globalAlpha = Math.min(1, g.t * 3); cx.beginPath(); cx.moveTo(-g.r, 0); cx.lineTo(-g.r * .2, -g.r); cx.lineTo(g.r, -g.r * .3); cx.lineTo(g.r * .4, g.r * .8); cx.fill(); cx.restore(); }
}
const treino = () => $(".lutas input:checked").value;
function texto() {
  const t = treino();
  link($("#combinar"), tocou ? `Olá! Dei o toque de luva no site da Mubarack Fight Club e quero treinar ${t}. Quais são os horários?` : `Olá! Vi o site da Mubarack Fight Club e quero treinar ${t}. Quais são os horários?`);
  if (tocou) $("#dica").textContent = `${nivel}. Seu treino: ${t}.`;
}
let nivel = "";
function toque(v) {
  tocou = true; toques++; const f = Math.min(1, v / 2200);
  nivel = f < .22 ? "Toque leve" : f < .62 ? "Toque firme" : "Toque forte";
  const h = $("#t1"); h.textContent = "Combinado."; h.classList.remove("bate"); void h.offsetWidth; h.classList.add("bate"); texto();
  if (calmo) return;
  riscos = 1; vn = -(260 + 900 * f); vs = 200 + 700 * f;
  const px = xn + F, py = cv.height / escala / 2 - 14;
  for (let i = 0; i < 16 + 40 * f; i++) { const a = Math.random() * 6.28, p = (120 + Math.random() * 560) * (.5 + f); graos.push({ x: px, y: py + (Math.random() - .5) * F * .5, vx: Math.cos(a) * p * .6, vy: Math.sin(a) * p - 120, a, w: (Math.random() - .5) * 14, r: 2 + Math.random() * F * .018, t: .5 + Math.random() * .5, c: i % 2 ? "#fff" : "#0b0909" }); }
  if (navigator.vibrate) navigator.vibrate(20 + 40 * f);
}
function quadro(t) {
  let dt = Math.min(.032, (t - antes) / 1000 || .016); antes = t;
  for (let n = 0; n < 4; n++) passo(dt / 4);
  riscos = Math.max(0, riscos - dt / .38); yk = riscos * Math.sin(riscos * 26) * 5;
  graos = graos.filter(g => { g.t -= dt; g.vy += 1100 * dt; g.x += g.vx * dt; g.y += g.vy * dt; g.a += g.w * dt; return g.t > 0; });
  pintar();
  rodando = preso || indo || graos.length || riscos || Math.abs(vs) + Math.abs(vn) > 2 || Math.abs(xs - casaS) + Math.abs(xn - casaN) > .5;
  if (rodando) requestAnimationFrame(quadro);
}
function passo(dt) {
  const alvoN = preso || indo ? casaN + (W * .5 - meio) * .7 : casaN; // o nosso punho também vem
  vn += ((alvoN - xn) * 260 - vn * 17) * dt; xn += vn * dt;
  if (preso) { const alvo = Math.max(casaN - F * .12 + F, Math.min(casaS + 20, preso.alvo)); const v = (alvo - xs) * 38; vs += (v - vs) * Math.min(1, dt * 60); }
  else if (indo) vs -= 9000 * dt;
  else vs += ((casaS - xs) * 90 - vs * 13) * dt;
  xs += vs * dt;
  if (xs <= xn + F) { // encontro
    const v = vn - vs; xs = xn + F;
    if (!encostado && v > 25) { encostado = true; indo = false; toque(v); if (preso) preso.alvo = Math.max(preso.alvo, xn + F); xs = xn + F + .5; }
    else if (vs < vn) vs = vn = (vs + vn) / 2;
  } else if (xs > xn + F + Math.min(24, F * .12)) encostado = false;
}
const rodar = () => { if (!rodando) { rodando = true; antes = performance.now(); requestAnimationFrame(quadro); } };
sua.addEventListener("pointerdown", e => { if (e.button || calmo) return; sua.setPointerCapture(e.pointerId); indo = false; preso = { id: e.pointerId, x0: e.clientX, xs0: xs, alvo: xs, andou: 0 }; solto = false; rodar(); });
sua.addEventListener("pointermove", e => { if (!preso || e.pointerId != preso.id) return; const d = e.clientX - preso.x0; preso.andou = Math.max(preso.andou, Math.abs(d)); preso.alvo = preso.xs0 + d; });
const largar = () => { if (preso) { solto = preso.andou > 6; preso = null; rodar(); } };
["pointerup", "pointercancel", "lostpointercapture"].forEach(n => sua.addEventListener(n, largar));
// toque simples ou teclado: o punho vai sozinho
sua.addEventListener("click", () => { if (solto) { solto = false; return; } if (calmo) return toque(900); if (!indo) { indo = true; encostado = false; rodar(); } });
$$(".lutas input").forEach(i => i.addEventListener("change", texto));
addEventListener("resize", medir); medir(); texto();
