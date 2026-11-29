// URL de la Aplicacion Web Angular desplegada en Vercel
// Actualiza esta constante cuando conectes tu dominio final en Vercel:
const APP_URL = 'https://textilclear-frontend.vercel.app';
const USD_RATE = 3.73;

let currentLang = 'es';
let currentCurrency = 'PEN';

const I18N = {
  es: {
    nav_home: 'Inicio',
    nav_how: 'Como funciona',
    nav_lots: 'Lotes en vivo',
    nav_makers: 'Confeccionistas',
    nav_buyers: 'Compradores',
    nav_contact: 'Contacto',
    btn_signin: 'Ingresar',
    btn_signup: 'Registrate gratis',
    hero_eyebrow: 'Ofertas relampago todos los dias en Lima y Gamarra',
    hero_title: 'Convierte tu sobrestock textil en liquidez inmediata',
    hero_lead: 'Conecta talleres de confeccion con revendedores verificados a precio de fabrica. Precio sugerido con IA, custodia segura Escrow y rutas optimizadas en Lima Metropolitana.',
    hero_cta_catalog: 'Explorar Catalogo en Vivo',
    hero_cta_register: 'Crear Cuenta Gratis',
    stat_lots: 'Lotes activos verificados',
    stat_escrow: 'Custodia Escrow',
    stat_usd: 'Tipo de cambio USD',
    how_title: '¿Como funciona TextilClear?',
    how_sub: 'Vende o compra saldos textiles en Lima Metropolitana en tres simples pasos',
    lots_title: 'Lotes de Sobrestock Destacados',
    lots_sub: 'Inventario actualizado en tiempo real desde talleres verificados de Lima y Gamarra',
  },
  en: {
    nav_home: 'Home',
    nav_how: 'How it works',
    nav_lots: 'Live Catalog',
    nav_makers: 'Manufacturers',
    nav_buyers: 'Buyers',
    nav_contact: 'Contact',
    btn_signin: 'Sign in',
    btn_signup: 'Sign up free',
    hero_eyebrow: 'Daily flash deals in Lima & Gamarra',
    hero_title: 'Turn your textile overstock into immediate cash flow',
    hero_lead: 'Connect directly with verified workshops and wholesale resellers. AI-suggested liquidation prices, protected Escrow payments, and optimized delivery routes in Lima.',
    hero_cta_catalog: 'Explore Live Catalog',
    hero_cta_register: 'Create Free Account',
    stat_lots: 'Active verified lots',
    stat_escrow: 'Escrow protected',
    stat_usd: 'Live USD rate',
    how_title: 'How TextilClear Works',
    how_sub: 'Sell or buy surplus textile lots in Lima in three verified steps',
    lots_title: 'Featured Overstock Lots',
    lots_sub: 'Live verified inventory directly from workshops in Lima and Gamarra',
  }
};

function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.hidden = false;
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => { el.hidden = true; }, 3800);
}

function updateAppLinks() {
  document.querySelectorAll('[data-app-route]').forEach((el) => {
    const route = el.getAttribute('data-app-route') || '';
    el.setAttribute('href', `${APP_URL}${route}`);
    el.setAttribute('target', '_blank');
    el.setAttribute('rel', 'noopener noreferrer');
  });
}

function updateMoney() {
  document.querySelectorAll('[data-money]').forEach((el) => {
    const pen = parseFloat(el.getAttribute('data-money'));
    if (currentCurrency === 'PEN') {
      el.textContent = `S/ ${pen.toLocaleString('es-PE', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    } else {
      const usd = pen / USD_RATE;
      el.textContent = `$ ${usd.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    }
  });
  document.getElementById('currencyLabel').textContent = currentCurrency;
}

function updateLang() {
  const dict = I18N[currentLang];
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) el.textContent = dict[key];
  });
  document.getElementById('langLabel').textContent = currentLang.toUpperCase();
}

document.addEventListener('DOMContentLoaded', () => {
  updateAppLinks();
  updateMoney();

  // Mobile menu
  const menuBtn = document.getElementById('menuBtn');
  const mainNav = document.getElementById('mainNav');
  const menuIcon = document.getElementById('menuIcon');
  menuBtn.addEventListener('click', () => {
    const open = mainNav.classList.toggle('open');
    menuIcon.textContent = open ? 'close' : 'menu';
  });
  mainNav.querySelectorAll('a').forEach((a) => {
    a.addEventListener('click', () => {
      mainNav.classList.remove('open');
      menuIcon.textContent = 'menu';
    });
  });

  // Currency & Language toggles
  document.getElementById('currencyBtn').addEventListener('click', () => {
    currentCurrency = currentCurrency === 'PEN' ? 'USD' : 'PEN';
    updateMoney();
  });
  document.getElementById('langBtn').addEventListener('click', () => {
    currentLang = currentLang === 'es' ? 'en' : 'es';
    updateLang();
  });

  // AI simulator button
  const aiBtn = document.getElementById('aiApplyBtn');
  aiBtn.addEventListener('click', () => {
    document.getElementById('aiApplyIcon').textContent = 'check';
    document.getElementById('aiApplyText').textContent = 'Aplicado';
    document.getElementById('aiMsg').hidden = false;
  });

  // Contact form
  document.getElementById('contactForm').addEventListener('submit', (e) => {
    e.preventDefault();
    e.target.reset();
    showToast('Mensaje enviado correctamente. Nuestro equipo de asesoria B2B te respondera pronto.');
  });

  // Terms modal
  const modal = document.getElementById('termsModal');
  document.getElementById('termsBtn').addEventListener('click', () => { modal.hidden = false; });
  document.getElementById('closeTermsBtn').addEventListener('click', () => { modal.hidden = true; });
  document.getElementById('acceptTermsBtn').addEventListener('click', () => { modal.hidden = true; });
  modal.addEventListener('click', (e) => { if (e.target === modal) modal.hidden = true; });
});
