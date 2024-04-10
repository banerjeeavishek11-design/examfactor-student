const subTopicData = [
  {
    displaySeq: 1,
    completedStatus: 0,
    displayNames: [{ name: 'Sub Topic 1' }],
    strongArea: false,
  },
  {
    displaySeq: 2,
    completedStatus: 0,
    displayNames: [{ name: 'Sub Topic 2' }],
    strongArea: false,
  },
  {
    displaySeq: 3,
    completedStatus: 0,
    displayNames: [{ name: 'Sub Topic 3' }],
    strongArea: false,
  },
  {
    displaySeq: 4,
    completedStatus: 0,
    displayNames: [{ name: 'Sub Topic 4' }],
    strongArea: false,
  },
];

const topicsData = [
  {
    topicId: 1,
    completedStatus: 0,
    displayNames: [{ name: 'Topic 1' }],
    subTopics: subTopicData,
  },
  {
    topicId: 2,
    completedStatus: 0,
    displayNames: [{ name: 'Topic 2' }],
    subTopics: subTopicData,
  },
  {
    topicId: 3,
    completedStatus: 0,
    displayNames: [{ name: 'Topic 3' }],
    subTopics: subTopicData,
  },
  {
    topicId: 4,
    completedStatus: 0,
    displayNames: [{ name: 'Topic 4' }],
    subTopics: subTopicData,
  },
];

const stepperData = [
  {
    id: 1,
    name: 'Motion',
    description: '',
    completedStatus: 0,
    topics: topicsData,
    status: '',
  },
  {
    id: 2,
    name: 'Force and Laws of Motion',
    description: '',
    completedStatus: 0,
    topics: topicsData,
    status: '',
  },
  {
    id: 3,
    name: 'Gravitation',
    description: '',
    completedStatus: 0,
    topics: topicsData,
    status: '',
  },
  {
    id: 4,
    name: 'Work & Energy',
    description: '',
    completedStatus: 0,
    topics: topicsData,
    status: '',
  },
  {
    id: 5,
    name: 'Sound',
    description: '',
    completedStatus: 0,
    topics: topicsData,
    status: '',
  },
 
];
export default stepperData;
