import api from './axios.config';
import { host, studentService } from '../environment/Environment';

export const getNotificationApi = async (token) => {
  return await api.post(`${studentService}/v1/view-notifications`, {
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
      Host: host,
    },
  });
};
