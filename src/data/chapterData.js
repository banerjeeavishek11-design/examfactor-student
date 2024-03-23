const chapterData = [
        {
          chapterid: 1,
          chaptername: 'Chapter1',
          completedStatus: true,
          weak: false,
          topics: [
            { topicid: 11, topicname: 'Topic 1.1', Status: false, weak: true },
            { topicid: 2, topicname: 'Topic 1.2', Status: true, weak: false },
          ],
        },
        {
          chapterid: 2,
          chaptername: 'Chapter2',
          completedStatus: false,
          weak: true,
          topics: [
            { topicid: 1, topicname: 'Topic 2.1', Status: false, weak: false },
            { topicid: 2, topicname: 'Topic 2.2', Status: true, weak: true },
          ],
        }, 
        {
          chapterid: 3,
          chaptername: 'Chapter3',
          completedStatus: false,
          weak: true,
          topics: [
            { topicid: 1, topicname: 'Topic 3.1', Status: false, weak: false },
            { topicid: 2, topicname: 'Topic 3.2', Status: true, weak: true },
          ],
        },      
  ];
  export default chapterData;