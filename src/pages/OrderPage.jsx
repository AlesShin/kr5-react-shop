import { useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router';
import FormField from '../components/FormField';
import { emptyOrder, validateOrder } from '../utils/formValidation';
import { submitOrder } from '../api/ordersApi';

export default function OrderPage({ products, cartItems, total, clearCart }) {
  const [params] = useSearchParams();
  const fromCart = params.get('source') === 'cart';
  const cartAvailable = fromCart && cartItems.length > 0;
  const product = products.find((item) => String(item.id) === params.get('product'));
  const [values, setValues] = useState(() => ({ ...emptyOrder, topic: product ? String(product.id) : cartAvailable ? 'cart' : '' }));
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const [orderId, setOrderId] = useState('');
  const formRef = useRef(null);
  const submitting = useRef(false);

  function update(event) {
    const { name, value, checked, type } = event.target;
    setValues((previous) => ({ ...previous, [name]: type === 'checkbox' ? checked : value }));
    setErrors((previous) => ({ ...previous, [name]: undefined }));
    if (status === 'error') setStatus('idle');
  }

  function inputProps(name) {
    return {
      id: name, name, value: values[name], onChange: update,
      'aria-invalid': Boolean(errors[name]),
      'aria-describedby': errors[name] ? `${name}-error` : undefined,
    };
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (submitting.current || status === 'success') return;
    const nextErrors = validateOrder(values);
    const validTopics = new Set(['consultation', ...products.map((item) => String(item.id)), ...(cartAvailable ? ['cart'] : [])]);
    if (!validTopics.has(values.topic)) nextErrors.topic = 'Выберите доступную тему заявки.';
    setErrors(nextErrors);
    const first = Object.keys(nextErrors)[0];
    if (first) {
      formRef.current?.elements.namedItem(first)?.focus();
      return;
    }
    submitting.current = true;
    setStatus('sending');
    try {
      const result = await submitOrder(values);
      setOrderId(result.id);
      if (values.topic === 'cart' && cartAvailable) clearCart();
      setValues({ ...emptyOrder });
      setStatus('success');
    } catch {
      setStatus('error');
    } finally {
      submitting.current = false;
    }
  }

  return (
    <div className="page-shell">
      <header className="page-intro">
        <p>DualStack / Заявка</p>
        <h1>Оформление заявки</h1>
        <p>Укажите контактные данные и расскажите, что вам нужно.</p>
      </header>
      <section className="surface order-surface" aria-label="Форма заявки">
        {status === 'success' ? (
          <div className="notice" role="status">
            <h2>Демонстрационная заявка принята</h2>
            <p>Заявка подготовлена локально. Номер {orderId}.</p>
            <Link className="button button-primary" to="/catalog">В каталог</Link>
            <button className="button" type="button" onClick={() => setStatus('idle')}>Новая заявка</button>
          </div>
        ) : (
          <form ref={formRef} onSubmit={handleSubmit} noValidate className="order-form">
            {fromCart && <p className="notice">В корзине: {cartItems.length} поз. · {new Intl.NumberFormat('ru-RU').format(total)} ₽</p>}
            <fieldset disabled={status === 'sending'} className="order-fields">
              <FormField name="name" label="Имя" error={errors.name}>
                <input {...inputProps('name')} autoComplete="name" required />
              </FormField>
              <FormField name="email" label="E-mail" error={errors.email}>
                <input {...inputProps('email')} type="email" autoComplete="email" required />
              </FormField>
              <FormField name="phone" label="Телефон" error={errors.phone}>
                <input {...inputProps('phone')} type="tel" autoComplete="tel" placeholder="+7 (999) 123-45-67" required />
              </FormField>
              <FormField name="topic" label="Тема / услуга" error={errors.topic}>
                <select {...inputProps('topic')} required>
                  <option value="">Выберите тему</option>
                  {cartAvailable && <option value="cart">Заказ из корзины</option>}
                  {products.map((item) => (
                    <option key={item.id} value={String(item.id)}>{item.title}</option>
                  ))}
                  <option value="consultation">Общая консультация</option>
                </select>
              </FormField>
              <FormField name="comment" label="Комментарий" error={errors.comment}>
                <textarea {...inputProps('comment')} rows="4" required />
              </FormField>
              <div className="field">
                <label htmlFor="consent" className="consent-label">
                  <input id="consent" name="consent" type="checkbox" checked={values.consent} onChange={update}
                    aria-invalid={Boolean(errors.consent)} aria-describedby={errors.consent ? 'consent-error' : undefined} required />
                  Согласен на обработку данных для заявки
                </label>
                {errors.consent && <span className="field-error" id="consent-error">{errors.consent}</span>}
              </div>
              <button className="button button-primary" type="submit">{status === 'sending' ? 'Отправляем…' : 'Отправить заявку'}</button>
            </fieldset>
            <div role="status" aria-live="polite">
              {status === 'sending' && <p className="notice">Обрабатываем заявку…</p>}
              {status === 'error' && <p className="field-error">Не удалось создать заявку. Попробуйте ещё раз.</p>}
            </div>
          </form>
        )}
      </section>
    </div>
  );
}
