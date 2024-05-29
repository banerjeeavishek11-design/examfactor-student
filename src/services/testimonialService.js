import api from './axios.config';
import { testimonialService } from '../environment/Environment';

export const testimonialList = async (token, params) => {
  return await api.get(`${testimonialService}/v1/testimonial`, {
    params: params,
  });
};
