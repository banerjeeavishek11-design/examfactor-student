import api from './axios.config';
import { studentService } from '../environment/Environment';

export const subjectPreparednessList = async (token, subjectCode, gradeId) => {
  return await api.get(`${studentService}/v1/my-summary-report`, {
    params: {
      active: true,
      subjectCode: subjectCode || undefined,
      gradeId,
    },
  });
};

export const subjectInsightDetails = async (token, subjectCode) => {
  return await api.get(`${studentService}/v1/my-subject-insight/${subjectCode}`, {
    params: {
      active: true,
    },
  });
};

export const getTestMockSummaryReport = async () => {
  return await api.get(`${studentService}/v1/my-summary-report/mock`, {});
};
