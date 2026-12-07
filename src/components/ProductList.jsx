import { Alert, Box, Typography } from '@mui/material';
import ProductCard from './ProductCard';

function ProductList({ products, onAddToCart }) {
  if (products.length === 0) {
    return (
      <Alert severity="info">
        По выбранным условиям товары не найдены. Попробуйте изменить диапазон цен или сбросить фильтры.
      </Alert>
    );
  }

  return (
    <Box component="section" aria-labelledby="products-title">
      <Typography id="products-title" variant="h5" component="h2" gutterBottom>
        Список товаров
      </Typography>
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(270px, 1fr))',
          gap: 3
        }}
      >
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToCart={onAddToCart}
          />
        ))}
      </Box>
    </Box>
  );
}

export default ProductList;