import api from './axios.config';
import { assessmentService, studentService } from '../environment/Environment';

export const getAssessmentsData = async (token, parameters) => {
  return await api.get(`${assessmentService}/v1/assessments`, {
    params: parameters,
  });
};

export const getAssessmentsByAssessmentId = async (token, queryParams, assessmentId) => {
  return await api.get(`${assessmentService}/v1/assessments/${assessmentId}`, {
    params: queryParams,
  });
};

export const getAssessmentsByAssessmentIdAndProductId = async (token, assessmentIdAndProductId) => {
  return await api.post(`${studentService}/v1/my-assessments`, assessmentIdAndProductId, {});
};

export const getAssessmentsByAssessmentIdB2b = async (token, assessmentIdObj) => {
  return await api.post(`${studentService}/v1/my-classWork`, assessmentIdObj, {});
};
