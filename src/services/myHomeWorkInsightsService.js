import api from './axios.config';
import { host, studentService } from '../environment/Environment';

export const myHomeWorkInsightDetails = async (token, subjectId) => {
  return await api.get(`${studentService}/v1/my-subject-insight/${subjectId}/assessmentdetails`, {
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
      Host: host,
    },
  });
};
