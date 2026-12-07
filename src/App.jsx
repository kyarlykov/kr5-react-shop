import { useEffect, useState } from 'react';
import { Route, Routes } from 'react-router-dom';
import './App.css';
import Header from './components/Header';
import CartPage from './pages/CartPage';
import CatalogPage from './pages/CatalogPage';
import HomePage from './pages/HomePage';
import NotFoundPage from './pages/NotFoundPage';
import OrderPage from './pages/OrderPage';
import ProductPage from './pages/ProductPage';
import { getFinalProductPrice } from './utils/productUtils';

const CART_STORAGE_KEY = 'woodspace_cart';

function App() {
  const [cartItems, setCartItems] = useState(() => {
    try {
      const savedCart = localStorage.getItem(CART_STORAGE_KEY);
      return savedCart ? JSON.parse(savedCart) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
  }, [cartItems]);

  function handleAddToCart(product) {
    if (!product || !product.isAvailable) {
      return;
    }

    setCartItems((prevItems) => {
      const existingItem = prevItems.find((item) => item.id === product.id);
      if (existingItem) {
        return prevItems.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [
        ...prevItems,
        {
          id: product.id,
          title: product.title,
          price: getFinalProductPrice(product),
          image: product.image,
          quantity: 1
        }
      ];
    });
  }

  function handleChangeQuantity(productId, delta) {
    setCartItems((prevItems) =>
      prevItems
        .map((item) =>
          item.id === productId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }

  function handleRemoveFromCart(productId) {
    setCartItems((prevItems) => prevItems.filter((item) => item.id !== productId));
  }

  function handleClearCart() {
    setCartItems([]);
  }

  const cartTotalCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="app">
      <Header cartCount={cartTotalCount} />
      <Routes>
        <Route path="/" element={<HomePage onAddToCart={handleAddToCart} />} />
        <Route
          path="/catalog"
          element={
            <CatalogPage
              cartCount={cartTotalCount}
              onAddToCart={handleAddToCart}
            />
          }
        />
        <Route
          path="/catalog/:productId"
          element={<ProductPage onAddToCart={handleAddToCart} />}
        />
        <Route
          path="/order"
          element={
            <OrderPage
              cartItems={cartItems}
              onOrderSuccess={handleClearCart}
            />
          }
        />
        <Route
          path="/cart"
          element={
            <CartPage
              cartItems={cartItems}
              onChangeQuantity={handleChangeQuantity}
              onRemoveItem={handleRemoveFromCart}
              onClearCart={handleClearCart}
            />
          }
        />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
      <footer className="site-footer">
        <p>&copy; 2026 WoodSpace. Все права защищены.</p>
        <p>Дисциплина: Фронтенд и бэкенд разработка</p>
      </footer>
    </div>
  );
}

export default App;