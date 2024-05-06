import api from './axios.config';
import { host, studentService } from '../environment/Environment';

export const reportIndividualQuestions = async (token, values) => {
  console.log('values', JSON.stringify(values, 2, 4));
  return await api.post(`${studentService}/v1/my-report-question`, values, {
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
      Host: host,
    },
  });
};

export const getViewReportByStudentClassWorkId = async (token, studentClassWorkId) => {
  return await api.get(`${studentService}/v1/my-classWork/${studentClassWorkId}`, {
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
      Host: host,
    },
  });
};
