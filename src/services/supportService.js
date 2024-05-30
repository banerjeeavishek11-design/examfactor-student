import api from './axios.config';
import { faqService } from '../environment/Environment';

export const getSupportData = async (params) => {
  return await api.get(`${faqService}/v1/profile-support/frontend/faq`, {
    params: params,
  });
};
