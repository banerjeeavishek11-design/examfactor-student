import api from './axios.config';
import { host, productService } from '../environment/Environment';

export const getProductsData = async (token, params) => {
  return await api.get(
    `${productService}/v1/products`,
    { params },
    {
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
        Host: host,
      },
    }
  );
};

export const getProductsByProductId = async (productId) => {
  return await api.get(`${productService}/v1/products/${productId}`);
};

export const getPurchasedProductList = async (token, productIds) => {
  return await api.get(
    `${productService}/v1/products?productIds=${productIds.join('&productIds=')}`,
    {
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
        Host: host,
      },
    }
  );
};

export const getSylabusByProductId = async (token, productId) => {
  return await api.get(`${productService}/v1/products/${productId}/syllabus`, {
    headers: {
      'Content-Type': 'application/octet-stream',
      Authorization: `Bearer ${token}`,
      Host: host,
    },
  });
};
