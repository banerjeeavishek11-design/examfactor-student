import api from './axios.config';
import { studentService } from '../environment/Environment';

export const mySubjectInsightDetails = async (token, subjectId) => {
  return await api.get(
    `${studentService}/v1/my-subject-insight/${subjectId}/assessmentdetails`,
    {}
  );
};

export const mySumaryMockDetails = async () => {
  return await api.get(`${studentService}/v1/my-summary-report/mock`, {});
};
