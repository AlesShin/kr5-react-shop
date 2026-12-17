import { useSearchParams } from 'react-router';
import { CatalogControls } from '../components/CatalogControls.jsx';
import { ProductList } from '../components/ProductCard.jsx';
import { ResourceState } from '../components/ResourceState.jsx';
import { filterProducts } from '../utils/productUtils';

export function CatalogPage({ resource, actions }) {
  const [params, setParams] = useSearchParams();
  const products = resource.data || [];
  const categories = [...new Map(products.map(product => [product.category, product.categoryLabel]))];
  const validCategory = categories.some(([id]) => id === params.get('category'));
  const filters = {
    query: params.get('q')?.slice(0, 100) || '',
    category: validCategory ? params.get('category') : '',
    sort: ['asc','desc','name'].includes(params.get('sort')) ? params.get('sort') : ''
  };
  const matches = filterProducts(products, filters);

  function change(key, value) {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true });
  }

  return <div className="page-shell">
    <header className="page-intro"><h1>Каталог услуг</h1><p>Разработка сайтов, фирменный стиль и продвижение в поиске.</p></header>
    <ResourceState resource={resource}>
      <CatalogControls filters={filters} categories={categories} change={change} reset={() => setParams({}, { replace: true })} />
      <p className="results-count" role="status">Найдено услуг: {matches.length}</p>
      {matches.length ? <ProductList products={matches} actions={actions} /> : (
        <section className="surface empty-state">
          <h2>{products.length ? 'Услуги не найдены' : 'Каталог пока пуст'}</h2>
          {products.length ? <button className="button" type="button" onClick={() => setParams({}, { replace: true })}>Сбросить фильтры</button>
            : <button className="button" type="button" onClick={resource.retry}>Обновить каталог</button>}
        </section>
      )}
    </ResourceState>
  </div>;
}
