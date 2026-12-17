import { useCallback } from 'react';
import { Link, useParams } from 'react-router';
import { getProductById } from '../api/productsApi.js';
import { useRequest } from '../hooks/useRequest.js';
import { ResourceState } from '../components/ResourceState.jsx';
import { CartAction } from '../components/ProductCard.jsx';
import { artwork, priceLabel } from '../utils/productUtils.js';

export function ProductPage({ actions }) {
  const { productId } = useParams();
  const request = useCallback(options => getProductById(productId, options), [productId]);
  const resource = useRequest(request);
  const product = resource.data;
  return <div className="page-shell">
    <p className="breadcrumbs"><Link to="/">Главная</Link> <span aria-hidden="true">/</span> <Link to="/catalog">Каталог</Link></p>
    <ResourceState resource={resource}>
      {product ? <div className="detail-layout">
        <div>
          <p className="category-label">{product.categoryLabel}</p>
          <h1>{product.title}</h1>
          <p className="lead">{product.description}</p>
          <p className="detail-price">{priceLabel(product)}</p>
          <p className="product-status">{product.isAvailable ? 'Доступна для заявки' : 'Стоимость уточняется после обсуждения'}</p>
          <div className="button-row">
            <CartAction product={product} added={actions.cart.includes(product.id)} onAdd={actions.onAdd} />
            {product.isAvailable && <Link className="button" to={'/order?product=' + product.id}>Оставить заявку</Link>}
          </div>
        </div>
        <section className="surface detail-scope">
          <img src={import.meta.env.BASE_URL + 'images/' + artwork(product)} alt="" width="480" height="300" />
          <h2>Что входит в услугу</h2>
          <ul>{product.bullets.map(item => <li key={item}>{item}</li>)}</ul>
        </section>
      </div> : <section className="surface empty-state"><h1>Товар не найден</h1><p>В каталоге нет услуги с таким номером.</p><Link className="button button-primary" to="/catalog">Вернуться в каталог</Link></section>}
    </ResourceState>
  </div>;
}
