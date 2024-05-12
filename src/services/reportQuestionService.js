import api from './axios.config';
import { studentService } from '../environment/Environment';

export const reportIndividualQuestions = async (token, values) => {
  return await api.post(`${studentService}/v1/my-report-question`, values, {});
};

export const getViewReportByStudentClassWorkId = async (token, studentClassWorkId) => {
  return await api.get(`${studentService}/v1/my-classWork/${studentClassWorkId}`, {});
};
