import { useEffect, useState } from 'react';
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Paper,
  Stack,
  Typography
} from '@mui/material';
import { Link } from 'react-router-dom';
import { getProducts } from '../api/productsApi';
import ProductCard from '../components/ProductCard';

function HomePage({ onAddToCart }) {
  const [popularProducts, setPopularProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();

    async function loadPopular() {
      try {
        setIsLoading(true);
        const allProducts = await getProducts({ signal: controller.signal });
        setPopularProducts(
          allProducts.filter((item) => item.category === 'popular').slice(0, 3)
        );
      } catch (err) {
        if (err.name !== 'AbortError') {
          setPopularProducts([]);
        }
      } finally {
        setIsLoading(false);
      }
    }

    loadPopular();

    return () => {
      controller.abort();
    };
  }, []);

  return (
    <main className="app-main">
      <Stack spacing={4}>
        <Paper
          elevation={2}
          sx={{
            p: { xs: 3, md: 5 },
            backgroundColor: '#1f2937',
            color: '#ffffff'
          }}
        >
          <Box sx={{ display: 'grid', gap: 2, maxWidth: 720 }}>
            <Typography variant="h3" component="h1" fontWeight={700}>
              Мебель и гардеробные системы WoodSpace
            </Typography>
            <Typography variant="body1" sx={{ color: '#e5e7eb' }}>
              Современные шкафы-купе, распашные модели и модульные гардеробные с индивидуальной планировкой и гарантией до 36 месяцев.
            </Typography>
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ pt: 1 }}>
              <Button
                component={Link}
                to="/catalog"
                variant="contained"
                size="large"
              >
                Перейти в каталог
              </Button>
              <Button
                component={Link}
                to="/order"
                variant="outlined"
                color="inherit"
                size="large"
              >
                Заказать расчёт
              </Button>
            </Stack>
          </Box>
        </Paper>

        <Alert severity="info">
          <strong>Специальное предложение:</strong> используйте промокод{' '}
          <strong>WOOD15</strong> в корзине, чтобы получить дополнительную скидку 15% на весь заказ.
        </Alert>

        <Box component="section">
          <Typography variant="h5" component="h2" gutterBottom fontWeight={600}>
            Популярные модели
          </Typography>

          {isLoading ? (
            <Box sx={{ display: 'grid', placeItems: 'center', py: 4 }}>
              <CircularProgress />
            </Box>
          ) : (
            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(270px, 1fr))',
                gap: 3
              }}
            >
              {popularProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAddToCart={onAddToCart}
                />
              ))}
            </Box>
          )}
        </Box>
      </Stack>
    </main>
  );
}

export default HomePage;