(function(global){
  function statusClass(status){
    const s = (status||'').toLowerCase();
    if (s === 'alive') return 'status-alive';
    if (s === 'dead') return 'status-dead';
    return 'status-unknown';
  }

  class CharacterListView {
    constructor(container){
      this.container = container;
      this.onSelect = null; // (id) => void
    }

    render(characters){
      if (!characters || characters.length === 0){
        this.container.innerHTML = '<div class="empty">Sin resultados. Intenta otro nombre.</div>';
        return;
      }
      const frag = document.createDocumentFragment();
      characters.forEach(c => {
        const card = $.el('article');
        card.className = 'card';
        card.innerHTML = `
          <img src="${c.image}" alt="${c.name}">
          <div class="card-body">
            <div class="row">
              <h3 class="title">${c.name}</h3>
              <span class="pill ${statusClass(c.status)}">${c.status}</span>
            </div>
            <div class="meta">${c.species} • ${c.gender}</div>
            <div class="meta">Última ubicación: ${c.location?.name || '—'}</div>
            <button class="btn secondary" data-id="${c.id}">Detalles</button>
          </div>
        `;
        frag.appendChild(card);
      });
      this.container.innerHTML = '';
      this.container.appendChild(frag);

      this.container.querySelectorAll('[data-id]').forEach(btn => {
        btn.addEventListener('click', () => {
          const id = btn.getAttribute('data-id');
          if (this.onSelect) this.onSelect(id);
        });
      });
    }
  }

  global.CharacterListView = CharacterListView;
})(window);


