const formatRubles = new Intl.NumberFormat('ru-RU');
export const money = amount => formatRubles.format(amount) + ' ₽';
export const priceLabel = product => product.isAvailable
  ? 'от ' + money(product.price) + (product.monthly ? '/мес' : '')
  : 'По запросу';

export const artwork = product => ({
  акции: 'case-corporate-480.webp',
  разработка: product.slug === 'ecommerce' ? 'case-store-480.webp' : 'case-corporate-480.webp',
  seo: 'case-workspace-480.webp',
  брендинг: 'case-identity-480.webp'
})[product.category] || 'case-corporate-480.webp';

export function filterProducts(products, { query, category, sort }) {
  const normalize = value => value.trim().toLocaleLowerCase('ru').replaceAll('ё', 'е');
  const needle = normalize(query);
  const matches = products.filter(product =>
    (!category || category === product.category) && normalize(product.title).includes(needle)
  );
  if (sort === 'name') return matches.sort((a, b) => a.title.localeCompare(b.title, 'ru'));
  if (sort === 'asc' || sort === 'desc') {
    const direction = sort === 'asc' ? 1 : -1;
    return matches.sort((a, b) => Number(b.isAvailable) - Number(a.isAvailable) || (a.price - b.price) * direction);
  }
  return matches;
}
