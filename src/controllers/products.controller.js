import { getAll, getById, add } from '../services/products.service.js';

export const getProducts = (_req, res) => {
  res.json(getAll());
};

export const getProduct = (req, res) => {
  const product = getById(req.params.id);
  if (!product) return res.status(404).json({ message: 'Product not found' });
  res.json(product);
};

export const createProduct = (req, res) => {
  const newProduct = add({
    name: req.body.name,
    price: req.body.price,
  });
  res.status(201).json(newProduct);
};