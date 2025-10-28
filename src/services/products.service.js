let products = [
  { id: 1, name: 'Product One', price: 29.99 },
  { id: 2, name: 'Product Two', price: 49.99 },
];

export const getAll = () => products;

export const getById = (id) =>
  products.find(p => p.id === parseInt(id));

export const add = ({ name, price }) => {
  const newProduct = {
    id: products.length + 1,
    name,
    price,
  };
  products.push(newProduct);
  return newProduct;
};