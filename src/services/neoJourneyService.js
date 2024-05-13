import api from './axios.config';
import { studentService } from '../environment/Environment';

export const neoQuestionList = async (token, requiredBody) => {
  return await api.post(
    `${studentService}/v1/my-diagnostics`,
    {
      ...requiredBody,
    },
    {
      params: {
        active: true,
      },
    }
  );
};

export const resumeNeoJourney = async (token, id) => {
  return await api.patch(`${studentService}/v1/my-diagnostics/${id}?action=resume`, {
    params: {
      active: true,
    },
  });
};

export const submitNeoJourney = async (token, id, body) => {
  return await api.patch(
    `${studentService}/v1/my-diagnostics/${id}?action=nq`,
    { ...body },
    {
      params: {
        active: true,
      },
    }
  );
};

export const getDiagnosticsResult = async (token, id) => {
  return await api.get(`${studentService}/v1/my-diagnostics/${id}`, {});
};
