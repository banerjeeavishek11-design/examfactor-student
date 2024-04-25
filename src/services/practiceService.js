import api from './axios.config';
import {
  chooseYourGoalServive,
  host,
  studentService,
  masterDataService,
} from '../environment/Environment';

export const chaptersList = async (token, subjectId) => {
  return await api.get(`${chooseYourGoalServive}/v1/subjects/${subjectId}/chapters`, {
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
      Host: host,
    },
  });
};

export const neoChaptersList = async (token, subjectId) => {
  // console.log('tokennn', token);
  // console.log('subjectId', subjectId);
  return await api.get(`${masterDataService}/v1/subjects/${subjectId}`, {
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
      Host: host,
    },
    params: {
      query: 'mapped_diagnostic_subtopic',
    },
  });
};

export const diagnosticworks = async (token, _subjectId) => {
  return await api.get(`${studentService}/v1/diagnosticworks`, {
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
      Host: host,
    },
    params: {
      query: 'mapped_diagnostic_subtopic',
      ..._subjectId,
    },
  });
};

export const getDiagnosticsDetails = async (token, _query) => {
  return await api.get(`${studentService}/v1/my-diagnostics`, {
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
      Host: host,
    },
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
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
        Host: host,
      },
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
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
      Host: host,
    },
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
  examCode
) => {
  return await api.post(
    `${studentService}/v1/practices`,
    {
      // practiceType: "ADDAPTIVE",
      categoryCode,
      examCode,
      gradeCode: 'CBSE_CLASS_12',
      subjectCode,
      unitCode,
      chapterCode,
      selectedTopicCodes,
    },
    {
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
        Host: host,
      },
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
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
        Host: host,
      },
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
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
        Host: host,
      },
      params: {
        action,
        active: true,
      },
    }
  );
};

export const practiceById = async (token, practiceId) => {
  return await api.get(`${studentService}/v1/practices/${practiceId}`, {
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
      Host: host,
    },
  });
};

export const summaryReport = async (token) => {
  return await api.get(`${studentService}/v1/my-summary-report`, {
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
      Host: host,
    },
  });
};
