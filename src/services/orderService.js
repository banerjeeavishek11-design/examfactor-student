import api from './axios.config';
import { host, orderService } from '../environment/Environment';

export const saveOrdersAfterPay = async (token, orderDetails) => {
  return await api.post(`${orderService}/v1/orders`, orderDetails, {
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
      Host: host,
    },
  });
};

export const savePurchaseProduct = async (token, orderId, requiredBody) => {
  return await api.patch(`${orderService}/v1/orders/${orderId}`, requiredBody, {
    params: { action: 'confirmation' },
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
      Host: host,
    },
  });
};

export const paymentStatus = async (token, orderId) => {
  return await api.get(`${orderService}/v1/orders/${orderId}`, {
    params: {
      active: true,
    },
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
      Host: host,
    },
  });
};

export const retryPaymentByOrderId = async (token, orderId) => {
  return await api.post(`${orderService}/v1/orders/retry/${orderId}`, {
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
      Host: host,
    },
  });
};
