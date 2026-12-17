import { useEffect, useRef } from 'react';
import { Route, Routes, useLocation } from 'react-router';
import { getProducts } from './api/productsApi.js';
import { Header, Footer } from './components/Layout.jsx';
import { ResourceState } from './components/ResourceState.jsx';
import { usePreferences } from './hooks/usePreferences.js';
import { useRequest } from './hooks/useRequest.js';
import { HomePage } from './pages/HomePage.jsx';
import { CatalogPage } from './pages/CatalogPage.jsx';
import { ProductPage } from './pages/ProductPage.jsx';
import { CartPage } from './pages/CartPage.jsx';
import { FavoritesPage } from './pages/FavoritesPage.jsx';
import OrderPage from './pages/OrderPage.jsx';
import { NotFoundPage } from './pages/NotFoundPage.jsx';

export function App() {
  const [preferences, setPreferences] = usePreferences();
  const resource = useRequest(getProducts);
  const products = resource.data || [];
  const location = useLocation();
  const previousPath = useRef(location.pathname);
  const main = useRef(null);
  const items = products.filter(product => product.isAvailable && preferences.cart.includes(product.id));
  const subtotal = items.reduce((sum, product) => sum + product.price, 0);
  const total = subtotal - (preferences.promo ? Math.round(subtotal / 10) : 0);

  useEffect(() => {
    if (previousPath.current === location.pathname) return;
    previousPath.current = location.pathname;
    window.scrollTo({ top: 0, behavior: 'instant' });
    main.current?.focus({ preventScroll: true });
  }, [location.pathname]);

  function addToCart(id) {
    if (!products.some(product => product.id === id && product.isAvailable)) return;
    setPreferences(current => current.cart.includes(id) ? current : { ...current, cart: [...current.cart, id] });
  }

  function removeFromCart(id) {
    setPreferences(current => {
      const cart = current.cart.filter(item => item !== id);
      return { ...current, cart, promo: cart.length > 0 && current.promo };
    });
  }

  function toggleFavorite(id) {
    setPreferences(current => {
      const favorites = current.favorites.includes(id)
        ? current.favorites.filter(item => item !== id)
        : [...current.favorites, id];
      return { ...current, favorites };
    });
  }

  const actions = { cart: preferences.cart, favorites: preferences.favorites, onFavorite: toggleFavorite, onAdd: addToCart };
  const toggleTheme = () => setPreferences(current => ({ ...current, theme: current.theme === 'dark' ? 'light' : 'dark' }));
  const setPromo = promo => setPreferences(current => ({ ...current, promo }));
  const clearCart = () => setPreferences(current => ({ ...current, cart: [], promo: false }));

  return <>
    <a className="skip-link" href="#main">К основному содержанию</a>
    <Header count={items.length} theme={preferences.theme} onTheme={toggleTheme} />
    <main id="main" ref={main} tabIndex={-1}>
      <Routes>
        <Route path="/" element={<HomePage resource={resource} actions={actions} />} />
        <Route path="/catalog" element={<CatalogPage resource={resource} actions={actions} />} />
        <Route path="/catalog/:productId" element={<ProductPage actions={actions} />} />
        <Route path="/favorites" element={<FavoritesPage resource={resource} actions={actions} />} />
        <Route path="/cart" element={<ResourceState resource={resource}><CartPage items={items} subtotal={subtotal} total={total} promo={preferences.promo} onPromo={setPromo} onRemove={removeFromCart} /></ResourceState>} />
        <Route path="/order" element={<ResourceState resource={resource}><OrderPage key={location.search} products={products} cartItems={items} total={total} clearCart={clearCart} /></ResourceState>} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </main>
    <Footer />
  </>;
}
