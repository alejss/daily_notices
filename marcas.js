// Marcas de noticias (leídas, guardadas, totales por resumen).
// Con el servidor local se guardan en datos/marcas.json; abierto como archivo, en este navegador.
(function () {
  const enServidor = location.protocol.startsWith('http');
  const CLAVE = 'marcas-noticias';
  const vacio = () => ({ leidas: {}, guardadas: {}, totales: {} });
  let datos = vacio();

  function local() { try { return { ...vacio(), ...JSON.parse(localStorage.getItem(CLAVE) || '{}') }; } catch { return vacio(); } }
  function guardarLocal() { try { localStorage.setItem(CLAVE, JSON.stringify(datos)); } catch {} }

  // Aplica el cambio en memoria (igual que el servidor) para que la página responda al instante
  function aplicar(c) {
    if (c.tipo === 'total') datos.totales[c.archivo] = c.total;
    else if (c.tipo === 'leida') { if (c.valor) datos.leidas[c.id] = new Date().toISOString(); else delete datos.leidas[c.id]; }
    else if (c.tipo === 'guardada') { if (c.valor) datos.guardadas[c.id] = { ...c.meta, guardada: new Date().toISOString() }; else delete datos.guardadas[c.id]; }
  }

  window.Marcas = {
    enServidor,
    // Identificador estable a partir de un texto (igual en resúmenes e índice)
    slug: s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
      .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60),
    idAprender: (archivo, titulo) => archivo.replace(/^resumenes\//, '').replace(/\.html$/, '') + '--ap-' + window.Marcas.slug(titulo),
    get datos() { return datos; },
    async cargar() {
      if (enServidor) {
        try { datos = { ...vacio(), ...(await (await fetch('/marcas', { cache: 'no-store' })).json()) }; return datos; }
        catch { /* servidor caído: usa la copia local */ }
      }
      datos = local();
      return datos;
    },
    async cambiar(cambio) {
      aplicar(cambio);
      if (enServidor) {
        try {
          const r = await fetch('/marcas', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(cambio) });
          if (r.ok) { datos = { ...vacio(), ...(await r.json()) }; return datos; }
        } catch {}
      }
      guardarLocal();
      return datos;
    },
  };
})();
