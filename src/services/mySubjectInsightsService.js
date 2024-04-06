import api from './axios.config';
import { host, studentService } from '../environment/Environment';

export const mySubjectInsightDetails = async (token, subjectId) => {
  return await api.get(`${studentService}/v1/my-subject-insight/${subjectId}/assessmentdetails`, {
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
      Host: host,
    },
  });
};

export const mySumaryMockDetails = async (token) => {
  return await api.get(`${studentService}/v1/my-summary-report/mock`, {
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
      Host: host,
    },
  });
};
