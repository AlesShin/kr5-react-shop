import { Link } from 'react-router';
import { priceLabel } from '../utils/productUtils';

export function CartAction({ product, added, onAdd }) {
  if (!product.isAvailable) return <Link className="button button-primary" to={'/order?product=' + product.id}>Запросить оценку</Link>;
  if (added) return <Link className="button button-primary" to="/cart">В корзине · открыть</Link>;
  return <button className="button button-primary" type="button" onClick={() => onAdd(product.id)}>В корзину</button>;
}

export function ProductCard({ product, cart, favorites, onAdd, onFavorite }) {
  const favorite = favorites.includes(product.id);
  return <article className="product-card">
    <div className="product-heading">
      <div>
        <p className="category-label">{product.categoryLabel}</p>
        <h3><Link to={'/catalog/' + product.id}>{product.title}</Link></h3>
      </div>
      <button className="favorite-button" type="button" aria-label={'Избранное — ' + product.title}
        aria-pressed={favorite} onClick={() => onFavorite(product.id)}>{favorite ? '♥' : '♡'}</button>
    </div>
    <p className="muted">{product.summary}</p>
    <p className="product-price">{priceLabel(product)}</p>
    <p className="product-status">{product.isAvailable ? 'Доступна для заявки' : 'Стоимость уточняется'}</p>
    <div className="button-row">
      <Link className="button" to={'/catalog/' + product.id} aria-label={'Подробнее об услуге ' + product.title}>Подробнее</Link>
      <CartAction product={product} added={cart.includes(product.id)} onAdd={onAdd} />
    </div>
  </article>;
}

export function ProductList({ products, actions }) {
  return <div className="product-grid">{products.map(product => <ProductCard key={product.id} product={product} {...actions} />)}</div>;
}
