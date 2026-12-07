import { useEffect, useState } from 'react';
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Snackbar,
  Stack,
  Typography
} from '@mui/material';
import { getProducts } from '../api/productsApi';
import CatalogControls from '../components/CatalogControls';
import ProductList from '../components/ProductList';
import { getPreparedProducts } from '../utils/productUtils';

function CatalogPage({ cartCount, onAddToCart }) {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [reloadKey, setReloadKey] = useState(0);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortType, setSortType] = useState('default');
  const [priceFrom, setPriceFrom] = useState('');
  const [priceTo, setPriceTo] = useState('');
  const [snackbarText, setSnackbarText] = useState('');

  useEffect(() => {
    const controller = new AbortController();

    async function loadProducts() {
      try {
        setIsLoading(true);
        setError('');

        const loadedProducts = await getProducts({
          signal: controller.signal
        });

        setProducts(loadedProducts);
      } catch (err) {
        if (err.name === 'AbortError') {
          return;
        }
        setError(err.message || 'Не удалось загрузить товары.');
      } finally {
        setIsLoading(false);
      }
    }

    loadProducts();

    return () => {
      controller.abort();
    };
  }, [reloadKey]);

  function handleRetry() {
    setReloadKey((prevKey) => prevKey + 1);
  }

  function handleResetFilters() {
    setSearchQuery('');
    setSelectedCategory('all');
    setSortType('default');
    setPriceFrom('');
    setPriceTo('');
  }

  function handleAddProduct(product) {
    onAddToCart(product);
    setSnackbarText(`Товар «${product.title}» добавлен в корзину.`);
  }

  const visibleProducts = getPreparedProducts(
    products,
    searchQuery,
    selectedCategory,
    sortType,
    priceFrom,
    priceTo
  );

  if (isLoading) {
    return (
      <main className="app-main">
        <Box sx={{ display: 'grid', placeItems: 'center', minHeight: 260 }}>
          <CircularProgress />
          <Typography sx={{ mt: 2 }}>Загрузка каталога WoodSpace...</Typography>
        </Box>
      </main>
    );
  }

  if (error) {
    return (
      <main className="app-main">
        <Box sx={{ display: 'grid', gap: 2 }}>
          <Alert severity="error">
            Не удалось загрузить каталог: {error}
          </Alert>
          <Button
            variant="contained"
            type="button"
            onClick={handleRetry}
            sx={{ width: 'fit-content' }}
          >
            Попробовать снова
          </Button>
        </Box>
      </main>
    );
  }

  return (
    <main className="app-main">
      <Box sx={{ mb: 3 }}>
        <Typography variant="h4" component="h1" gutterBottom fontWeight={700}>
          Каталог товаров WoodSpace
        </Typography>
        <Stack direction="row" spacing={3} flexWrap="wrap">
          <Typography color="text.secondary">
            Найдено товаров: <strong>{visibleProducts.length}</strong>
          </Typography>
          <Typography color="text.secondary">
            В корзине: <strong>{cartCount} шт.</strong>
          </Typography>
        </Stack>
      </Box>

      <CatalogControls
        searchQuery={searchQuery}
        selectedCategory={selectedCategory}
        sortType={sortType}
        priceFrom={priceFrom}
        priceTo={priceTo}
        onSearchChange={setSearchQuery}
        onCategoryChange={setSelectedCategory}
        onSortChange={setSortType}
        onPriceFromChange={setPriceFrom}
        onPriceToChange={setPriceTo}
        onResetFilters={handleResetFilters}
      />

      <ProductList
        products={visibleProducts}
        onAddToCart={handleAddProduct}
      />

      <Snackbar
        open={Boolean(snackbarText)}
        autoHideDuration={2500}
        onClose={() => setSnackbarText('')}
      >
        <Alert severity="success" onClose={() => setSnackbarText('')}>
          {snackbarText}
        </Alert>
      </Snackbar>
    </main>
  );
}

export default CatalogPage;