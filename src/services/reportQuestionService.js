import api from './axios.config';
import { host, studentService } from '../environment/Environment';

export const reportIndividualQuestions = async (token, values) => {
  return await api.post(`${studentService}/v1/my-report-question`, values, {
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
      Host: host,
    },
  });
};
