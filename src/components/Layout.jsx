import { Link, NavLink } from 'react-router';

export function Header({ count, theme, onTheme }) {
  return <header className="site-header">
    <div className="header-inner">
      <Link className="brand" to="/">
        <img src={import.meta.env.BASE_URL + 'images/favicon.svg'} width="36" height="36" alt="" />
        <span>Dual<span>Stack</span></span>
      </Link>
      <nav className="primary-nav" aria-label="Основная навигация">
        <NavLink end to="/">Главная</NavLink>
        <NavLink to="/catalog">Каталог</NavLink>
        <NavLink to="/favorites">Избранное</NavLink>
        <NavLink to="/cart">Корзина {count > 0 && <span className="nav-count">{count}</span>}</NavLink>
      </nav>
      <button className="theme-toggle button" type="button" onClick={onTheme}>
        {theme === 'dark' ? 'Светлая тема' : 'Тёмная тема'}
      </button>
    </div>
  </header>;
}

export function Footer() {
  return <footer className="site-footer">
    <div className="page-shell footer-grid">
      <div><Link className="footer-brand" to="/">DualStack</Link><p>Разработка, дизайн и продвижение сайтов.</p></div>
      <div><a href="mailto:info@dualstack.ru">info@dualstack.ru</a><br /><a href="tel:+79162122532">+7 (916) 212-25-32</a></div>
      <small>© {new Date().getFullYear()} DualStack. Все права защищены.</small>
    </div>
  </footer>;
}
