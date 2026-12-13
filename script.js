/* =========================================================
   Myl Sites — CONFIGURAÇÃO
   Edite só este bloco para trocar preço, contatos e textos.
   Campos ainda entre colchetes [ ] são considerados "não preenchidos".
   ========================================================= */
const CONFIG = {
  // Preços (só o número, sem "R$")
  preco: "497",
  precoLancamento: "397",
  vagasLancamento: "3",
  ofertaAtiva: true, // false esconde o quadro da oferta de lançamento

  // Plano opcional "Eu cuido de tudo" (inclui a renovação do domínio)
  taxaAnual: "197",
  ajustesAno: "4",

  // Textos que você ainda vai definir
  prazo: "Até 7 dias úteis depois de receber todas as informações e fotos.",
  pagamento: "50% para começar e 50% quando o site estiver aprovado, antes de ir para o ar. Aceito Pix, boleto e cartão (por link de pagamento do Mercado Pago).",
  // Domínio e hospedagem: texto curto (quadro de preço) e texto completo (perguntas frequentes)
  dominioHospedagem: "Hospedagem sem custo. O domínio fica no seu nome.",
  dominioHospedagemDetalhe: "A hospedagem não tem custo. O domínio (o endereço, como seusalao.com.br) é registrado no seu nome, no Registro.br, e custa R$ 40 por ano. Eu te ajudo a registrar e deixo tudo configurado. Se preferir não se preocupar com isso, veja o plano opcional \"Eu cuido de tudo\".",

  // Contatos
  whatsapp: "5511927341564", // DDI + DDD + número, só dígitos. Deixe "" para desligar o WhatsApp.
  whatsappMensagem: "Olá! Vi o site da Myl Sites e quero saber mais sobre um site para o meu negócio.",
  email: "[E-MAIL]",         // ex.: "contato@mylsites.com.br"
  emailAssunto: "Quero um site para o meu negócio",
  instagram: "[@USUARIO]",   // ex.: "@mylsites"
};

/* =========================================================
   Daqui para baixo não precisa mexer.
   ========================================================= */
(function () {
  "use strict";

  const preenchido = (v) => typeof v === "string" && v.trim() !== "" && !/^\[.*\]$/.test(v.trim());
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  // Textos com data-config="chave"
  $$("[data-config]").forEach((el) => {
    const valor = CONFIG[el.dataset.config];
    if (valor !== undefined && valor !== null) el.textContent = String(valor);
  });

  // Oferta de lançamento
  if (!CONFIG.ofertaAtiva) $$("[data-oferta]").forEach((el) => el.remove());

  // WhatsApp
  const numero = String(CONFIG.whatsapp || "").replace(/\D/g, "");
  const temWhats = numero.length >= 12;
  const linkWhats = temWhats
    ? "https://wa.me/" + numero + "?text=" + encodeURIComponent(CONFIG.whatsappMensagem || "")
    : null;

  $$("[data-whatsapp]").forEach((el) => {
    if (temWhats) {
      el.href = linkWhats;
      el.target = "_blank";
      el.rel = "noopener";
      el.hidden = false;
    } else if (el.closest(".contato__botoes") || el.classList.contains("whats-flutuante")) {
      el.remove(); // sem WhatsApp: some o botão
    } else {
      el.href = "#contato"; // botões "Quero meu site" levam para a seção de contato
      el.removeAttribute("target");
    }
  });

  // E-mail
  $$("[data-email]").forEach((el) => {
    if (preenchido(CONFIG.email)) {
      el.href = "mailto:" + CONFIG.email.trim() + "?subject=" + encodeURIComponent(CONFIG.emailAssunto || "");
    } else {
      el.remove();
    }
  });

  // Instagram
  $$("[data-instagram]").forEach((el) => {
    if (preenchido(CONFIG.instagram)) {
      const usuario = CONFIG.instagram.trim().replace(/^@/, "");
      el.href = "https://www.instagram.com/" + encodeURIComponent(usuario) + "/";
    } else {
      el.remove();
    }
  });

  // Ano no rodapé
  $$("[data-ano]").forEach((el) => (el.textContent = new Date().getFullYear()));

  // Sombra no topo ao rolar
  const topo = document.querySelector(".topo");
  const aoRolar = () => topo && topo.classList.toggle("is-rolado", window.scrollY > 8);
  window.addEventListener("scroll", aoRolar, { passive: true });
  aoRolar();

  // Esconde o WhatsApp flutuante quando o botão de contato ou o rodapé estão na tela
  const flutuante = document.querySelector(".whats-flutuante");
  const alvos = [document.querySelector(".contato__botoes"), document.querySelector(".rodape")].filter(Boolean);
  if (flutuante && alvos.length && "IntersectionObserver" in window) {
    const visiveis = new Set();
    const observador = new IntersectionObserver((entradas) => {
      entradas.forEach((e) => (e.isIntersecting ? visiveis.add(e.target) : visiveis.delete(e.target)));
      flutuante.classList.toggle("is-oculto", visiveis.size > 0);
    });
    alvos.forEach((alvo) => observador.observe(alvo));
  }

  // Abre uma pergunta do FAQ por vez
  const perguntas = $$(".faq details");
  perguntas.forEach((d) => {
    d.addEventListener("toggle", () => {
      if (d.open) perguntas.forEach((o) => { if (o !== d) o.open = false; });
    });
  });
})();
