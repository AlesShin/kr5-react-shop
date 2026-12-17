const endpoint = import.meta.env.VITE_PRODUCTS_API_URL || import.meta.env.BASE_URL + 'products.json';

export async function getProducts({ signal } = {}) {
  const response = await fetch(endpoint, { signal, headers: { Accept: 'application/json' } });
  if (!response.ok) throw new Error('Каталог недоступен.');
  const products = await response.json();
  if (!Array.isArray(products) || products.some(product =>
    !product || !Number.isInteger(product.id) || typeof product.title !== 'string' ||
    typeof product.category !== 'string' || typeof product.categoryLabel !== 'string' ||
    typeof product.summary !== 'string' || typeof product.description !== 'string' ||
    typeof product.isAvailable !== 'boolean' || !Number.isFinite(product.price) ||
    !Array.isArray(product.bullets) || product.bullets.some(item => typeof item !== 'string')
  )) throw new Error('Каталог вернул некорректные данные.');
  return products;
}

export async function getProductById(id, options) {
  const products = await getProducts(options);
  return products.find(product => String(product.id) === String(id)) ?? null;
}
