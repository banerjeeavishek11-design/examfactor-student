import api from './axios.config';
import { studentService } from '../environment/Environment';

export const bookMarkedQuestionsList = async (token, subjectCode) => {
  return await api.get(`${studentService}/v1/my-bookmark`, {
    params: {
      subjectCode,
      active: true,
    },
  });
};

export const bookmarkIndividualQuestions = async (token, quesId) => {
  return await api.post(`${studentService}/v1/my-bookmark`, quesId, {});
};

export const removeBookmarksQuestions = async (token, questionId) => {
  return await api.patch(
    `${studentService}/v1/my-bookmark/${questionId}?action=undoBookmark`,
    null,
    {}
  );
};
