import api from './axios.config';
import { assessmentService, host, studentService } from '../environment/Environment';

export const getAssessmentsData = async (token, parameters) => {
  return await api.get(`${assessmentService}/v1/assessments`, {
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
      Host: host,
    },
    params: parameters,
  });
};

export const getAssessmentsByAssessmentId = async (token, queryParams, assessmentId) => {
  return await api.get(`${assessmentService}/v1/assessments/${assessmentId}`, {
    params: queryParams,
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
      Host: host,
    },
  });
};

export const getAssessmentsByAssessmentIdAndProductId = async (token, assessmentIdAndProductId) => {
  console.log('assessmentIdAndProductId', assessmentIdAndProductId);
  return await api.post(`${studentService}/v1/my-assessments`, assessmentIdAndProductId, {
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
      Host: host,
    },
  });
};

export const getAssessmentsByAssessmentIdB2b = async (token, assessmentIdObj) => {
  // console.log('assessmentId', assessmentIdObj);
  console.log('tken', token);
  return await api.post(`${studentService}/v1/my-classWork`, assessmentIdObj, {
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
      Host: host,
    },
  });
};
