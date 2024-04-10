import api from './axios.config';
import { host, studentService } from '../environment/Environment';

export const ratingApp = async (token, ratings) => {
  return await api.post(`${studentService}/v1/ratings`, ratings, {
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
      Host: host,
    },
  });
};
