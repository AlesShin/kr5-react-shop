import { Link } from 'react-router';

export function NotFoundPage() {
  return <div className="page-shell"><section className="surface empty-state">
    <p className="category-label">Ошибка 404</p><h1>Страница не найдена</h1>
    <p>Проверьте адрес или вернитесь на главную.</p><Link to="/" className="button button-primary">На главную</Link>
  </section></div>;
}
