import api from './axios.config';
import { host, testimonialService } from '../environment/Environment';

export const testimonialList = async (token, params) => {
  return await api.get(`${testimonialService}/v1/testimonial`, {
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
      Host: host,
    },
    params: params,
  });
};
