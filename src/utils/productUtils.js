export function getFinalProductPrice(product) {
  if (!product.discountPercent) {
    return product.price;
  }
  return Math.round(product.price * (1 - product.discountPercent / 100));
}

export function getCategoryLabel(category) {
  const labels = {
    popular: 'Популярное',
    new: 'Новинка',
    wardrobes: 'Шкафы для прихожей'
  };
  return labels[category] || category;
}

export function searchProducts(products, query) {
  const normalizedQuery = query.trim().toLowerCase();

  if (normalizedQuery === '') {
    return products;
  }

  return products.filter((product) =>
    product.title.toLowerCase().includes(normalizedQuery)
  );
}

export function filterProductsByCategory(products, category) {
  if (category === 'all') {
    return products;
  }

  return products.filter((product) => product.category === category);
}

export function filterProductsByPrice(products, priceFrom, priceTo) {
  const minPrice = priceFrom !== '' ? Number(priceFrom) : null;
  const maxPrice = priceTo !== '' ? Number(priceTo) : null;

  return products.filter((product) => {
    const actualPrice = getFinalProductPrice(product);
    if (minPrice !== null && !Number.isNaN(minPrice) && actualPrice < minPrice) {
      return false;
    }
    if (maxPrice !== null && !Number.isNaN(maxPrice) && actualPrice > maxPrice) {
      return false;
    }
    return true;
  });
}

export function sortProducts(products, sortType) {
  const productsCopy = [...products];

  if (sortType === 'price-asc') {
    return productsCopy.sort(
      (a, b) => getFinalProductPrice(a) - getFinalProductPrice(b)
    );
  }

  if (sortType === 'price-desc') {
    return productsCopy.sort(
      (a, b) => getFinalProductPrice(b) - getFinalProductPrice(a)
    );
  }

  if (sortType === 'title-asc') {
    return productsCopy.sort((a, b) => a.title.localeCompare(b.title, 'ru'));
  }

  return productsCopy;
}

export function getPreparedProducts(
  products,
  query,
  category,
  sortType,
  priceFrom = '',
  priceTo = ''
) {
  let result = [...products];
  result = searchProducts(result, query);
  result = filterProductsByCategory(result, category);
  result = filterProductsByPrice(result, priceFrom, priceTo);
  result = sortProducts(result, sortType);
  return result;
}