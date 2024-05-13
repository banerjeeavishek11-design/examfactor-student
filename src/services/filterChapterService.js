import api from './axios.config';
import { studentService } from '../environment/Environment';

// export const getChaptersWithTopics = async (token, subjectId) => {
//   return await api.get(
//     `${chooseYourGoalServive}/v1/subjects/${subjectId}/chapters`,
//     {
//       headers: {
//         "Content-Type": "application/json",
//         Authorization: `Bearer ${token}`,
//         Host: host,
//       },
//     }
//   );
// };

export const getChaptersWithTopics = async (token, subjectId) => {
  return await api.get(`${studentService}/v1/my-bookmark/subject-chapter/${subjectId}`, {
    params: { action: 'all-chapter' },
  });
};

export const getbookMarkedQuestionsListAfterSearch = async (token, queryParams) => {
  return await api.get(`${studentService}/v1/my-bookmark`, {
    params: queryParams,
  });
};
