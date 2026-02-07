export const fetchProducts = async () => {
  const res = await fetch("https://dummyjson.com/products");
  return res.json();
};

export const fetchProductById = async (id: number) => {
  const res = await fetch(`https://dummyjson.com/products/${id}`);
  return res.json();
};
