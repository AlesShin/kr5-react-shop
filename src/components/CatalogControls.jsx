export function CatalogControls({ filters, categories, change, reset }) {
  return <form className="catalog-controls surface" aria-label="Поиск и фильтрация" onSubmit={event => event.preventDefault()}>
    <label className="field"><span>Поиск по названию</span><input type="search" value={filters.query} onChange={event => change('q', event.target.value)} placeholder="Например, лендинг" /></label>
    <label className="field"><span>Направление</span><select value={filters.category} onChange={event => change('category', event.target.value)}>
      <option value="">Все направления</option>
      {categories.map(([id, label]) => <option key={id} value={id}>{label}</option>)}
    </select></label>
    <label className="field"><span>Сортировка</span><select value={filters.sort} onChange={event => change('sort', event.target.value)}>
      <option value="">По умолчанию</option><option value="asc">Сначала дешевле</option><option value="desc">Сначала дороже</option><option value="name">По названию</option>
    </select></label>
    <button type="button" className="button" onClick={reset}>Сбросить</button>
  </form>;
}
