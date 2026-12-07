import {
  Box,
  Button,
  FormControl,
  InputLabel,
  MenuItem,
  Paper,
  Select,
  TextField
} from '@mui/material';

function CatalogControls({
  searchQuery,
  selectedCategory,
  sortType,
  priceFrom,
  priceTo,
  onSearchChange,
  onCategoryChange,
  onSortChange,
  onPriceFromChange,
  onPriceToChange,
  onResetFilters
}) {
  return (
    <Paper
      component="section"
      aria-label="Управление каталогом"
      elevation={1}
      sx={{ p: 2.5, mb: 3 }}
    >
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: {
            xs: '1fr',
            sm: 'repeat(2, 1fr)',
            md: 'repeat(3, 1fr)'
          },
          gap: 2
        }}
      >
        <TextField
          label="Поиск товара"
          type="search"
          value={searchQuery}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Например, Верона"
          fullWidth
        />

        <FormControl fullWidth>
          <InputLabel id="category-filter-label">Категория</InputLabel>
          <Select
            labelId="category-filter-label"
            id="category-filter"
            value={selectedCategory}
            label="Категория"
            onChange={(event) => onCategoryChange(event.target.value)}
          >
            <MenuItem value="all">Все товары</MenuItem>
            <MenuItem value="popular">Популярные</MenuItem>
            <MenuItem value="new">Новинки</MenuItem>
            <MenuItem value="wardrobes">Шкафы для прихожей</MenuItem>
          </Select>
        </FormControl>

        <FormControl fullWidth>
          <InputLabel id="sort-select-label">Сортировка</InputLabel>
          <Select
            labelId="sort-select-label"
            id="sort-select"
            value={sortType}
            label="Сортировка"
            onChange={(event) => onSortChange(event.target.value)}
          >
            <MenuItem value="default">По умолчанию</MenuItem>
            <MenuItem value="price-asc">Сначала дешевле</MenuItem>
            <MenuItem value="price-desc">Сначала дороже</MenuItem>
            <MenuItem value="title-asc">По названию А-Я</MenuItem>
          </Select>
        </FormControl>

        <TextField
          label="Цена от (руб.)"
          type="number"
          value={priceFrom}
          onChange={(event) => onPriceFromChange(event.target.value)}
          placeholder="15000"
          inputProps={{ min: 0 }}
          fullWidth
        />

        <TextField
          label="Цена до (руб.)"
          type="number"
          value={priceTo}
          onChange={(event) => onPriceToChange(event.target.value)}
          placeholder="50000"
          inputProps={{ min: 0 }}
          fullWidth
        />

        <Button
          variant="outlined"
          type="button"
          onClick={onResetFilters}
          sx={{ height: '56px' }}
        >
          Сбросить фильтры
        </Button>
      </Box>
    </Paper>
  );
}

export default CatalogControls;