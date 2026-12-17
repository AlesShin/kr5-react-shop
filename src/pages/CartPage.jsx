import { useState } from 'react';
import { Link } from 'react-router';
import { money, priceLabel } from '../utils/productUtils.js';

export function CartPage({ items, subtotal, total, promo, onPromo, onRemove }) {
  const [code, setCode] = useState('');
  const [message, setMessage] = useState('');
  if (!items.length) return <div className="page-shell"><header className="page-intro"><h1>Корзина</h1></header><section className="surface empty-state">
    <h2>В корзине пока пусто</h2><p>Добавьте услуги из каталога для предварительного расчёта.</p><Link className="button button-primary" to="/catalog">В каталог</Link>
  </section></div>;

  function applyPromo(event) {
    event.preventDefault();
    const valid = code.trim().toUpperCase() === 'DEMO10';
    if (valid) onPromo(true);
    setMessage(valid ? 'Учебная скидка 10% применена.' : 'Промокод не подошёл.');
  }

  return <div className="page-shell">
    <header className="page-intro"><h1>Корзина</h1><p>Состав проекта перед оформлением заявки.</p></header>
    <div className="cart-layout">
      <ul className="cart-list">
        {items.map(product => <li key={product.id}>
          <div><Link to={'/catalog/' + product.id}>{product.title}</Link><p className="muted">{priceLabel(product)}</p></div>
          <button className="button" type="button" aria-label={'Удалить ' + product.title} onClick={() => onRemove(product.id)}>Удалить</button>
        </li>)}
      </ul>
      <section className="surface cart-summary">
        <h2>Предварительный расчёт</h2>
        <dl>
          <div><dt>Услуги</dt><dd>{money(subtotal)}</dd></div>
          {promo && <div><dt>Скидка 10%</dt><dd>−{money(subtotal - total)}</dd></div>}
          <div className="summary-total"><dt>Итого от</dt><dd>{money(total)}</dd></div>
        </dl>
        {items.some(product => product.monthly) && <p className="muted">В расчёте учтён первый месяц продвижения.</p>}
        {promo ? <button className="button" type="button" onClick={() => { onPromo(false); setCode(''); setMessage('Промокод удалён.'); }}>Убрать промокод</button> : (
          <form className="promo-form" onSubmit={applyPromo}>
            <label className="field"><span>Промокод</span><input value={code} maxLength={24} onChange={event => { setCode(event.target.value); setMessage(''); }} placeholder="DEMO10" /></label>
            <button className="button" type="submit">Применить</button>
          </form>
        )}
        <p className="promo-status" role="status">{message}</p>
        <Link className="button button-primary" to="/order?source=cart">Оформить заявку</Link>
      </section>
    </div>
  </div>;
}
