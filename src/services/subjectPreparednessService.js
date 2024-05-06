import api from './axios.config';
import { host, studentService } from '../environment/Environment';

export const subjectPreparednessList = async (token, subjectCode, gradeId) => {
  return await api.get(`${studentService}/v1/my-summary-report`, {
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
      Host: host,
    },
    params: {
      active: true,
      subjectCode: subjectCode || undefined,
      gradeId,
    },
  });
};

export const subjectInsightDetails = async (token, subjectCode) => {
  return await api.get(`${studentService}/v1/my-subject-insight/${subjectCode}`, {
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
      Host: host,
    },
    params: {
      active: true,
    },
  });
};

export const getTestMockSummaryReport = async (token) => {
  return await api.get(`${studentService}/v1/my-summary-report/mock`, {
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
      Host: host,
    },
  });
};
