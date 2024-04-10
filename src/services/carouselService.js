import api from './axios.config';
import { carouselService, host } from '../environment/Environment';

export const carouselList = async (token, params) => {
  return await api.get(`${carouselService}/v1/carousel`, {
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
      Host: host,
    },
    params: params,
  });
};
