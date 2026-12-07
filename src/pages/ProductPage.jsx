import { useEffect, useState } from 'react';
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  CardMedia,
  Chip,
  CircularProgress,
  Paper,
  Snackbar,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography
} from '@mui/material';
import { Link, useParams } from 'react-router-dom';
import { getProductById } from '../api/productsApi';
import { getCategoryLabel, getFinalProductPrice } from '../utils/productUtils';

function ProductPage({ onAddToCart }) {
  const { productId } = useParams();

  const [product, setProduct] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [reloadKey, setReloadKey] = useState(0);
  const [isAddedNoticeOpen, setIsAddedNoticeOpen] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    async function loadProduct() {
      try {
        setIsLoading(true);
        setError('');

        const loadedProduct = await getProductById(productId, {
          signal: controller.signal
        });

        setProduct(loadedProduct);
      } catch (err) {
        if (err.name === 'AbortError') {
          return;
        }
        setError(err.message || 'Не удалось загрузить товар.');
      } finally {
        setIsLoading(false);
      }
    }

    loadProduct();

    return () => {
      controller.abort();
    };
  }, [productId, reloadKey]);

  function handleRetry() {
    setReloadKey((prevKey) => prevKey + 1);
  }

  if (isLoading) {
    return (
      <main className="app-main">
        <Box sx={{ display: 'grid', placeItems: 'center', minHeight: 240 }}>
          <CircularProgress />
          <Typography sx={{ mt: 2 }}>Загрузка товара...</Typography>
        </Box>
      </main>
    );
  }

  if (error) {
    return (
      <main className="app-main">
        <Stack spacing={2}>
          <Alert severity="error">Не удалось загрузить товар: {error}</Alert>
          <Button
            variant="contained"
            onClick={handleRetry}
            sx={{ width: 'fit-content' }}
          >
            Попробовать снова
          </Button>
        </Stack>
      </main>
    );
  }

  if (!product) {
    return (
      <main className="app-main">
        <Paper elevation={2} sx={{ p: 4, display: 'grid', gap: 2 }}>
          <Typography variant="h5" component="h2">
            Товар не найден
          </Typography>
          <Typography color="text.secondary">
            Проверьте адрес страницы или вернитесь в каталог товаров WoodSpace.
          </Typography>
          <Button
            component={Link}
            to="/catalog"
            variant="contained"
            sx={{ width: 'fit-content' }}
          >
            Вернуться в каталог
          </Button>
        </Paper>
      </main>
    );
  }

  const finalPrice = getFinalProductPrice(product);

  return (
    <main className="app-main">
      <Stack spacing={3}>
        <Button
          component={Link}
          to="/catalog"
          variant="text"
          sx={{ width: 'fit-content' }}
        >
          ← Назад в каталог
        </Button>

        <Card
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: '400px 1fr' }
          }}
        >
          {product.image && (
            <CardMedia
              component="img"
              image={product.image}
              alt={product.title}
              sx={{
                height: { xs: 280, md: '100%' },
                objectFit: 'contain',
                backgroundColor: '#ffffff',
                p: 2
              }}
            />
          )}

          <CardContent sx={{ p: 3 }}>
            <Typography variant="h4" component="h1" gutterBottom fontWeight={700}>
              {product.title}
            </Typography>

            <Typography color="text.secondary" sx={{ mb: 2 }}>
              {product.description}
            </Typography>

            <Stack direction="row" spacing={1} useFlexGap flexWrap="wrap" sx={{ mb: 2.5 }}>
              <Chip label={getCategoryLabel(product.category)} variant="outlined" />
              <Chip
                label={product.isAvailable ? 'В наличии' : 'Под заказ'}
                color={product.isAvailable ? 'success' : 'default'}
              />
              <Chip
                label={`Рейтинг ★ ${product.rating}`}
                color="warning"
                variant="outlined"
              />
              {product.discountPercent > 0 && (
                <Chip label={`Скидка ${product.discountPercent}%`} color="error" />
              )}
            </Stack>

            <Box sx={{ mb: 3 }}>
              <Typography variant="h5" component="p" color="primary.main" fontWeight={700}>
                {finalPrice.toLocaleString('ru-RU')} руб.
              </Typography>
              {product.discountPercent > 0 && (
                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ textDecoration: 'line-through' }}
                >
                  Старая цена: {product.price.toLocaleString('ru-RU')} руб.
                </Typography>
              )}
            </Box>

            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
              <Button
                variant="contained"
                disabled={!product.isAvailable}
                onClick={() => {
                  onAddToCart(product);
                  setIsAddedNoticeOpen(true);
                }}
              >
                {product.isAvailable ? 'Добавить в корзину' : 'Нет в наличии'}
              </Button>
              <Button component={Link} to="/order" variant="outlined">
                Оформить заявку
              </Button>
            </Stack>
          </CardContent>
        </Card>

        {product.specs && product.specs.length > 0 && (
          <TableContainer component={Paper} elevation={1}>
            <Table aria-label="Характеристики товара">
              <TableHead>
                <TableRow>
                  <TableCell><strong>Параметр</strong></TableCell>
                  <TableCell><strong>Значение</strong></TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {product.specs.map((spec) => (
                  <TableRow key={spec.label}>
                    <TableCell>{spec.label}</TableCell>
                    <TableCell>{spec.value}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        )}
      </Stack>

      <Snackbar
        open={isAddedNoticeOpen}
        autoHideDuration={2500}
        onClose={() => setIsAddedNoticeOpen(false)}
      >
        <Alert severity="success" onClose={() => setIsAddedNoticeOpen(false)}>
          Товар «{product.title}» добавлен в корзину.
        </Alert>
      </Snackbar>
    </main>
  );
}

export default ProductPage;