export async function fetchProducts(limit = 12, sort = 'desc') {
  try {
    const res = await fetch(`https://dummyjson.com/products?limit=${limit}&sort=${sort}`);
    const data = await res.json();
    return data.products;
  } catch (error) {
    console.error('Failed to fetch products:', error);
    return [];
  }
}
