import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Colors, Opacity } from '../../theme/Variables';
import { useTheme } from '../../hooks';
import React, { useEffect } from 'react';
import { formatSecond2 } from '../../utils/date-time-utility';

const TopicWiseTable = ({ assessmentStats }) => {
  const { Layout, Images, Fonts } = useTheme();
  const titleStyle = [
    Fonts.fontSizeTiny,
    Fonts.fontWeightSmall,
    {
      color: Colors.white,
      opacity: 0.7,
    },
  ];
  const rowTextStyle = [
    Fonts.fontSizeTiny,
    Fonts.fontWeightSmall,
    {
      color: Colors.white,
    },
  ];

  useEffect(() => {
    // console.log("assessmentStats", assessmentStats);
  }, []);

  return (
    <View>
      <Text
        style={[
          Fonts.fontSizeExtraSmall,
          Fonts.fontWeightLarge,
          {
            color: Colors.white,
            marginTop: '8%',
            opacity: Opacity.opacity,
          },
        ]}
      >
        TOPIC-WISE ANALYSIS
      </Text>
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'flex-end',
          marginTop: 5,
        }}
      >
        <View style={[styles.dotContainer, { marginRight: 10 }]}>
          <View
            style={[
              styles.dot,
              {
                backgroundColor: Colors.correctAnswerColor,
              },
            ]}
          ></View>
          <Text
            style={[
              Fonts.fontSizeTiny,
              Fonts.fontWeightSmall,
              {
                color: Colors.white,
              },
            ]}
          >
            Easy
          </Text>
        </View>
        <View style={[styles.dotContainer, { marginRight: 10 }]}>
          <View
            style={[
              styles.dot,
              {
                backgroundColor: '#ffc727',
              },
            ]}
          ></View>
          <Text
            style={[
              Fonts.fontSizeTiny,
              Fonts.fontWeightSmall,
              {
                color: Colors.white,
              },
            ]}
          >
            Moderate
          </Text>
        </View>
        <View style={[styles.dotContainer]}>
          <View
            style={[
              styles.dot,
              {
                backgroundColor: Colors.progressbarBackgroundColor,
              },
            ]}
          ></View>
          <Text
            style={[
              Fonts.fontSizeTiny,
              Fonts.fontWeightSmall,
              {
                color: Colors.white,
              },
            ]}
          >
            Difficult
          </Text>
        </View>
      </View>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <View
          style={[
            Layout.fullWidth,
            Layout.autoHeight,
            {
              backgroundColor: Colors.CardBackgroundColor,
              borderRadius: 14,
            },
          ]}
        >
          {/* Table header */}
          <View
            style={{
              flexDirection: 'row',
              marginHorizontal: 10,
              marginVertical: 10,
            }}
          >
            <View style={[styles.chapter]}>
              <Text style={titleStyle}>Chapter</Text>
            </View>
            <View style={[styles.topic]}>
              <Text style={titleStyle}>Topic</Text>
            </View>
            <View style={[styles.timeSpent]}>
              <Text style={titleStyle}>Time Spent</Text>
            </View>
            <View style={[styles.noOfQues]}>
              <Text style={titleStyle}>No. of question</Text>
            </View>
            <View style={[styles.correct]}>
              <Text style={titleStyle}>Correct</Text>
            </View>
            <View style={[styles.incorrect]}>
              <Text style={titleStyle}>Incorrect</Text>
            </View>
            <View style={[styles.unAttempt]}>
              <Text style={titleStyle}>Unattempted</Text>
            </View>
          </View>

          {/* Table row */}
          {assessmentStats?.map((stats, index) => {
            const correct = stats.countStatus?.CORRECT ? stats.countStatus?.CORRECT : {};
            const incorrect = stats.countStatus?.INCORRECT ? stats.countStatus?.INCORRECT : {};
            const unAttempt = stats.countStatus?.UN_ATTEMPTED
              ? stats.countStatus?.UN_ATTEMPTED
              : {};
            let chapter = stats.chapterCode;
            if (index > 0 && chapter === assessmentStats[index - 1].chapterCode) {
              chapter = '';
            }
            return (
              <View
                key={stats.topicCode}
                style={{
                  flexDirection: 'row',
                  marginBottom: 10,
                  marginHorizontal: 10,
                }}
              >
                <View style={[styles.chapter]}>
                  <Text style={rowTextStyle}>{chapter}</Text>
                </View>
                <View style={[styles.topic]}>
                  <Text style={rowTextStyle}>{stats.topicCode}</Text>
                </View>
                <View style={[styles.timeSpent]}>
                  <Text style={[...rowTextStyle, { textAlign: 'center' }]}>
                    {' '}
                    {formatSecond2(stats.timeSpent)}
                  </Text>
                </View>
                <View style={[styles.noOfQues]}>
                  <Text style={[...rowTextStyle, { textAlign: 'center' }]}>
                    {stats.numberOfQuestions}
                  </Text>
                </View>
                <View style={[styles.correct]}>
                  <AnalysisDot analysisCount={correct} />
                </View>
                <View style={[styles.incorrect]}>
                  <AnalysisDot analysisCount={incorrect} />
                </View>
                <View style={[styles.unAttempt]}>
                  <AnalysisDot analysisCount={unAttempt} />
                </View>
              </View>
            );
          })}
        </View>
      </ScrollView>
    </View>
  );
};

export default TopicWiseTable;

const AnalysisDot = ({ analysisCount }) => {
  const { Layout, Images, Fonts } = useTheme();
  return (
    <View>
      <View style={[styles.analysisDotContainer]}>
        <View
          style={[
            styles.analysisDot,
            {
              backgroundColor: Colors.correctAnswerColor,
            },
          ]}
        ></View>
        <Text
          style={[
            Fonts.fontSizeTiny,
            Fonts.fontWeightSmall,
            {
              color: Colors.white,
            },
          ]}
        >
          {analysisCount.Easy ? analysisCount.Easy : ''}
        </Text>
      </View>
      <View style={[styles.analysisDotContainer]}>
        <View
          style={[
            styles.analysisDot,
            {
              backgroundColor: '#ffc727',
            },
          ]}
        ></View>
        <Text
          style={[
            Fonts.fontSizeTiny,
            Fonts.fontWeightSmall,
            {
              color: Colors.white,
            },
          ]}
        >
          {analysisCount.Moderate ? analysisCount.Moderate : ''}
        </Text>
      </View>
      <View style={[styles.analysisDotContainer]}>
        <View
          style={[
            styles.analysisDot,
            {
              backgroundColor: Colors.progressbarBackgroundColor,
            },
          ]}
        ></View>
        <Text
          style={[
            Fonts.fontSizeTiny,
            Fonts.fontWeightSmall,
            {
              color: Colors.white,
            },
          ]}
        >
          {analysisCount.Difficult ? analysisCount.Difficult : ''}
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  dotContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  analysisDotContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
    height: 20,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 999,
    marginRight: 5,
  },
  analysisDot: {
    width: 10,
    height: 10,
    borderRadius: 999,
    marginRight: 10,
  },
  tableTitle: {
    color: Colors.white,
    fontSize: 14,
    opacity: 0.7,
  },
  chapter: {
    width: 100,
    marginRight: 10,
  },
  topic: {
    width: 100,
    marginRight: 10,
  },
  timeSpent: {
    width: 90,
    marginRight: 10,
  },
  noOfQues: {
    width: 109,
    marginRight: 12,
  },
  correct: {
    width: 55,
    marginRight: 15,
  },
  incorrect: {
    width: 70,
    marginRight: 10,
  },
  unAttempt: {
    width: 100,
  },
});
