import api from './axios.config';
import {
  chooseYourGoalServive,
  studentService,
  masterDataService,
} from '../environment/Environment';

export const chaptersList = async (token, subjectId) => {
  return await api.get(`${chooseYourGoalServive}/v1/subjects/${subjectId}/chapters`, {});
};

export const neoChaptersList = async (token, subjectId) => {
  return await api.get(`${masterDataService}/v1/subjects/${subjectId}`, {
    params: {
      query: 'mapped_diagnostic_subtopic',
    },
  });
};

export const diagnosticworks = async (token, _subjectId) => {
  return await api.get(`${studentService}/v1/diagnosticworks`, {
    params: {
      query: 'mapped_diagnostic_subtopic',
      ..._subjectId,
    },
  });
};

export const getDiagnosticsDetails = async (token, _query) => {
  return await api.get(`${studentService}/v1/my-diagnostics`, {
    params: {
      query: 'mapped_diagnostic_subtopic',
      ..._query,
    },
  });
};

export const topicsList = async (token, subjectId, unitId, chapterId) => {
  return await api.get(
    `${chooseYourGoalServive}/v1/subjects/${subjectId}/units/${unitId}/chapters/${chapterId}`,
    {
      params: {
        active: true,
      },
    }
  );
};

export const chapterProgress = async (
  token,
  categoryCode,
  subjectCode,
  unitCode,
  chapterCode,
  gradeCode,
  examCode
) => {
  return await api.get(`${studentService}/v1/practices`, {
    params: {
      categoryCode,
      gradeCode,
      subjectCode,
      unitCode,
      chapterCode,
      status: '',
      active: true,
      size: 1,
      page: 0,
      sort: 'rowCreatedDate dsc',
      examCode,
    },
  });
};

export const questionList = async (
  token,
  categoryCode,
  subjectCode,
  unitCode,
  chapterCode,
  selectedTopicCodes,
  gradeCode
) => {
  return await api.post(
    `${studentService}/v1/practices`,
    {
      // practiceType: "ADDAPTIVE",
      categoryCode,
      gradeCode,
      subjectCode,
      unitCode,
      chapterCode,
      selectedTopicCodes,
    },
    {
      params: {
        active: true,
      },
    }
  );
};

export const resumeQuestion = async (token, practiceId, ids, action) => {
  /* console.log(token, practiceId, ids, action, 'sending api calling'); */
  return await api.patch(
    `${studentService}/v1/practices/${practiceId}`,
    { selectedTopicIds: ids },
    {
      params: {
        action,
        // active: true,
      },
    }
  );
};

export const verifyAnswer = async (token, practiceId, action, update) => {
  console.log(token, practiceId, action, update, 'sending api calling');
  return await api.patch(
    `${studentService}/v1/practices/${practiceId}`,
    { ...update },
    {
      params: {
        action: action || undefined,
        active: true,
      },
    }
  );
};

export const practiceById = async (token, practiceId) => {
  return await api.get(`${studentService}/v1/practices/${practiceId}`, {});
};

export const summaryReport = async () => {
  return await api.get(`${studentService}/v1/my-summary-report`, {});
};
