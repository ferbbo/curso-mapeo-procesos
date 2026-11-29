// Filtro de texto para listas largas (glosario). Sin JavaScript la lista se ve completa.
(() => {
  'use strict';
  const campo = document.getElementById('filtro');
  if (!campo) return;
  const lista = document.querySelector(campo.dataset.lista);
  const conteo = document.getElementById('filtro-conteo');
  if (!lista) return;
  const items = [...lista.children];
  const plano = (s) =>
    s
      .normalize('NFD')
      .replace(/[̀-ͯ]/g, '')
      .toLowerCase();

  function filtrar() {
    const texto = plano(campo.value.trim());
    let visibles = 0;
    items.forEach((item) => {
      const coincide = !texto || (item.dataset.buscar || plano(item.textContent)).includes(texto);
      item.hidden = !coincide;
      if (coincide) visibles += 1;
    });
    if (conteo) conteo.textContent = !texto ? `${items.length} términos.` : visibles ? `${visibles} de ${items.length} términos.` : 'Ningún término coincide. Prueba con otra palabra o con el nombre en inglés.';
  }
  campo.addEventListener('input', filtrar);
  filtrar();
})();
