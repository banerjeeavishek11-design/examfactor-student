import api from './axios.config';
import { studentService } from '../environment/Environment';

export const mySubjectInsightDetails = async (token, subjectId) => {
  return await api.get(
    `${studentService}/v1/my-subject-insight/${subjectId}/assessmentdetails`,
    {}
  );
};

export const mySubjectInsightScores = async (subjectId) => {
  return await api.get(`${studentService}/v1/my-subject-insight/${subjectId}/chapters?q=st`, {});
};

export const mySumaryMockDetails = async () => {
  return await api.get(`${studentService}/v1/my-summary-report/mock`, {});
};

export const mySubjectInsightTimeSpent = async (subjectId) => {
  return await api.get(`${studentService}/v1/my-subject-insight/time/spend/${subjectId}`, {});
};
