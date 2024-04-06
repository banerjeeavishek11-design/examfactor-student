import api from './axios.config';
import { host, studentService } from '../environment/Environment';

export const getMockReportDetails = async (token) => {
  return await api.get(`${studentService}/v1/my-products/mock/summary`, {
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
      Host: host,
    },
    params: {
      action: 'mock-summary',
      summary: true,
    },
  });
};
