import { useState } from 'react';
import {
  Alert,
  Box,
  Button,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography
} from '@mui/material';
import { Link } from 'react-router-dom';

const PROMO_STORAGE_KEY = 'woodspace_promo';

function CartPage({
  cartItems,
  onChangeQuantity,
  onRemoveItem,
  onClearCart
}) {
  const [promoCode, setPromoCode] = useState(
    () => localStorage.getItem(PROMO_STORAGE_KEY) || ''
  );
  const [appliedPromo, setAppliedPromo] = useState(
    () => localStorage.getItem(PROMO_STORAGE_KEY) || ''
  );
  const [promoStatus, setPromoStatus] = useState('');

  const totalCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const discount = appliedPromo === 'WOOD15' ? Math.round(subtotal * 0.15) : 0;
  const finalTotal = subtotal - discount;

  function handleApplyPromo(event) {
    event.preventDefault();
    const normalized = promoCode.trim().toUpperCase();

    if (normalized === 'WOOD15') {
      setAppliedPromo('WOOD15');
      localStorage.setItem(PROMO_STORAGE_KEY, 'WOOD15');
      setPromoStatus('Промокод WOOD15 применён! Скидка 15% активирована.');
    } else if (normalized === '') {
      setAppliedPromo('');
      localStorage.removeItem(PROMO_STORAGE_KEY);
      setPromoStatus('Промокод сброшен.');
    } else {
      setPromoStatus('Неверный промокод. Используйте WOOD15.');
    }
  }

  if (cartItems.length === 0) {
    return (
      <main className="app-main">
        <Paper elevation={2} sx={{ p: 4, display: 'grid', gap: 2 }}>
          <Typography variant="h4" component="h1">
            Корзина покупок
          </Typography>
          <Typography color="text.secondary">
            Ваша корзина пока пуста. Перейдите в каталог, чтобы выбрать шкаф-купе или гардеробную систему.
          </Typography>
          <Button
            component={Link}
            to="/catalog"
            variant="contained"
            sx={{ width: 'fit-content' }}
          >
            Перейти в каталог
          </Button>
        </Paper>
      </main>
    );
  }

  return (
    <main className="app-main">
      <Stack spacing={3}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2 }}>
          <Typography variant="h4" component="h1" fontWeight={700}>
            Корзина покупок ({totalCount} шт.)
          </Typography>
          <Button
            variant="outlined"
            color="error"
            onClick={() => {
              onClearCart();
              localStorage.removeItem(PROMO_STORAGE_KEY);
              setAppliedPromo('');
              setPromoCode('');
            }}
          >
            Очистить корзину
          </Button>
        </Box>

        <TableContainer component={Paper} elevation={1}>
          <Table aria-label="Товары в корзине">
            <TableHead>
              <TableRow>
                <TableCell><strong>Товар</strong></TableCell>
                <TableCell><strong>Цена</strong></TableCell>
                <TableCell><strong>Количество</strong></TableCell>
                <TableCell><strong>Сумма</strong></TableCell>
                <TableCell align="right"><strong>Действие</strong></TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {cartItems.map((item) => (
                <TableRow key={item.id}>
                  <TableCell>
                    <Typography
                      component={Link}
                      to={`/catalog/${item.id}`}
                      sx={{ color: 'primary.main', textDecoration: 'none', fontWeight: 600 }}
                    >
                      {item.title}
                    </Typography>
                  </TableCell>
                  <TableCell>{item.price.toLocaleString('ru-RU')} руб.</TableCell>
                  <TableCell>
                    <Stack direction="row" spacing={1} alignItems="center">
                      <Button
                        size="small"
                        variant="outlined"
                        onClick={() => onChangeQuantity(item.id, -1)}
                      >
                        −
                      </Button>
                      <Typography>{item.quantity}</Typography>
                      <Button
                        size="small"
                        variant="outlined"
                        onClick={() => onChangeQuantity(item.id, 1)}
                      >
                        +
                      </Button>
                    </Stack>
                  </TableCell>
                  <TableCell>
                    <strong>{(item.price * item.quantity).toLocaleString('ru-RU')} руб.</strong>
                  </TableCell>
                  <TableCell align="right">
                    <Button
                      size="small"
                      color="error"
                      onClick={() => onRemoveItem(item.id)}
                    >
                      Удалить
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>

        <Paper elevation={2} sx={{ p: 3, display: 'grid', gap: 2 }}>
          <Typography variant="h6" component="h2">
            Промокод и итоговый расчёт
          </Typography>

          <Box
            component="form"
            onSubmit={handleApplyPromo}
            sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}
          >
            <TextField
              label="Промокод (WOOD15)"
              size="small"
              value={promoCode}
              onChange={(event) => setPromoCode(event.target.value)}
              placeholder="WOOD15"
            />
            <Button type="submit" variant="outlined">
              Применить
            </Button>
          </Box>

          {promoStatus && (
            <Alert severity={appliedPromo === 'WOOD15' ? 'success' : 'warning'}>
              {promoStatus}
            </Alert>
          )}

          <Box>
            <Typography>
              Стоимость товаров: <strong>{subtotal.toLocaleString('ru-RU')} руб.</strong>
            </Typography>
            <Typography>
              Скидка по промокоду: <strong>{discount > 0 ? `−${discount.toLocaleString('ru-RU')} руб.` : '0 руб.'}</strong>
            </Typography>
            <Typography variant="h5" sx={{ mt: 1 }} fontWeight={700}>
              Итого к оплате: {finalTotal.toLocaleString('ru-RU')} руб.
            </Typography>
          </Box>

          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
            <Button component={Link} to="/order" variant="contained">
              Перейти к оформлению
            </Button>
            <Button component={Link} to="/catalog" variant="outlined">
              Продолжить покупки
            </Button>
          </Stack>
        </Paper>
      </Stack>
    </main>
  );
}

export default CartPage;