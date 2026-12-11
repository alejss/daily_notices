// Lector de un resumen: check de leída, guardar noticia y "continuar donde me quedé".
(function () {
  const archivo = 'resumenes/' + decodeURIComponent(location.pathname.split('/').pop());
  const base = archivo.replace(/^resumenes\//, '').replace(/\.html$/, '');
  const fecha = (document.querySelector('header h1')?.textContent || '').replace(/^Resumen de (la )?/i, '');
  const tarjetas = [...document.querySelectorAll('.card')];
  const bloquesAprender = [...document.querySelectorAll('.aprende')];
  if (!tarjetas.length && !bloquesAprender.length) return;
  const enlacesDe = el => [...el.querySelectorAll('.fuentes a')].map(a => ({ nombre: a.textContent.trim(), url: a.href }));

  const slug = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
    .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60);
  const ICONO_CHECK = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M8 12.5l2.7 2.7L16 9.8"/></svg>';
  const ICONO_GUARDAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 3.5h11a1 1 0 0 1 1 1v16l-6.5-4.4-6.5 4.4v-16a1 1 0 0 1 1-1z"/></svg>';

  // Identifica cada noticia de forma estable (archivo + título)
  const usados = new Set();
  const noticias = tarjetas.map(card => {
    const h3 = card.querySelector('h3');
    const titulo = [...(h3?.childNodes || [])].filter(n => !(n.classList?.contains('tag'))).map(n => n.textContent).join('').trim();
    let id = `${base}--${slug(titulo) || 'noticia'}`;
    for (let i = 2; usados.has(id); i++) id = `${base}--${slug(titulo)}-${i}`;
    usados.add(id);
    let h2 = card.previousElementSibling;
    while (h2 && h2.tagName !== 'H2') h2 = h2.previousElementSibling;
    const tema = (h2?.textContent || '').trim();
    const extracto = (card.querySelector('p')?.textContent || '').trim().slice(0, 280);
    card.id = id;

    const acciones = document.createElement('div');
    acciones.className = 'acciones';
    acciones.innerHTML = `
      <button type="button" class="btn-leida" aria-pressed="false" title="Marcar como leída">${ICONO_CHECK}<span>Leída</span></button>
      <button type="button" class="btn-guardar" aria-pressed="false" title="Guardar noticia">${ICONO_GUARDAR}<span class="sr">Guardar</span></button>`;
    card.appendChild(acciones);
    return { card, id, titulo, tema, extracto, btnLeida: acciones.children[0], btnGuardar: acciones.children[1] };
  });

  // Barra de progreso fija arriba
  const barra = document.createElement('div');
  barra.className = 'progreso';
  barra.innerHTML = `
    <div class="progreso-txt"><b id="pLeidas">0</b> de ${noticias.length} leídas</div>
    <button type="button" id="pContinuar">Continuar donde me quedé ↓</button>
    <div class="progreso-linea"><span id="pLinea"></span></div>`;
  document.querySelector('.wrap').prepend(barra);
  const btnContinuar = barra.querySelector('#pContinuar');

  function pintar() {
    const m = Marcas.datos;
    for (const a of aprender) {
      const g = !!m.guardadas[a.id];
      a.btn.setAttribute('aria-pressed', g);
      a.btn.lastElementChild.textContent = g ? 'Guardado' : 'Guardar';
      a.btn.title = g ? 'Quitar de guardados' : 'Guardar';
    }
    if (!noticias.length) return;
    let leidas = 0;
    for (const n of noticias) {
      const leida = !!m.leidas[n.id], guardada = !!m.guardadas[n.id];
      leidas += leida;
      n.card.classList.toggle('leida', leida);
      n.btnLeida.setAttribute('aria-pressed', leida);
      n.btnLeida.title = leida ? 'Marcar como no leída' : 'Marcar como leída';
      n.btnGuardar.setAttribute('aria-pressed', guardada);
      n.btnGuardar.title = guardada ? 'Quitar de guardados' : 'Guardar noticia';
    }
    barra.querySelector('#pLeidas').textContent = leidas;
    barra.querySelector('#pLinea').style.width = `${(leidas / noticias.length) * 100}%`;
    btnContinuar.hidden = leidas === 0 || leidas === noticias.length;
    barra.classList.toggle('completo', leidas === noticias.length);
  }

  // Primera sin leer después de la última leída (o la primera sin leer)
  function siguiente() {
    const m = Marcas.datos;
    let ultima = -1;
    noticias.forEach((n, i) => { if (m.leidas[n.id]) ultima = i; });
    return noticias.slice(ultima + 1).find(n => !m.leidas[n.id]) || noticias.find(n => !m.leidas[n.id]);
  }
  function irA(n) {
    if (!n) return;
    n.card.scrollIntoView({ behavior: 'smooth', block: 'start' });
    n.card.classList.add('destacada');
    setTimeout(() => n.card.classList.remove('destacada'), 1600);
  }
  btnContinuar.onclick = () => irA(siguiente());

  for (const n of noticias) {
    n.btnLeida.onclick = async () => { await Marcas.cambiar({ tipo: 'leida', id: n.id, valor: !Marcas.datos.leidas[n.id] }); pintar(); };
    n.btnGuardar.onclick = async () => {
      const valor = !Marcas.datos.guardadas[n.id];
      await Marcas.cambiar({ tipo: 'guardada', id: n.id, valor, meta: { clase: 'noticia', titulo: n.titulo, tema: n.tema, archivo, fecha, extracto: n.extracto, enlaces: enlacesDe(n.card) } });
      pintar();
    };
  }

  // "Para aprender como desarrollador": solo botón de guardar
  const aprender = bloquesAprender.map(el => {
    const titulo = (el.querySelector('h3')?.textContent || '').trim();
    const id = Marcas.idAprender(archivo, titulo);
    el.id = id;
    const buscar = [...el.querySelectorAll('li')].map(li => li.textContent.replace(/^\s*Buscar:\s*/i, '').trim()).filter(Boolean);
    const acciones = document.createElement('div');
    acciones.className = 'acciones';
    acciones.innerHTML = `<button type="button" class="btn-guardar" aria-pressed="false" title="Guardar">${ICONO_GUARDAR}<span>Guardar</span></button>`;
    el.appendChild(acciones);
    const btn = acciones.firstElementChild;
    btn.onclick = async () => {
      const valor = !Marcas.datos.guardadas[id];
      await Marcas.cambiar({ tipo: 'guardada', id, valor, meta: {
        clase: 'aprender', titulo, tema: 'Para aprender', archivo, fecha,
        extracto: (el.querySelector('p')?.textContent || '').trim(), buscar, enlaces: enlacesDe(el) } });
      pintar();
    };
    return { id, btn };
  });

  Marcas.cargar().then(() => {
    Marcas.cambiar({ tipo: 'total', archivo, total: noticias.length });
    pintar();
    // Si se llegó con #id (desde Guardados), resalta esa noticia
    if (location.hash) {
      const h = decodeURIComponent(location.hash).slice(1);
      const n = noticias.find(x => x.id === h);
      if (n) irA(n);
      else { const el = document.getElementById(h); if (el) irA({ card: el }); }
    }
  });
})();
