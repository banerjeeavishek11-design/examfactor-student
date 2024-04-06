import api from './axios.config';
import { host, storyService } from '../environment/Environment';

export const storyList = async (token, categoryId, examId) => {
  return await api.get(`${storyService}/v1/stories`, {
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
      Host: host,
    },
    params: {
      size: 10,
      page: 0,
      active: true,
      status: 'ACTIVE',
      dateCriteria: 'YES',
      categoryId,
      examId,
      active: true,
    },
  });
};
