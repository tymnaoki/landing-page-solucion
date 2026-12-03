/* =========================================================
   EZASSEMBLY - LOGIN / REGISTRO CON VERIFICACION Y DESBLOQUEO
   (Catálogo y Proyectos vacíos hasta subir PDF o texto)
========================================================= */
document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  const USERS_KEY = 'ez_users_db_v1';
  const SESSION_KEY = 'ez_active_session_v1';
  const UNLOCK_KEY = 'ez_unlocked_muebles_v1';

  const loadJSON = (k, def) => { try { return JSON.parse(localStorage.getItem(k)) ?? def; } catch (e) { return def; } };
  const saveJSON = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };

  let users = loadJSON(USERS_KEY, {});
  let session = loadJSON(SESSION_KEY, null);
  let unlocked = loadJSON(UNLOCK_KEY, []);
  let pendingUser = null;
  let verifyCode = '';

  const MUEBLE_KEYWORDS = [
    { id: 'm1', keys: ['escritorio', 'nordico', 'nórdico', 'mesa de trabajo', 'desk', 'ez-104', 'm1'] },
    { id: 'm2', keys: ['estante', 'librero', 'repisa', 'vertical', 'shelf', 'm2'] },
    { id: 'm3', keys: ['mesa de centro', 'mesa', 'centro', 'nogal', 'coffee', 'm3'] },
    { id: 'm4', keys: ['comoda', 'cómoda', 'cajon', 'cajones', 'gavetero', 'ez-208', 'm4'] }
  ];

  function detectMueble(rawText) {
    const t = (rawText || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    if (!t.trim()) return null;
    for (const item of MUEBLE_KEYWORDS) {
      if (item.keys.some(k => t.includes(k.normalize('NFD').replace(/[\u0300-\u036f]/g, '')))) return item.id;
    }
    return null;
  }

  /* ---------------------------------------------------------
     1. PANTALLA DE LOGIN / REGISTRO + CODIGO DE VERIFICACION
  --------------------------------------------------------- */
  const authScreen = document.createElement('div');
  authScreen.id = 'ez-auth-screen';
  authScreen.className = 'auth-screen';
  authScreen.innerHTML = `
    <div class="auth-box">
      <div class="auth-brand">
        <span class="brand-logo-box">EZ</span>
        <div>
          <strong style="font-size:1.1rem; display:block;">EZASSEMBLY</strong>
          <small style="color:#64748B;">Asistente de ensamblaje inteligente</small>
        </div>
      </div>

      <div id="auth-main-panel">
        <div class="auth-tabs">
          <button type="button" class="auth-tab active" data-auth-tab="login">Iniciar sesión</button>
          <button type="button" class="auth-tab" data-auth-tab="register">Crear cuenta</button>
        </div>

        <form id="form-login" novalidate>
          <div class="form-group">
            <label for="login-email">Correo electrónico</label>
            <input type="email" id="login-email" placeholder="nombre@correo.com" required />
          </div>
          <div class="form-group">
            <label for="login-pass">Contraseña</label>
            <input type="password" id="login-pass" placeholder="Tu contraseña" required />
          </div>
          <div id="login-err" class="form-error hidden"></div>
          <button type="submit" class="btn-bright-blue full-width">Entrar a EZASSEMBLY</button>
        </form>

        <form id="form-register" class="hidden" novalidate>
          <div class="form-group">
            <label for="reg-name">Nombre completo</label>
            <input type="text" id="reg-name" placeholder="Ej. Camila Torres" required />
          </div>
          <div class="form-group">
            <label for="reg-email">Correo electrónico</label>
            <input type="email" id="reg-email" placeholder="nombre@correo.com" required />
          </div>
          <div class="form-group">
            <label for="reg-pass">Contraseña (mínimo 6 caracteres)</label>
            <input type="password" id="reg-pass" placeholder="Crea una contraseña" required />
          </div>
          <div id="reg-err" class="form-error hidden"></div>
          <button type="submit" class="btn-bright-blue full-width">Registrarme y enviar código</button>
        </form>
      </div>

      <div id="auth-verify-panel" class="hidden">
        <h2>Verifica tu correo</h2>
        <p class="subtitle" id="verify-subtitle" style="margin:0.35rem 0 0.85rem;">Enviamos un código de 6 dígitos a tu correo.</p>
        <div class="demo-code-pill">
          <span>Código enviado: <strong id="demo-code-text">000000</strong></span>
          <button type="button" id="btn-autofill-code" style="color:#0077FF; font-weight:700;">Autocompletar</button>
        </div>
        <div class="code-inputs" id="verify-digits">
          <input type="text" maxlength="1" inputmode="numeric" />
          <input type="text" maxlength="1" inputmode="numeric" />
          <input type="text" maxlength="1" inputmode="numeric" />
          <input type="text" maxlength="1" inputmode="numeric" />
          <input type="text" maxlength="1" inputmode="numeric" />
          <input type="text" maxlength="1" inputmode="numeric" />
        </div>
        <div id="verify-err" class="form-error hidden"></div>
        <button type="button" id="btn-confirm-code" class="btn-bright-blue full-width">Verificar y entrar</button>
        <div style="display:flex; justify-content:space-between; margin-top:0.85rem; font-size:0.84rem;">
          <button type="button" id="btn-resend-code" style="color:#0077FF; font-weight:600;">Reenviar código</button>
          <button type="button" id="btn-back-auth" style="color:#64748B;">Cambiar correo</button>
        </div>
      </div>
    </div>
  `;
  document.body.appendChild(authScreen);

  function applyUserSession(user) {
    session = { email: user.email };
    saveJSON(SESSION_KEY, session);
    const app = window.EZ_APP;
    if (app) {
      app.userProfile.fullName = user.fullName;
      app.userProfile.name = user.fullName.split(' ')[0];
      app.userProfile.email = user.email;
      app.saveProfileToStorage();
    }
    authScreen.classList.add('hidden');
  }

  if (session && users[session.email]?.verified) {
    applyUserSession(users[session.email]);
  }

  authScreen.querySelectorAll('.auth-tab').forEach(tab => tab.addEventListener('click', () => {
    authScreen.querySelectorAll('.auth-tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    const isLogin = tab.dataset.authTab === 'login';
    document.getElementById('form-login').classList.toggle('hidden', !isLogin);
    document.getElementById('form-register').classList.toggle('hidden', isLogin);
  }));

  document.getElementById('form-login').addEventListener('submit', e => {
    e.preventDefault();
    const email = document.getElementById('login-email').value.trim().toLowerCase();
    const pass = document.getElementById('login-pass').value;
    const err = document.getElementById('login-err');
    const u = users[email];
    if (!u || u.pass !== pass) {
      err.textContent = 'Correo o contraseña incorrectos.';
      err.classList.remove('hidden');
      return;
    }
    err.classList.add('hidden');
    if (!u.verified) { startVerification(u); return; }
    applyUserSession(u);
  });

  document.getElementById('form-register').addEventListener('submit', e => {
    e.preventDefault();
    const fullName = document.getElementById('reg-name').value.trim();
    const email = document.getElementById('reg-email').value.trim().toLowerCase();
    const pass = document.getElementById('reg-pass').value;
    const err = document.getElementById('reg-err');
    if (fullName.length < 3 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || pass.length < 6) {
      err.textContent = 'Completa tu nombre, un correo válido y una contraseña de al menos 6 caracteres.';
      err.classList.remove('hidden');
      return;
    }
    if (users[email]?.verified) {
      err.textContent = 'Ese correo ya está registrado. Inicia sesión.';
      err.classList.remove('hidden');
      return;
    }
    err.classList.add('hidden');
    users[email] = { fullName, email, pass, verified: false };
    saveJSON(USERS_KEY, users);
    startVerification(users[email]);
  });

  const digitInputs = [...document.querySelectorAll('#verify-digits input')];
  digitInputs.forEach((inp, idx) => {
    inp.addEventListener('input', () => {
      inp.value = inp.value.replace(/\D/g, '').slice(0, 1);
      if (inp.value && digitInputs[idx + 1]) digitInputs[idx + 1].focus();
    });
    inp.addEventListener('keydown', e => {
      if (e.key === 'Backspace' && !inp.value && digitInputs[idx - 1]) digitInputs[idx - 1].focus();
    });
  });

  function startVerification(u) {
    pendingUser = u;
    verifyCode = String(Math.floor(100000 + Math.random() * 900000));
    document.getElementById('verify-subtitle').textContent = `Enviamos un código de 6 dígitos a ${u.email}.`;
    document.getElementById('demo-code-text').textContent = verifyCode;
    digitInputs.forEach(i => { i.value = ''; });
    document.getElementById('verify-err').classList.add('hidden');
    document.getElementById('auth-main-panel').classList.add('hidden');
    document.getElementById('auth-verify-panel').classList.remove('hidden');
    digitInputs[0]?.focus();
  }

  document.getElementById('btn-autofill-code').addEventListener('click', () => {
    verifyCode.split('').forEach((d, i) => { if (digitInputs[i]) digitInputs[i].value = d; });
  });
  document.getElementById('btn-resend-code').addEventListener('click', () => {
    if (pendingUser) startVerification(pendingUser);
  });
  document.getElementById('btn-back-auth').addEventListener('click', () => {
    document.getElementById('auth-verify-panel').classList.add('hidden');
    document.getElementById('auth-main-panel').classList.remove('hidden');
  });
  document.getElementById('btn-confirm-code').addEventListener('click', () => {
    const typed = digitInputs.map(i => i.value).join('');
    const err = document.getElementById('verify-err');
    if (typed !== verifyCode || !pendingUser) {
      err.textContent = 'El código ingresado no coincide. Revisa los 6 dígitos.';
      err.classList.remove('hidden');
      return;
    }
    err.classList.add('hidden');
    pendingUser.verified = true;
    users[pendingUser.email] = pendingUser;
    saveJSON(USERS_KEY, users);
    applyUserSession(pendingUser);
  });

  document.getElementById('btn-logout-profile')?.addEventListener('click', () => {
    session = null;
    saveJSON(SESSION_KEY, null);
    document.getElementById('auth-verify-panel').classList.add('hidden');
    document.getElementById('auth-main-panel').classList.remove('hidden');
    authScreen.classList.remove('hidden');
  });

  /* ---------------------------------------------------------
     2. BLOQUEO DE CATALOGO Y PROYECTOS HASTA DESBLOQUEAR MUEBLE
  --------------------------------------------------------- */
  const catSec = document.getElementById('view-catalogo');
  const projSec = document.getElementById('view-proyectos');

  const catLocked = document.createElement('div');
  catLocked.className = 'locked-empty-card';
  catLocked.innerHTML = `
    <h2>Aún no has desbloqueado muebles</h2>
    <p>Tu catálogo está vacío. Sube el manual en PDF o escribe el nombre/descripción de tu mueble para desbloquear su ficha técnica y guía 3D.</p>
    <button type="button" class="btn-bright-blue" data-view="view-cargar">Cargar instrucciones ahora</button>
  `;
  catSec?.appendChild(catLocked);

  const projLocked = document.createElement('div');
  projLocked.className = 'locked-empty-card';
  projLocked.innerHTML = `
    <h2>Sin proyecto cargado</h2>
    <p>Carga un manual PDF o agrégalo en texto para abrir el proyecto de tu mueble.</p>
    <button type="button" class="btn-bright-blue" data-view="view-cargar">Ir a Cargar Instrucciones</button>
  `;
  projSec?.appendChild(projLocked);

  const projBanner = document.createElement('div');
  projBanner.className = 'unlocked-bar';
  projBanner.innerHTML = `
    <span id="unlocked-status-text">Muebles desbloqueados: 0</span>
    <button type="button" class="soft-back-btn" style="width:auto; padding:0.4rem 0.85rem;" data-view="view-cargar">+ Cargar otro mueble</button>
  `;
  const fichaGrid = projSec?.querySelector('.ficha-split-grid');
  if (projSec && fichaGrid) projSec.insertBefore(projBanner, fichaGrid);

  function refreshLockedViews() {
    const hasAny = unlocked.length > 0;
    const filterRow = catSec?.querySelector('.filter-row');
    const catGrid = catSec?.querySelector('.catalog-grid-4');

    if (filterRow) filterRow.classList.toggle('hidden', !hasAny);
    if (catGrid) catGrid.classList.toggle('hidden', !hasAny);
    catLocked.classList.toggle('hidden', hasAny);

    catSec?.querySelectorAll('.catalog-item-card').forEach(card => {
      const ok = unlocked.includes(card.dataset.mueble);
      card.dataset.locked = ok ? '0' : '1';
      card.style.display = ok ? 'block' : 'none';
    });

    if (fichaGrid) fichaGrid.classList.toggle('hidden', !hasAny);
    projBanner.classList.toggle('hidden', !hasAny);
    projLocked.classList.toggle('hidden', hasAny);

    const names = unlocked.map(id => window.EZ_APP?.MUEBLES_DB[id]?.nombre).filter(Boolean);
    const st = document.getElementById('unlocked-status-text');
    if (st) st.textContent = `Desbloqueados (${unlocked.length}/4): ${names.join(', ')}`;
  }

  function unlockMueble(id, sourceLabel) {
    const app = window.EZ_APP;
    if (!app || !app.MUEBLES_DB[id]) return;
    if (!unlocked.includes(id)) {
      unlocked.push(id);
      saveJSON(UNLOCK_KEY, unlocked);
    }
    refreshLockedViews();
    app.selectMueble(id);
    window.EZ_EXTRAS?.syncAll?.();
    app.navigateTo('view-proyectos');
    app.openModal('MUEBLE DESBLOQUEADO', `
      <p class="subtitle">Se reconoció <strong>${app.MUEBLES_DB[id].nombre}</strong> desde ${sourceLabel} y ya está disponible en tu Catálogo y Proyectos.</p>
    `);
  }

  /* ---------------------------------------------------------
     3. REEMPLAZAR "INSERTAR PDF" Y "AGREGAR EN TEXTO"
  --------------------------------------------------------- */
  function replaceBtn(id, handler) {
    const old = document.getElementById(id);
    if (!old) return;
    const clone = old.cloneNode(true);
    old.parentNode.replaceChild(clone, old);
    clone.addEventListener('click', handler);
  }

  replaceBtn('btn-upload-pdf', () => {
    const app = window.EZ_APP;
    app.openModal('INSERTAR MANUAL PDF', `
      <p class="subtitle">Selecciona el archivo PDF de tu mueble (el nombre o contenido del PDF desbloqueará el mueble correspondiente):</p>
      <input type="file" id="real-pdf-input" accept=".pdf,application/pdf" style="margin:0.85rem 0; width:100%;" />
      <div id="pdf-detect-msg" class="form-error hidden"></div>
      <button type="button" class="btn-bright-blue full-width" id="btn-process-real-pdf">Procesar PDF</button>
    `);
    setTimeout(() => {
      document.getElementById('btn-process-real-pdf')?.addEventListener('click', async () => {
        const file = document.getElementById('real-pdf-input')?.files?.[0];
        const msg = document.getElementById('pdf-detect-msg');
        if (!file) {
          msg.textContent = 'Primero selecciona un archivo PDF.';
          msg.classList.remove('hidden');
          return;
        }
        let textPool = file.name;
        try {
          const buf = await file.slice(0, 120000).arrayBuffer();
          textPool += ' ' + new TextDecoder('latin1').decode(buf);
        } catch (e) {}
        const foundId = detectMueble(textPool);
        if (!foundId) {
          msg.textContent = 'No se identificó el mueble en ese PDF. Asegúrate de que mencione Escritorio Nórdico, Estante Vertical, Mesa de Centro o Cómoda 6 Cajones.';
          msg.classList.remove('hidden');
          return;
        }
        app.closeModal();
        unlockMueble(foundId, `el PDF "${file.name}"`);
      });
    }, 30);
  });

  replaceBtn('btn-upload-text', () => {
    const app = window.EZ_APP;
    app.openModal('AGREGAR EN TEXTO', `
      <p class="subtitle">Escribe el nombre o las instrucciones de tu mueble (ej. "Escritorio Nórdico", "Estante Vertical", "Mesa de Centro" o "Cómoda 6 Cajones"):</p>
      <textarea id="manual-text-input" rows="4" placeholder="Escribe aquí el nombre o descripción del mueble..." style="width:100%; margin:0.8rem 0; padding:0.7rem; border-radius:10px; border:1px solid var(--border-color);"></textarea>
      <div id="text-detect-msg" class="form-error hidden"></div>
      <button type="button" class="btn-bright-blue full-width" id="btn-process-text">Identificar y desbloquear</button>
    `);
    setTimeout(() => {
      document.getElementById('btn-process-text')?.addEventListener('click', () => {
        const val = document.getElementById('manual-text-input')?.value || '';
        const msg = document.getElementById('text-detect-msg');
        const foundId = detectMueble(val);
        if (!foundId) {
          msg.textContent = 'No reconocimos ese mueble. Prueba indicando Escritorio Nórdico, Estante Vertical, Mesa de Centro o Cómoda 6 Cajones.';
          msg.classList.remove('hidden');
          return;
        }
        app.closeModal();
        unlockMueble(foundId, 'texto manual');
      });
    }, 30);
  });

  // Filtrado del catalogo respetando solo los muebles desbloqueados
  document.querySelectorAll('.cat-pill[data-filter]').forEach(btn => {
    btn.addEventListener('click', () => {
      const f = btn.dataset.filter;
      catSec?.querySelectorAll('.catalog-item-card').forEach(card => {
        const isUnlocked = card.dataset.locked === '0';
        const matchCat = f === 'todos' || card.dataset.category === f;
        card.style.display = (isUnlocked && matchCat) ? 'block' : 'none';
      });
    });
  });

  // Garantizar que el mueble activo pertenezca a los desbloqueados
  if (unlocked.length && window.EZ_APP && !unlocked.includes(window.EZ_APP.state.currentMuebleId)) {
    window.EZ_APP.selectMueble(unlocked[0]);
  }
  refreshLockedViews();
  window.EZ_UNLOCK = { unlocked, unlockMueble, detectMueble };
});
