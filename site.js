/* =========================================================
   CONFIGURAÇÃO DO CLIENTE — tudo que muda de um site para outro
   ========================================================= */
const CONFIG = {
  whatsapp: "5518996686397",          // (18) 99668-6397
  instagram: "alineribeiro_esteticista",
  endereco: "",                       // ex.: "Rua X, 123 — Bairro, Araçatuba/SP"
  horario: "",                        // ex.: "Seg. a sex., 9h às 19h · Sáb., 9h às 13h"
  mapaEmbed: ""                       // src do iframe "Incorporar mapa" do Google Maps
};

/* FOTOS: preencha "src" com o caminho da foto real (ex.: "hero.jpg").
   Só fotos da Aline e do espaço, com autorização. Sem banco de imagens.
   Enquanto "src" estiver vazio, a moldura mostra uma arte suave. */
const FOTOS = {
  logo:     { src:"", alt:"" },
  avatar:   { src:"avatar.jpg", alt:"" },   // recorte da foto de perfil do Instagram
  hero:     { src:"hero.jpg", alt:"Aline Ribeiro, esteticista em Araçatuba", pos:"center 20%", dica:"Retrato vertical da Aline (post fixado, blazer bege, fundo claro)" },
  heroMini: { src:"", alt:"Detalhe de atendimento", dica:"Detalhe de mãos em atendimento" },
  sobre:    { src:"sobre.jpg", alt:"Retrato de Aline Ribeiro", pos:"center 20%", dica:"Retrato profissional em alta resolução" },
  sobre2:   { src:"atendimento-led.jpg", alt:"Atendimento com LED terapia", dica:"Aline atendendo (reel da sala com luz dourada)" },
  gestante: { src:"", alt:"Atendimento para gestantes", dica:"Foto real de atendimento a gestante, com autorização" },
  espaco1:  { src:"", alt:"Sala de atendimento", dica:"Sala completa (prateleiras com luz dourada)" },
  espaco2:  { src:"", alt:"Produtos e prateleiras do espaço", dica:"Detalhe: produtos e prateleiras" },
  espaco3:  { src:"atendimento-led.jpg", alt:"Equipamento de LED em uso", dica:"Equipamento em uso" },
  espaco4:  { src:"", alt:"Maca preparada para atendimento", dica:"Maca preparada" },
  espaco5:  { src:"", alt:"Entrada do espaço", dica:"Fachada ou entrada" }
};

/* TRATAMENTOS — lista identificada no Instagram.
   Textos descrevem o procedimento de forma geral, sem prometer resultado.
   REVISAR COM A ALINE: indicações, etapas, duração e cuidados de cada um. */
const TRATAMENTOS = [
  { id:"limpeza-de-pele", cat:"facial", nome:"Limpeza de pele", dica:"Story “Limpeza de pele” (vapor)", foto:"limpeza-de-pele.jpg", pos:"88% center",
    resumo:"Higienização profunda, esfoliação e extração, com produtos escolhidos para o seu tipo de pele.",
    paraQuem:["Pele com cravos, oleosidade ou poros obstruídos","Quem quer incluir um cuidado periódico na rotina","Preparo da pele antes de outros tratamentos"],
    sessao:"Começa com a análise da pele, segue com higienização, esfoliação, emoliência e extração. Finaliza com máscara calmante, hidratação e protetor solar.",
    cuidados:["Evitar maquiagem nas primeiras horas","Usar protetor solar diariamente","Não manipular a pele nos dias seguintes"] },
  { id:"microagulhamento", cat:"facial", nome:"Microagulhamento", dica:"Reel com a caneta de microagulhamento",
    resumo:"Microperfurações controladas que estimulam os processos naturais de renovação da pele.",
    paraQuem:["Textura irregular e marcas na pele","Linhas finas e viço da pele","Indicação sempre confirmada na avaliação"],
    sessao:"A pele é higienizada e preparada. As microperfurações são feitas com equipamento próprio e, ao final, são aplicados ativos calmantes.",
    cuidados:["Vermelhidão passageira é comum nas primeiras horas","Proteção solar rigorosa e evitar sol direto","Seguir as orientações de produtos para casa"] },
  { id:"peeling", cat:"facial", nome:"Peeling", dica:"Foto de aplicação do peeling",
    resumo:"Renovação da pele com ativos indicados para cada caso. Nem todo peeling causa descamação visível.",
    paraQuem:["Manchas, oleosidade ou pele sem viço","Quem busca renovação gradual da pele","O tipo de peeling é definido na avaliação"],
    sessao:"Após a higienização, o ativo é aplicado pelo tempo indicado para a sua pele e depois neutralizado ou removido, conforme o protocolo.",
    cuidados:["Não arrancar a pele caso descame","Hidratação e protetor solar todos os dias","Evitar outros ácidos até liberação"] },
  { id:"ultrassom-microfocado", cat:"tecnologias", nome:"Ultrassom microfocado", dica:"Reel “Três indicações de ultrassom microfocado”",
    resumo:"Tecnologia que atua em camadas mais profundas da pele, sem cortes.",
    paraQuem:["Flacidez de face e pescoço","Quem prefere um procedimento sem cortes","Indicação e áreas definidas na avaliação"],
    sessao:"A área é mapeada, recebe gel e o aparelho é aplicado em linhas. Pode haver sensação de calor ou leve desconforto durante a aplicação.",
    cuidados:["Em geral, a rotina é retomada no mesmo dia","A resposta da pele é gradual e varia de pessoa para pessoa","Seguir as orientações recebidas no atendimento"] },
  { id:"led-terapia", cat:"tecnologias", nome:"LED terapia", dica:"Story “Limpeza de pele” (LED azul)", foto:"atendimento-led.jpg",
    resumo:"Luz de LED aplicada sobre a pele, sem dor e sem cortes, muitas vezes como complemento de outros cuidados.",
    paraQuem:["Acne inflamatória leve a moderada","Pele oleosa e acneica","Regeneração da pele"],
    sessao:"Com a pele limpa e os olhos protegidos, a luz é posicionada sobre a área tratada por alguns minutos. É um momento tranquilo.",
    cuidados:["Manter a rotina de cuidados indicada","Usar protetor solar diariamente","Seguir as orientações recebidas no atendimento"] },
  { id:"laser", cat:"tecnologias", nome:"Laser", dica:"Destaque “Laser Pisom” — confirmar o nome",
    resumo:"Tratamento com tecnologia a laser. Indicação e protocolo definidos na avaliação.",
    paraQuem:["Indicações variam conforme o protocolo","Avaliação prévia obrigatória","Confirmar com a Aline as indicações do equipamento"],
    sessao:"A pele é preparada e protegida, e o laser é aplicado conforme o protocolo escolhido para o seu caso.",
    cuidados:["Proteção solar rigorosa","Evitar exposição ao sol nos dias seguintes","Seguir as orientações recebidas no atendimento"] },
  { id:"drenagem", cat:"corporal", nome:"Drenagem", dica:"Destaque “Drenagem”",
    resumo:"Técnica manual de movimentos suaves e ritmados, voltada ao cuidado do corpo.",
    paraQuem:["Sensação de inchaço e peso nas pernas","Quem busca leveza e bem-estar","Gestantes, com avaliação e liberação"],
    sessao:"Com pressão leve e movimentos ritmados, a drenagem segue um sentido definido no corpo. É um atendimento tranquilo e relaxante.",
    cuidados:["Beber água ao longo do dia","Manter a regularidade das sessões indicadas","Conversar sobre a frequência ideal para você"] },
  { id:"massagens", cat:"bem-estar", nome:"Massagens", dica:"Reel da massagem nas costas",
    resumo:"Um momento para desacelerar, aliviar as tensões e cuidar de você.",
    paraQuem:["Tensão muscular e cansaço do dia a dia","Quem quer uma pausa só para si","Presente para alguém especial"],
    sessao:"Em ambiente tranquilo, a massagem é feita com pressão ajustada ao seu conforto, com foco nas áreas de maior tensão.",
    cuidados:["Hidratar-se após a sessão","Evitar esforço intenso logo em seguida","Contar como se sentiu para ajustar as próximas"] }
];

/* DEPOIMENTOS: só reais e autorizados. Ex.: { texto:"...", nome:"Maria S.", origem:"Google" } */
const DEPOIMENTOS = [];

/* ========================================================= */
const $ = (s, el=document) => el.querySelector(s);
const $$ = (s, el=document) => [...el.querySelectorAll(s)];
const phone = String(CONFIG.whatsapp).replace(/\D/g, "");
const igUrl = `https://www.instagram.com/${CONFIG.instagram}/`;
const catLabel = { facial:"Facial", corporal:"Corporal", "bem-estar":"Bem-estar", tecnologias:"Tecnologias" };
const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const waLink = msg => `https://wa.me/${phone}?text=${encodeURIComponent(msg)}`;
const MSG_PADRAO = "Olá, Aline! Gostaria de saber mais sobre seus tratamentos e agendar uma avaliação.";
const WA_ICON = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Z"/></svg>';

/* Arte de moldura: ramo botânico em traço fino + arco */
const ART = [
  `<svg class="art" viewBox="0 0 300 400" preserveAspectRatio="xMidYMid slice" fill="none" stroke="currentColor" stroke-width="1.1" aria-hidden="true">
    <path d="M60 400V190a90 90 0 0 1 180 0v210" opacity=".55"/>
    <path d="M150 360c4-60-10-120 10-200"/><path d="M152 300c-30-4-48-24-52-44 24 0 46 18 52 44Z"/><path d="M154 250c28-6 44-28 46-48-24 2-42 22-46 48Z"/>
    <path d="M156 205c-24-6-38-24-40-42 20 2 36 18 40 42Z"/><path d="M158 168c20-8 30-24 30-40-18 4-28 20-30 40Z"/><circle cx="160" cy="150" r="3"/></svg>`,
  `<svg class="art" viewBox="0 0 300 400" preserveAspectRatio="xMidYMid slice" fill="none" stroke="currentColor" stroke-width="1.1" aria-hidden="true">
    <circle cx="150" cy="200" r="110" opacity=".45"/><circle cx="150" cy="200" r="70" opacity=".3"/>
    <path d="M90 300c30-40 50-90 60-170"/><path d="M118 250c-26 6-48-4-58-20 22-8 46 0 58 20Z"/><path d="M132 205c-4-26 8-46 26-54 6 22-6 44-26 54Z"/>
    <path d="M142 165c-22-2-36-16-40-32 20-2 36 12 40 32Z"/></svg>`,
  `<svg class="art" viewBox="0 0 300 400" preserveAspectRatio="xMidYMid slice" fill="none" stroke="currentColor" stroke-width="1.1" aria-hidden="true">
    <path d="M40 330c60-10 160-10 220 0" opacity=".5"/><path d="M70 300c40-8 120-8 160 0" opacity=".35"/>
    <path d="M150 330c-2-50 6-100 30-150"/><path d="M160 270c26-14 50-8 62 6-22 14-48 10-62-6Z"/><path d="M168 225c-26-10-36-32-32-50 22 6 34 28 32 50Z"/>
    <path d="M178 190c22-12 42-8 52 4-18 12-40 10-52-4Z"/></svg>`
];
const SPRIG = `<svg viewBox="0 0 120 220" fill="none" stroke="currentColor" stroke-width="1.2" aria-hidden="true">
  <path d="M60 218C58 160 66 100 92 20"/><path d="M62 180c-26-2-44-18-48-36 22-2 42 14 48 36Z"/><path d="M66 140c24-6 38-24 40-42-22 2-38 20-40 42Z"/>
  <path d="M72 104c-22-6-34-22-36-38 20 2 34 16 36 38Z"/><path d="M80 70c18-8 26-22 26-36-16 4-24 18-26 36Z"/></svg>`;

/* Toast */
const toastEl = $("#toast"); let toastTimer;
function toast(msg){
  if (!toastEl) return;
  toastEl.textContent = msg; toastEl.classList.add("show");
  clearTimeout(toastTimer); toastTimer = setTimeout(() => toastEl.classList.remove("show"), 3800);
}
function openWhatsApp(msg){
  if (!phone) { toast("Demonstração: o WhatsApp será ativado com o número confirmado da Aline."); return; }
  window.open(waLink(msg), "_blank", "noopener");
}

/* Fotos: arte enquanto não há foto; nota com a descrição (só ?notas=1) */
function preparePhoto(el, key, data, i){
  if (el.classList.contains("logo-mark") || el.classList.contains("avatar")) {
    if (data && data.src) { const img = new Image(); img.src = data.src; img.alt = data.alt || ""; el.textContent = ""; el.appendChild(img); }
    return;
  }
  if (!el.querySelector(".art")) el.insertAdjacentHTML("afterbegin", ART[(el.dataset.art ?? i) % ART.length]);
  const dica = (data && data.dica) || el.dataset.dica;
  if (dica && !el.querySelector(".photo-ph")) el.insertAdjacentHTML("beforeend", `<figcaption class="photo-ph"><b>FOTO REAL:</b> ${esc(dica)}</figcaption>`);
  if (!data || !data.src) return;
  const img = new Image();
  img.src = data.src; img.alt = data.alt || ""; img.decoding = "async";
  img.loading = "eager";
  if (data.pos) el.style.setProperty("--pos", data.pos);
  el.appendChild(img); el.classList.add("has-img");
}

/* ---------- Página: Início — lista editorial de tratamentos ---------- */
const tList = $("#t-list");
if (tList) {
  tList.innerHTML = TRATAMENTOS.map((t, i) => `
    <li class="t-item reveal" style="--d:${i*0.05}s">
      <a href="tratamentos.html#${t.id}" data-i="${i}">
        <span class="idx">${String(i+1).padStart(2,"0")}</span>
        <h3>${esc(t.nome)}</h3>
        <span class="cat">${catLabel[t.cat]}<i aria-hidden="true">→</i></span>
      </a>
    </li>`).join("");
  const fl = document.createElement("div");
  fl.className = "t-float"; fl.setAttribute("aria-hidden","true");
  fl.innerHTML = `<figure class="photo"></figure><span class="label"></span>`;
  document.body.appendChild(fl);
  const flPhoto = $(".photo", fl), flLabel = $(".label", fl);
  let tx = 0, ty = 0, cx = 0, cy = 0, raf;
  const loop = () => { cx += (tx - cx) * .15; cy += (ty - cy) * .15; fl.style.left = cx + "px"; fl.style.top = cy + "px"; raf = requestAnimationFrame(loop); };
  $$("a", tList).forEach(a => {
    a.addEventListener("mouseenter", e => {
      const t = TRATAMENTOS[a.dataset.i];
      flPhoto.innerHTML = ""; flPhoto.className = "photo"; flPhoto.dataset.art = a.dataset.i;
      preparePhoto(flPhoto, "trat", { src:t.foto, alt:t.nome, pos:t.pos }, +a.dataset.i);
      flLabel.textContent = t.nome;
      tx = cx = e.clientX + 150; ty = cy = e.clientY;
      fl.classList.add("on"); cancelAnimationFrame(raf); loop();
    });
    a.addEventListener("mousemove", e => { tx = e.clientX + 150; ty = e.clientY; });
    a.addEventListener("mouseleave", () => { fl.classList.remove("on"); cancelAnimationFrame(raf); });
  });
}

/* ---------- Página: Tratamentos — blocos detalhados + filtro ---------- */
const treatWrap = $("#treat-list");
if (treatWrap) {
  treatWrap.innerHTML = TRATAMENTOS.map((t, i) => `
    <article class="treat" id="${t.id}" data-cat="${t.cat}" aria-labelledby="h-${t.id}">
      <div class="treat-media">
        <figure class="photo reveal-img arch" data-art="${i}" data-dica="${esc(t.dica)}"></figure>
        <span class="tag">${catLabel[t.cat]}</span>
      </div>
      <div class="treat-body reveal">
        <span class="idx">${String(i+1).padStart(2,"0")} / ${String(TRATAMENTOS.length).padStart(2,"0")}</span>
        <h2 id="h-${t.id}">${esc(t.nome)}</h2>
        <p class="lead">${esc(t.resumo)}</p>
        <div class="facts">
          <div><b>Duração</b><span class="${t.duracao ? "" : "ph"}">${esc(t.duracao || "a confirmar")}</span></div>
          <div><b>Sessões</b><span>${esc(t.sessoes || "definidas na avaliação")}</span></div>
          <div><b>Avaliação</b><span>sempre antes</span></div>
        </div>
        <div class="acc">
          <details open><summary>Para quem é indicado</summary><div class="acc-body"><ul>${t.paraQuem.map(x => `<li>${esc(x)}</li>`).join("")}</ul></div></details>
          <details><summary>Como é a sessão</summary><div class="acc-body"><p>${esc(t.sessao)}</p></div></details>
          <details><summary>Cuidados depois</summary><div class="acc-body"><ul>${t.cuidados.map(x => `<li>${esc(x)}</li>`).join("")}</ul></div></details>
          <details><summary>Contraindicações</summary><div class="acc-body"><p>Na avaliação, a Aline verifica se há alguma contraindicação para o seu caso, como gestação, uso de medicamentos ou alterações na pele. Conte tudo sobre a sua saúde nesse momento.</p></div></details>
        </div>
        <div class="cta-row">
          <a class="btn btn-primary js-wa" href="contato.html" data-msg="${esc(`Olá, Aline! Gostaria de saber mais sobre ${t.nome} e agendar uma avaliação.`)}">${WA_ICON} Agendar ${esc(t.nome.toLowerCase())}</a>
        </div>
      </div>
    </article>`).join("");

  const tabs = $$(".tab");
  function selectTab(tab){
    tabs.forEach(t => { const on = t === tab; t.setAttribute("aria-selected", on); t.tabIndex = on ? 0 : -1; });
    const f = tab.dataset.filter;
    $$(".treat", treatWrap).forEach(c => c.hidden = !(f === "todos" || c.dataset.cat === f));
    $$(".treat:not([hidden]) .reveal, .treat:not([hidden]) .reveal-img", treatWrap).forEach(el => el.classList.add("in"));
  }
  tabs.forEach((tab, i) => {
    tab.addEventListener("click", () => selectTab(tab));
    tab.addEventListener("keydown", e => {
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
      const next = tabs[(i + (e.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length];
      next.focus(); selectTab(next);
    });
  });
}

/* Opções do formulário */
const selInt = $("#sel-interesse");
if (selInt) {
  TRATAMENTOS.forEach(t => { const o = document.createElement("option"); o.textContent = t.nome; selInt.appendChild(o); });
  const pre = new URLSearchParams(location.search).get("t");
  const found = TRATAMENTOS.find(t => t.id === pre);
  if (found) selInt.value = found.nome;
}

/* Fotos fixas da página + molduras dos tratamentos */
$$("[data-foto]").forEach((el, i) => preparePhoto(el, el.dataset.foto, FOTOS[el.dataset.foto], i));
$$(".treat .photo").forEach((el, i) => preparePhoto(el, "trat", { src:TRATAMENTOS[i].foto, alt:TRATAMENTOS[i].nome, pos:TRATAMENTOS[i].pos }, i));
$$("[data-sprig]").forEach(el => el.innerHTML = SPRIG);

/* Botões de WhatsApp */
$$(".js-wa").forEach(a => {
  const msg = a.dataset.msg || MSG_PADRAO;
  if (phone) { a.href = waLink(msg); a.target = "_blank"; a.rel = "noopener"; }
  else a.addEventListener("click", e => { e.preventDefault(); openWhatsApp(msg); });
});
$$(".js-ig").forEach(a => a.href = igUrl);

/* Endereço, horário e mapa */
["endereco","horario"].forEach(k => {
  if (!CONFIG[k]) return;
  $$(`[data-config="${k}"]`).forEach(el => { el.textContent = CONFIG[k]; el.classList.remove("ph"); });
});
const mapa = $("#mapa");
if (mapa && CONFIG.mapaEmbed) {
  mapa.innerHTML = `<iframe src="${esc(CONFIG.mapaEmbed)}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" title="Mapa: localização do espaço"></iframe>`;
  mapa.style.border = "0"; mapa.style.padding = "0";
}

/* Depoimentos reais; senão, convite para o destaque "Clientes" do Instagram */
const dep = $("#depoimentos-area");
if (dep) {
  dep.innerHTML = DEPOIMENTOS.length
    ? `<div class="quotes">${DEPOIMENTOS.map((d, i) => `<blockquote class="quote reveal" style="--d:${i*.1}s"><p>${esc(d.texto)}</p><footer>${esc(d.nome)}${d.origem ? " · " + esc(d.origem) : ""}</footer></blockquote>`).join("")}</div>`
    : `<div class="ig-card reveal">
        <div class="ig-ring" aria-hidden="true"><span>Clientes<br>♡</span></div>
        <div><h3>Experiências reais, contadas pelas clientes</h3><p>Veja os relatos reunidos no destaque “Clientes” do Instagram da Aline.</p></div>
        <a class="btn btn-primary" href="${igUrl}" target="_blank" rel="noopener">Ver no Instagram</a>
      </div>`;
}

/* Formulário → WhatsApp */
const form = $("#form-contato");
if (form) {
  const nome = form.nome, erro = $("#erro-nome");
  nome.addEventListener("input", () => { nome.removeAttribute("aria-invalid"); erro.classList.remove("show"); });
  form.addEventListener("submit", e => {
    e.preventDefault();
    if (!nome.value.trim()) { nome.setAttribute("aria-invalid","true"); erro.classList.add("show"); nome.focus(); return; }
    const periodo = form.periodo.value;
    const linhas = [
      `Olá, Aline! Meu nome é ${nome.value.trim()}.`,
      `Interesse: ${form.interesse.value || "avaliação"}.`,
      form.gestante && form.gestante.checked ? "Estou gestante." : "",
      `Melhor período para retorno: ${periodo}.`,
      form.msg.value.trim() ? `Mensagem: ${form.msg.value.trim()}` : ""
    ].filter(Boolean);
    openWhatsApp(linhas.join("\n"));
  });
}

/* Menu mobile */
const menuBtn = $(".menu-btn"), nav = $("#nav");
function setMenu(open){
  nav.classList.toggle("open", open);
  menuBtn.setAttribute("aria-expanded", open);
  menuBtn.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
  document.body.style.overflow = open ? "hidden" : "";
}
menuBtn.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
$$("a", nav).forEach(a => a.addEventListener("click", () => setMenu(false)));
document.addEventListener("keydown", e => { if (e.key === "Escape" && nav.classList.contains("open")) { setMenu(false); menuBtn.focus(); } });

/* Header: fundo ao rolar, esconde ao descer e volta ao subir */
const header = $("#topo"); let lastY = 0;
const onScroll = () => {
  const y = window.scrollY;
  header.classList.toggle("scrolled", y > 10);
  header.classList.toggle("hide", y > 400 && y > lastY && !nav.classList.contains("open"));
  lastY = y;
};
window.addEventListener("scroll", onScroll, { passive:true }); onScroll();

/* Títulos com linhas que sobem */
$$(".split").forEach(el => {
  el.innerHTML = el.innerHTML.split(/<br\s*\/?>/i).map((l, i) => `<span class="split-line"><span style="--d:${i*.12}s">${l}</span></span>`).join("");
});
/* Traços SVG desenhados */
$$(".draw path").forEach(p => { try { p.style.setProperty("--len", Math.ceil(p.getTotalLength())); } catch(e){} });

/* Barra fixa no celular */
const mbar = $("#mbar"), mbarBtn = mbar && $(".btn", mbar);
const mobileMQ = window.matchMedia("(max-width: 760px)");
function setMbar(show){
  mbar.classList.toggle("show", show);
  mbar.setAttribute("aria-hidden", show ? "false" : "true");
  mbar.inert = !show; mbarBtn.tabIndex = show ? 0 : -1;
}
if ("IntersectionObserver" in window) {
  const heroCta = $("#hero-cta"), endCta = $("[data-end-cta]");
  const state = { hero: !!heroCta, end:false };
  const update = () => setMbar(mobileMQ.matches && !state.hero && !state.end && window.scrollY > 200);
  mobileMQ.addEventListener ? mobileMQ.addEventListener("change", update) : mobileMQ.addListener(update);
  window.addEventListener("scroll", update, { passive:true });
  if (heroCta) new IntersectionObserver(([e]) => { state.hero = e.isIntersecting; update(); }).observe(heroCta);
  if (endCta) new IntersectionObserver(([e]) => { state.end = e.isIntersecting; update(); }, { threshold:.1 }).observe(endCta);

  const io = new IntersectionObserver(entries => entries.forEach(en => {
    if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
  }), { rootMargin:"0px 0px -10% 0px" });
  $$(".reveal, .reveal-img, .split, .draw").forEach(el => io.observe(el));
} else {
  $$(".reveal, .reveal-img, .split, .draw").forEach(el => el.classList.add("in"));
}

/* Âncora vinda de outra página (tratamentos.html#microagulhamento) */
if (location.hash && treatWrap) {
  const target = document.getElementById(location.hash.slice(1));
  if (target) setTimeout(() => target.scrollIntoView({ behavior:"auto" }), 60);
}

/* Notas internas: só com ?notas=1 */
if (new URLSearchParams(location.search).get("notas") === "1") {
  document.body.classList.add("notes-enabled", "show-notes");
  const nt = $("#notes-toggle");
  nt.addEventListener("click", () => {
    const on = document.body.classList.toggle("show-notes");
    nt.textContent = on ? "Ocultar notas" : "Mostrar notas";
  });
  /* mantém o modo notas ao navegar entre páginas */
  $$('a[href$=".html"], a[href*=".html#"], a[href*=".html?"]').forEach(a => {
    const u = new URL(a.getAttribute("href"), location.href);
    if (u.origin === location.origin) { u.searchParams.set("notas","1"); a.href = u.pathname.split("/").pop() + u.search + u.hash; }
  });
}

$$("[data-ano]").forEach(el => el.textContent = new Date().getFullYear());
