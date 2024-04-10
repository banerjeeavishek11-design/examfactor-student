import api from './axios.config';
import { host, studentService } from '../environment/Environment';

export const bookMarkedQuestionsList = async (token, subjectCode) => {
  return await api.get(`${studentService}/v1/my-bookmark`, {
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
      Host: host,
    },
    params: {
      subjectCode,
      active: true,
    },
  });
};

export const bookmarkIndividualQuestions = async (token, quesId) => {
  return await api.post(`${studentService}/v1/my-bookmark`, quesId, {
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
      Host: host,
    },
  });
};

export const removeBookmarksQuestions = async (token, questionId) => {
  return await api.patch(
    `${studentService}/v1/my-bookmark/${questionId}?action=undoBookmark`,
    null,
    {
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
        Host: host,
      },
    }
  );
};
