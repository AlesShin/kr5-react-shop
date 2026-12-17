export function ResourceState({ resource, children }) {
  if (resource.loading) return <section className="surface resource-state" role="status"><h2>Загружаем каталог</h2><p>Запрашиваем услуги и стартовые цены.</p></section>;
  if (resource.error) return <section className="surface resource-state"><div role="alert"><h2>Каталог недоступен</h2><p>Попробуйте загрузить данные ещё раз.</p></div><button className="button button-primary" onClick={resource.retry} type="button">Повторить загрузку</button></section>;
  return children;
}
