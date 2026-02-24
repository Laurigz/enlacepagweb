document.addEventListener('DOMContentLoaded', () => {
  // ===== MOBILE MENU =====
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobile-menu');
  hamburger?.addEventListener('click', () => mobileMenu.classList.toggle('open'));
  document.querySelectorAll('#mobile-menu a').forEach(a => a.addEventListener('click', () => mobileMenu.classList.remove('open')));

  // ===== SMOOTH SCROLL =====
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      e.preventDefault();
      const target = document.querySelector(a.getAttribute('href'));
      if (target) target.scrollIntoView({ behavior:'smooth', block:'start' });
    });
  });

  // ===== NAV SCROLL EFFECT =====
  const nav = document.querySelector('.nav');
  window.addEventListener('scroll', () => {
    nav.style.boxShadow = window.scrollY > 50 ? '0 4px 20px rgba(42,36,32,.08)' : 'none';
  });

  // ===== COUNTER ANIMATION =====
  const counters = document.querySelectorAll('[data-count]');
  const animateCounter = (el) => {
    const target = el.getAttribute('data-count');
    const isDecimal = target.includes('.');
    const numericTarget = parseFloat(target);
    const duration = 2000;
    const start = performance.now();
    const tick = (now) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = isDecimal ? (numericTarget * eased).toFixed(1) : Math.floor(numericTarget * eased);
      el.textContent = current + el.getAttribute('data-suffix');
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  counters.forEach(c => counterObserver.observe(c));

  // ===== FAQ ACCORDION =====
  document.querySelectorAll('.faq-q').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const wasOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item.open').forEach(i => i.classList.remove('open'));
      if (!wasOpen) item.classList.add('open');
    });
  });

  // ===== PRICING TOGGLE =====
  const toggleBtns = document.querySelectorAll('.pricing-toggle button');
  const monthlyPrices = ['49.900', '129.900', 'Consultar'];
  const annualPrices = ['39.900', '109.900', 'Consultar'];
  toggleBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      toggleBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const isAnnual = btn.dataset.plan === 'annual';
      const prices = isAnnual ? annualPrices : monthlyPrices;
      document.querySelectorAll('.price-amount-val').forEach((el, i) => el.textContent = prices[i]);
    });
  });

  // ===== CONTACT FORM =====
  const form = document.getElementById('contact-form');
  const formSuccess = document.getElementById('form-success');
  form?.addEventListener('submit', e => {
    e.preventDefault();
    form.style.display = 'none';
    formSuccess.classList.add('show');
    setTimeout(() => {
      form.style.display = 'block';
      form.reset();
      formSuccess.classList.remove('show');
    }, 4000);
  });

  // ===== SCROLL REVEAL =====
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  document.querySelectorAll('.service-card, .price-card, .test-card, .step-card, .mission-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(24px)';
    el.style.transition = 'opacity .6s ease, transform .6s ease';
    revealObserver.observe(el);
  });

  // ===== CHATBOT =====
  const chatFab = document.getElementById('chatbot-fab');
  const chatPanel = document.getElementById('chatbot-panel');
  const chatClose = document.getElementById('chat-close');
  const chatInput = document.getElementById('chat-input');
  const chatSend = document.getElementById('chat-send');
  const chatMessages = document.getElementById('chat-messages');
  const chatChips = document.getElementById('chat-chips');

  const botResponses = {
    'servicios': '🚀 Ofrecemos 4 pilares de digitalización:\n\n1️⃣ **Arquitectura Web IA** — Sitios con chatbots inteligentes y CRO.\n2️⃣ **Stock Inteligente** — Sincronización multicanal en tiempo real.\n3️⃣ **Estrategia WhatsApp** — Automatización y ventas por WhatsApp Business.\n4️⃣ **Visibilidad Local** — SEO local y gestión de reseñas en Google Maps.\n\n¿Querés saber más de alguno?',
    'precios': '💰 Tenemos 3 planes:\n\n🌱 **Semilla** — $49.900/mes: Web vitrina + Google Maps básico.\n🌿 **Crecimiento** — $129.900/mes: E-commerce + WhatsApp + Stock sync.\n🌳 **Florecimiento** — Precio personalizado: Todo incluido + IA avanzada.\n\n¿Te interesa alguno en particular?',
    'contacto': '📬 Podés contactarnos por:\n\n📧 Email: hola@enlace.com.ar\n📍 Ubicación: Buenos Aires, Argentina\n📱 WhatsApp: Hacé click en el botón verde\n\nTambién podés completar el formulario en la sección de Contacto más abajo. ¡Estamos para ayudarte!',
    'nosotros': '🌿 **ENLACE** es una boutique digital argentina especializada en conectar negocios físicos con el mundo digital.\n\nNuestra misión es elevar comercios locales con la sofisticación de las grandes marcas, respetando la esencia orgánica de cada negocio.\n\n✅ +150 negocios digitalizados\n✅ 2.5M+ facturado en red\n✅ 4.9/5 puntaje orgánico',
    'faq': '❓ Las preguntas más frecuentes:\n\n• ¿Cuánto tarda la digitalización? → 2-6 semanas según el plan.\n• ¿Necesito conocimientos técnicos? → No, nos encargamos de todo.\n• ¿Puedo cambiar de plan? → Sí, en cualquier momento.\n• ¿Hay contrato de permanencia? → No, cancelás cuando quieras.\n\n¿Tenés alguna otra duda?',
    'hola': '¡Hola! 👋 Soy el asistente digital de ENLACE. Estoy acá para ayudarte a descubrir cómo podemos digitalizar tu negocio. ¿Sobre qué te gustaría saber?',
    'default': '¡Gracias por tu mensaje! 😊 Para darte la mejor respuesta, te recomiendo:\n\n• Escribí **"servicios"** para conocer nuestros pilares\n• Escribí **"precios"** para ver los planes\n• Escribí **"contacto"** para comunicarte con nosotros\n\n¿En qué puedo ayudarte?'
  };

  const chips = [
    { label: '🚀 Servicios', key: 'servicios' },
    { label: '💰 Precios', key: 'precios' },
    { label: '📬 Contacto', key: 'contacto' },
    { label: '🌿 Nosotros', key: 'nosotros' },
    { label: '❓ FAQ', key: 'faq' }
  ];

  function addMessage(text, type) {
    const div = document.createElement('div');
    div.className = `chat-msg ${type}`;
    div.innerHTML = text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>').replace(/\n/g, '<br>');
    chatMessages.appendChild(div);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }

  function showTyping() {
    const typing = document.createElement('div');
    typing.className = 'chat-typing';
    typing.id = 'typing-indicator';
    typing.innerHTML = '<span></span><span></span><span></span>';
    chatMessages.appendChild(typing);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }

  function hideTyping() {
    document.getElementById('typing-indicator')?.remove();
  }

  function showChips() {
    chatChips.innerHTML = '';
    chips.forEach(chip => {
      const btn = document.createElement('button');
      btn.className = 'chat-chip';
      btn.textContent = chip.label;
      btn.addEventListener('click', () => handleUserMessage(chip.key));
      chatChips.appendChild(btn);
    });
  }

  function getBotResponse(msg) {
    const lower = msg.toLowerCase().trim();
    if (lower.match(/servicio|pilar|web|ia|stock|whatsapp|visibilidad/)) return botResponses.servicios;
    if (lower.match(/precio|plan|costo|cuánto|cuanto|valor/)) return botResponses.precios;
    if (lower.match(/contacto|email|mail|tel|ubicación|ubicacion|dirección/)) return botResponses.contacto;
    if (lower.match(/nosotros|quién|quien|empresa|historia|misión|vision/)) return botResponses.nosotros;
    if (lower.match(/faq|pregunta|duda|frecuente/)) return botResponses.faq;
    if (lower.match(/hola|buenas|hey|hi|buen día|buenos días/)) return botResponses.hola;
    return botResponses.default;
  }

  function handleUserMessage(text) {
    addMessage(text, 'user');
    chatChips.innerHTML = '';
    showTyping();
    setTimeout(() => {
      hideTyping();
      addMessage(getBotResponse(text), 'bot');
      showChips();
    }, 800 + Math.random() * 700);
  }

  chatFab?.addEventListener('click', () => {
    chatFab.classList.add('hidden');
    chatPanel.classList.add('open');
    if (chatMessages.children.length === 0) {
      setTimeout(() => {
        addMessage('¡Hola! 👋 Soy el asistente digital de <strong>ENLACE</strong>. ¿En qué puedo ayudarte hoy?', 'bot');
        showChips();
      }, 400);
    }
  });

  chatClose?.addEventListener('click', () => {
    chatPanel.classList.remove('open');
    setTimeout(() => chatFab.classList.remove('hidden'), 300);
  });

  chatSend?.addEventListener('click', () => {
    const text = chatInput.value.trim();
    if (text) { handleUserMessage(text); chatInput.value = ''; }
  });

  chatInput?.addEventListener('keydown', e => {
    if (e.key === 'Enter') { chatSend.click(); }
  });
});
