import api from './axios.config';
import { orderService } from '../environment/Environment';

export const saveOrdersAfterPay = async (orderDetails) => {
  return await api.post(`${orderService}/v1/b2b/orders`, orderDetails);
};

export const savePurchaseProduct = async (orderId, requiredBody) => {
  return await api.patch(`${orderService}/v1/b2b/orders/${orderId}`, requiredBody, {
    params: { action: 'confirmation' },
  });
};

export const paymentStatus = async (orderId) => {
  return await api.get(`${orderService}/v1/b2b/orders/${orderId}`);
};

export const retryPaymentByOrderId = async (orderId) => {
  return await api.post(`${orderService}/v1/b2b/orders/retry/${orderId}`);
};
