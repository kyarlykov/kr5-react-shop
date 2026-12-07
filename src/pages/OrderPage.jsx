import { useEffect, useState } from 'react';
import {
  Alert,
  Box,
  Button,
  Checkbox,
  FormControl,
  FormControlLabel,
  FormHelperText,
  InputLabel,
  MenuItem,
  Paper,
  Select,
  Stack,
  Typography
} from '@mui/material';
import FormField from '../components/FormField';
import { validateOrderForm } from '../utils/formValidation';

const ORDER_DRAFT_STORAGE_KEY = 'woodspace-order-draft';

const initialFormData = {
  name: '',
  email: '',
  phone: '',
  topic: 'product',
  comment: '',
  agreement: false
};

function OrderPage({ cartItems = [], onOrderSuccess }) {
  const [formData, setFormData] = useState(() => {
    const savedDraft = localStorage.getItem(ORDER_DRAFT_STORAGE_KEY);
    if (!savedDraft) {
      return initialFormData;
    }

    try {
      const parsedDraft = JSON.parse(savedDraft);
      return {
        ...initialFormData,
        ...parsedDraft
      };
    } catch {
      localStorage.removeItem(ORDER_DRAFT_STORAGE_KEY);
      return initialFormData;
    }
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formMessage, setFormMessage] = useState('');
  const [isSuccessAlert, setIsSuccessAlert] = useState(false);

  const errors = validateOrderForm(formData);
  const isFormValid = Object.keys(errors).length === 0;

  useEffect(() => {
    localStorage.setItem(ORDER_DRAFT_STORAGE_KEY, JSON.stringify(formData));
  }, [formData]);

  function handleFieldChange(event) {
    const { name, value, type, checked } = event.target;
    setFormData((prevFormData) => ({
      ...prevFormData,
      [name]: type === 'checkbox' ? checked : value
    }));
    setFormMessage('');
  }

  function handleSubmit(event) {
    event.preventDefault();
    setIsSubmitted(true);

    if (!isFormValid) {
      setIsSuccessAlert(false);
      setFormMessage('Проверьте правильность заполнения полей формы.');
      return;
    }

    const orderNumber = Math.floor(1000 + Math.random() * 9000);
    console.table({ ...formData, itemsCount: cartItems.length });

    setIsSuccessAlert(true);
    setFormMessage(
      `Заявка №${orderNumber} успешно оформлена! Менеджер WoodSpace свяжется с вами в ближайшее время.`
    );

    localStorage.removeItem(ORDER_DRAFT_STORAGE_KEY);
    localStorage.removeItem('woodspace_promo');
    setFormData(initialFormData);
    setIsSubmitted(false);

    if (onOrderSuccess) {
      onOrderSuccess();
    }
  }

  const cartTotalCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const cartSubtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <main className="app-main">
      <Paper
        component="section"
        elevation={2}
        sx={{ p: { xs: 3, md: 4 }, display: 'grid', gap: 3 }}
      >
        <Box>
          <Typography variant="h4" component="h1" gutterBottom fontWeight={700}>
            Оформление заявки
          </Typography>
          <Typography color="text.secondary">
            Заполните форму для расчёта проекта или оформления заказа. Черновик автоматически сохраняется в браузере.
          </Typography>
        </Box>

        {cartTotalCount > 0 && (
          <Alert severity="info">
            В вашей корзине <strong>{cartTotalCount} шт.</strong> на сумму{' '}
            <strong>{cartSubtotal.toLocaleString('ru-RU')} руб.</strong>{' '}
            ({cartItems.map((item) => `${item.title} × ${item.quantity}`).join(', ')})
          </Alert>
        )}

        <Box
          component="form"
          onSubmit={handleSubmit}
          noValidate
          sx={{ display: 'grid', gap: 1.5 }}
        >
          <FormField
            label="Имя"
            name="name"
            value={formData.name}
            error={isSubmitted ? errors.name : ''}
            onChange={handleFieldChange}
            placeholder="Введите ваше имя"
          />

          <FormField
            label="E-mail"
            name="email"
            type="email"
            value={formData.email}
            error={isSubmitted ? errors.email : ''}
            onChange={handleFieldChange}
            placeholder="example@mail.ru"
          />

          <FormField
            label="Телефон"
            name="phone"
            type="tel"
            value={formData.phone}
            error={isSubmitted ? errors.phone : ''}
            onChange={handleFieldChange}
            placeholder="+7 (900) 000-00-00"
          />

          <FormControl
            fullWidth
            error={Boolean(isSubmitted && errors.topic)}
            sx={{ mb: 1 }}
          >
            <InputLabel id="order-topic-label">Тема заявки</InputLabel>
            <Select
              labelId="order-topic-label"
              id="order-topic"
              name="topic"
              value={formData.topic}
              label="Тема заявки"
              onChange={handleFieldChange}
            >
              <MenuItem value="product">Заказ товара</MenuItem>
              <MenuItem value="consultation">Консультация дизайнера</MenuItem>
              <MenuItem value="delivery">Доставка и сборка</MenuItem>
            </Select>
            <FormHelperText>{(isSubmitted && errors.topic) || ' '}</FormHelperText>
          </FormControl>

          <FormField
            label="Комментарий и желаемые размеры"
            name="comment"
            value={formData.comment}
            error={isSubmitted ? errors.comment : ''}
            onChange={handleFieldChange}
            placeholder="Укажите размеры ниши, цвет корпуса или пожелания по доставке"
            as="textarea"
          />

          <FormControl error={Boolean(isSubmitted && errors.agreement)}>
            <FormControlLabel
              control={
                <Checkbox
                  name="agreement"
                  checked={formData.agreement}
                  onChange={handleFieldChange}
                />
              }
              label="Я согласен на обработку персональных данных"
            />
            <FormHelperText>
              {(isSubmitted && errors.agreement) || ' '}
            </FormHelperText>
          </FormControl>

          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
            <Button variant="contained" type="submit">
              Отправить заявку
            </Button>
            <Button
              variant="outlined"
              type="button"
              onClick={() => {
                setFormData(initialFormData);
                setFormMessage('');
                setIsSubmitted(false);
                localStorage.removeItem(ORDER_DRAFT_STORAGE_KEY);
              }}
            >
              Очистить черновик
            </Button>
          </Stack>

          {formMessage && (
            <Alert severity={isSuccessAlert ? 'success' : 'warning'} sx={{ mt: 1 }}>
              {formMessage}
            </Alert>
          )}
        </Box>
      </Paper>
    </main>
  );
}

export default OrderPage;