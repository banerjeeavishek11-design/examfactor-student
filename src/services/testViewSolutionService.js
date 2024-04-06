import api from './axios.config';
import { host, studentService } from '../environment/Environment';

export const testAllQuestionSolution = async (token, assessmentId) => {
  return await api.get(`${studentService}/v1/my-assessments/${assessmentId}`, {
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
      Host: host,
    },
  });
};
