// script.js - Interatividade para o site INOVA TEC

// --- CONFIGURAÇÕES (substitua pelos seus links/número) ---
// Você pode informar um número (ex: 5511999998888) OU um link completo (ex: https://w.app/svxkdn)
const WHATSAPP_CONTACT = "https://w.app/svxkdn"; // substituído pelo link que você enviou
const INSTAGRAM_URL = "https://www.instagram.com/inovatec.treinamentos1?igsh=ODB5eWlpZ3VleXkz";
const YOUTUBE_URL = "https://youtube.com/";
// ---------------------------------------------------------

// Tema (claro / escuro)
const THEME_KEY = 'inovatec_theme'; // 'dark' or 'light'
const themeToggle = document.getElementById('theme-toggle');

function applyTheme(theme){
  document.documentElement.setAttribute('data-theme', theme);
  if(themeToggle){
    const pressed = theme === 'dark' ? 'true' : 'false';
    themeToggle.setAttribute('aria-pressed', pressed);
    themeToggle.textContent = theme === 'dark' ? 'Tema: Escuro' : 'Tema: Claro';
  }
}

function initTheme(){
  // 1) tentar carregar do localStorage
  let saved = null;
  try{ saved = localStorage.getItem(THEME_KEY); } catch(e){}
  if(saved === 'dark' || saved === 'light'){
    applyTheme(saved);
    return;
  }
  // 2) fallback para preferência do sistema
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  applyTheme(prefersDark ? 'dark' : 'light');
}

if(themeToggle){
  themeToggle.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme') || 'dark';
    const next = current === 'dark' ? 'light' : 'dark';
    try{ localStorage.setItem(THEME_KEY, next); } catch(e){}
    applyTheme(next);
  });
}

// inicializar tema antes de qualquer outra interação
initTheme();

// Paleta de cores removida — UI simplificada (sem seletor de paleta)

const pages = document.querySelectorAll('.page');
const navButtons = document.querySelectorAll('.nav-btn');

function showPage(id){
  pages.forEach(p => {
    if(p.id === id){
      p.setAttribute('aria-hidden','false');
    } else {
      p.setAttribute('aria-hidden','true');
    }
  });
}

// Inicial: mostrar seção Contatos
showPage('contatos');

navButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    const target = btn.dataset.target;
    showPage(target);
    // scrollear ao topo da main
    window.scrollTo({top:0,behavior:'smooth'});
  });
});

// Links de contato (abrir em nova aba)
const whatsappLink = document.getElementById('whatsapp-link');
const instagramLink = document.getElementById('instagram-link');
const youtubeLink = document.getElementById('youtube-link');

function makeWhatsAppUrl(number, text=""){
  // Deprecated wrapper (mantido por compatibilidade)
  return buildWhatsAppUrl(number, text);
}

function buildWhatsAppUrl(contact, text = ""){
  // contact pode ser um número (ex: 5511999998888) ou um link completo (https://...)
  if(!contact) return '#';
  const hasProto = /^https?:\/\//i.test(contact);
  if(hasProto){
    // já é um link (por exemplo https://w.app/...), então apenas anexa ?text= ou &text=
    if(!text) return contact;
    const sep = contact.includes('?') ? '&' : '?';
    return `${contact}${sep}text=${encodeURIComponent(text)}`;
  }
  // caso seja só número
  const base = `https://wa.me/${contact}`;
  if(!text) return base;
  return `${base}?text=${encodeURIComponent(text)}`;
}

whatsappLink.href = buildWhatsAppUrl(WHATSAPP_CONTACT);
instagramLink.href = INSTAGRAM_URL;
youtubeLink.href = YOUTUBE_URL;

// Serviços -> abrir WhatsApp com mensagem pré preenchida
const serviceButtons = document.querySelectorAll('.service-btn');
serviceButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    const service = btn.dataset.service;
    const message = `Olá, gostaria de um orçamento para: ${service}. Podemos combinar detalhes e valores?`;
    const url = buildWhatsAppUrl(WHATSAPP_CONTACT, message);
    window.open(url, '_blank');
  });
});

// Avaliações -> persistir em localStorage
const REVIEW_KEY = 'inovatec_reviews_v1';
const reviewForm = document.getElementById('review-form');
const reviewText = document.getElementById('review-text');
const reviewsList = document.getElementById('reviews-list');
const clearBtn = document.getElementById('clear-reviews');

function loadReviews(){
  try{
    const raw = localStorage.getItem(REVIEW_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch(e){
    console.error('Erro carregando avaliações', e);
    return [];
  }
}

function saveReviews(arr){
  localStorage.setItem(REVIEW_KEY, JSON.stringify(arr));
}

function renderReviews(){
  const items = loadReviews();
  reviewsList.innerHTML = '';
  if(items.length === 0){
    reviewsList.innerHTML = '<li>Nenhuma avaliação ainda.</li>';
    return;
  }
  items.slice().reverse().forEach(it => {
    const li = document.createElement('li');
    const time = new Date(it.ts).toLocaleString();
    li.innerHTML = `<div class="review-text">${escapeHtml(it.text)}</div><div class="review-meta">${time}</div>`;
    reviewsList.appendChild(li);
  });
}

function escapeHtml(unsafe){
  return unsafe
    .replaceAll('&','&amp;')
    .replaceAll('<','&lt;')
    .replaceAll('>','&gt;')
    .replaceAll('"','&quot;')
    .replaceAll("'","&#039;");
}

reviewForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const text = reviewText.value.trim();
  if(!text) return;
  const items = loadReviews();
  items.push({text, ts: Date.now()});
  saveReviews(items);
  reviewText.value = '';
  renderReviews();
  // mostrar seção de avaliações caso não esteja visível
  showPage('avaliacoes');
});

clearBtn.addEventListener('click', () => {
  if(!confirm('Deseja realmente apagar todas as avaliações armazenadas localmente?')) return;
  localStorage.removeItem(REVIEW_KEY);
  renderReviews();
});

// render inicial
renderReviews();

// Se quiser abrir uma aba via hash (ex: index.html#servicos)
if(location.hash){
  const id = location.hash.replace('#','');
  const valid = ['contatos','sobre','servicos','avaliacoes'];
  if(valid.includes(id)) showPage(id);
}
