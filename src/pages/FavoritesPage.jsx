import { Link } from 'react-router';
import { ProductList } from '../components/ProductCard.jsx';
import { ResourceState } from '../components/ResourceState.jsx';

export function FavoritesPage({ resource, actions }) {
  const list = (resource.data || []).filter(product => actions.favorites.includes(product.id));
  return <div className="page-shell">
    <header className="page-intro"><h1>Избранное</h1><p>Здесь собраны услуги, к которым вы хотите вернуться.</p></header>
    <ResourceState resource={resource}>
      {list.length ? <ProductList products={list} actions={actions} /> :
        <section className="surface empty-state"><h2>Избранное пока пусто</h2><Link className="button button-primary" to="/catalog">Перейти в каталог</Link></section>}
    </ResourceState>
  </div>;
}
