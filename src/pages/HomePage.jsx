import { Link } from 'react-router';
import { ProductList } from '../components/ProductCard.jsx';
import { ResourceState } from '../components/ResourceState.jsx';

export function HomePage({ resource, actions }) {
  const featured = (resource.data || []).filter(item => ['landing-page', 'ecommerce'].includes(item.slug));
  return <div className="page-shell">
    <section className="hero">
      <div className="hero-copy">
        <p className="category-label">Веб-студия DualStack</p>
        <h1>Сайты и магазины под вашу задачу</h1>
        <p className="lead">Выберите услуги разработки, брендинга или продвижения. Соберите предварительный расчёт в корзине и оставьте заявку.</p>
        <div className="button-row">
          <Link to="/catalog" className="button button-primary">Смотреть каталог</Link>
          <Link to="/order" className="button">Обсудить проект</Link>
        </div>
      </div>
      <figure className="hero-art">
        <img src={import.meta.env.BASE_URL + 'images/case-store-480.webp'} alt="Концепт каталога интернет-магазина DualStack" width="480" height="300" />
        <figcaption>Демонстрационный проект интернет-магазина</figcaption>
      </figure>
    </section>
    <section className="page-section" aria-labelledby="featured">
      <div className="section-heading"><h2 id="featured">С чего начать</h2><Link to="/catalog">Все услуги →</Link></div>
      <ResourceState resource={resource}>
        {featured.length > 0 ? <ProductList products={featured} actions={actions} /> : <p className="surface">Каталог пока пуст.</p>}
      </ResourceState>
    </section>
    <section className="page-section process" aria-labelledby="process-title">
      <h2 id="process-title">Как проходит работа</h2>
      <dl>
        <div><dt>Уточняем задачу</dt><dd>Обсуждаем ваши цели, сроки и то, что уже готово.</dd></div>
        <div><dt>Согласуем объём</dt><dd>Предлагаем состав работ и уточняем стоимость.</dd></div>
        <div><dt>Запускаем</dt><dd>Проверяем результат на телефоне и компьютере перед передачей.</dd></div>
      </dl>
    </section>
  </div>;
}
