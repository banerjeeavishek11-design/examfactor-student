

const todo = [
    {
        chapterid: 1, chapter: "Motion", time: 12, chapterchildren: [
            {
                topicid: 1,
                status: "Recently Activated",
                topicname: "Introduction to Motion",
                timestatus: "Activated on Aug 28,2023",
                topicchildren: [
                    { subtopicid: 111, subtopicname: "Rest and Motion" },
                    { subtopicid: 112, subtopicname: "Distance and Displacement" }
                ]
            },
            {
                topicid: 2,
                status: "Reminded",
                topicname: "Rate of Motion",
                timestatus: "Reminded on Aug 28,2023",
                topicchildren: [
                    { subtopicid: 211, subtopicname: 'Speed of an Object' },
                    { subtopicid: 212, subtopicname: 'velocity of an Object' },
                    { subtopicid: 213, subtopicname: 'Comparison of Speed with Velocity' }
                ]
            },
        ]
    },


    {
        chapterid: 2, chapter: "Force & Laws of Motion", time: 10, chapterchildren: [
            { topicid: 21, status: "Pending", topicname: "First Law of Motion", timestatus: "Activated on Aug 28,2023" },
        ]
    },

    { chapterid: 3, chapter: "Gravitation", time: 10 },

    { chapterid: 4, chapter: "Work and Energy", time: 10 },

    { chapterid: 5, chapter: "Sound", time: 10 },
];

export default todo;
