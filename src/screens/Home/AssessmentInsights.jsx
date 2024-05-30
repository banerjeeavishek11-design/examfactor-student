import { StyleSheet, Text, View, Image, Dimensions } from 'react-native';
import { TouchableOpacity } from 'react-native-gesture-handler';
import React, { useEffect } from 'react';
import { Colors, Opacity } from '../../theme/Variables';
import { useTheme } from '../../hooks';
import { useRoute, useNavigation } from '@react-navigation/native';
import { ScrollView } from 'react-native-gesture-handler';
import { userActivity } from '../../utils/userActivity';
import { notifyMessage } from '../../utils/error-toast-API';
import { moderateScale } from 'react-native-size-matters';

const AssessmentInsights = () => {
  const { Layout, Images, Fonts } = useTheme();
  const navigation = useNavigation();
  const route = useRoute();
  const { mySubjectInsight, selectedSubject } = route.params;
  const assessmentType = mySubjectInsight.map((val) => val.productName);
  const uniqueAssessmentType = Array.from(new Set(assessmentType));
  const isTablet = Dimensions.get('window').width >= 600;

  useEffect(() => {
    const tabPath = '/post-login/HomeTab/SubjectInsights/TestInsights';
    userActivity(tabPath).catch(notifyMessage);
  }, []);

  const newData = uniqueAssessmentType.map((val) => {
    const assessmentData = mySubjectInsight
      .filter((ele) => ele.productName === val)
      .map((res) => {
        return {
          assessmentName: res.assessmentName,
          subtitle: res.subtitle,
          content: res.content,
          percentage: res.percentage,
          score: res.score,
          fullMark: res.fullMark,
          id: res.id,
          assessmentId: res.assessmentId,
          testEndTimeStamp: res.testEndTimeStamp,
          accuracy: res.accuracy,
        };
      });
    return {
      assessmentType: val,
      assessmentData,
    };
  });

  const backToHomeScreen = () => {
    navigation.goBack();
  };

  const goToReportScreen = (sessionId, assessmentId, studentScore) => {
    if (sessionId) {
      navigation.navigate('ReportScreen', {
        studentClassWorkId: sessionId,
        assessmentId,
        studentScore,
      });
    }
  };
  return (
    <View style={[Layout.container]}>
      <View style={[Layout.paddingForFullScreen, { paddingBottom: '0%' }]}>
        <View
          style={[
            Layout.row,
            Layout.justifyContentBetween,
            Layout.alignItemsCenter,
            { display: 'flex' },
          ]}
        >
          <TouchableOpacity onPress={backToHomeScreen}>
            <View style={[Layout.row, Layout.alignItemsCenter, { display: 'flex' }]}>
              <Image
                style={{
                  width: 7,
                  height: 11,
                  tintColor: Colors.streakTextColor,
                  top: -1,
                }}
                source={Images.header.backArrow}
                resizeMode={'contain'}
              />
              <Text
                style={[
                  Fonts.fontSizeExtraSmall,
                  Fonts.fontWeightLarge,
                  { color: Colors.streakTextColor, marginLeft: '3%' },
                ]}
              >
                School work Insights ({selectedSubject})
              </Text>
            </View>
          </TouchableOpacity>
        </View>
      </View>
      {newData?.length ? (
        <ScrollView>
          <View style={[Layout.paddingForFullScreen, { paddingTop: '2%' }]}>
            {newData?.map((ele, i) => (
              <View key={i}>
                {/* <Text
                  style={[
                    Fonts.fontSizeTiny,
                    Fonts.fontWeightLarge,
                    { color: Colors.white, opacity: Opacity.opacity },
                  ]}
                >
                  {' '}
                  {ele?.assessmentType || '-'}
                </Text> */}
                {ele.assessmentData?.map((item) => {
                  // Given millisecond timestamp
                  const timestamp = item?.testEndTimeStamp;
                  // Create a Date object using the timestamp
                  const date = new Date(timestamp);
                  // Format the date string
                  const formattedDate = new Intl.DateTimeFormat('en-US', {
                    month: 'long',
                    day: 'numeric',
                    year: 'numeric',
                    // hour: "numeric",
                    // minute: "numeric",
                    // second: "numeric",
                  }).format(date);

                  // Extract time components separately
                  /* const hour = date.getHours();
                  const minute = date.getMinutes();
                  const second = date.getSeconds(); */

                  return (
                    <View
                      key={item.id}
                      style={[
                        Layout.fullWidth,
                        Layout.paddingForCard,
                        Layout.autoHeight,
                        {
                          backgroundColor: Colors.black,
                          borderRadius: 12,
                          marginTop: isTablet ? moderateScale(1) : '2%',
                        },
                      ]}
                    >
                      <View style={{ width: '95%' }}>
                        <Text
                          style={[
                            Fonts.fontSizeTiny,
                            Fonts.fontWeightLarge,
                            { color: Colors.white },
                          ]}
                        >
                          {item?.assessmentName || '-'}
                        </Text>
                      </View>
                      <Text
                        style={[
                          Fonts.fontSizeTiny,
                          Fonts.fontWeightSmall,
                          {
                            color: Colors.white,
                            marginTop: isTablet ? moderateScale(3) : '2%',
                            fontFamily: 'Poppins-Italic',
                            opacity: Opacity.opacity,
                          },
                        ]}
                      >
                        Completed on {formattedDate || '-'}
                      </Text>
                      {/* <Text>
                        {hour}:{minute}:{second}
                      </Text> */}
                      <View
                        style={[
                          styles.box,
                          {
                            marginTop: isTablet ? moderateScale(10) : '5%',
                          },
                        ]}
                      >
                        <View
                          style={[
                            Layout.display,
                            Layout.row,
                            Layout.justifyContentBetween,
                            { paddingHorizontal: 10, top: isTablet ? moderateScale(8) : '4%' },
                          ]}
                        >
                          <Text
                            style={[
                              Fonts.fontSizeTiny,
                              Fonts.fontWeightTiny,
                              { color: Colors.white, opacity: Opacity.opacity },
                            ]}
                          >
                            {/* {item?.content || 'Accuracy Percentage'} */}
                            Accuracy Percentage
                          </Text>
                          <Text
                            style={[
                              Fonts.fontSizeTiny,
                              Fonts.fontWeightTiny,
                              { color: Colors.white },
                            ]}
                          >
                            {Math.round(item?.accuracy * 100) / 100 || '0.00'}%
                          </Text>
                        </View>
                        <View style={styles.line} />
                        <View
                          style={[
                            Layout.display,
                            Layout.row,
                            Layout.justifyContentBetween,
                            { paddingHorizontal: 10, top: isTablet ? moderateScale(24) : '13%' },
                          ]}
                        >
                          <Text
                            style={[
                              Fonts.fontSizeTiny,
                              Fonts.fontWeightTiny,
                              { color: Colors.white, opacity: Opacity.opacity },
                            ]}
                          >
                            Score
                          </Text>
                          <Text
                            style={[
                              Fonts.fontSizeTiny,
                              Fonts.fontWeightTiny,
                              { color: Colors.white },
                            ]}
                          >
                            {item?.score || '0'}/{item.fullMark || '-'}
                          </Text>
                        </View>
                      </View>
                      <TouchableOpacity
                        onPress={() => goToReportScreen(item?.id, item?.assessmentId, item?.score)}
                      >
                        <View
                          style={[
                            Layout.row,
                            Layout.alignItemsCenter,
                            { marginTop: isTablet ? moderateScale(10) : '4%' },
                          ]}
                        >
                          <Text
                            style={[
                              Fonts.fontSizeTiny,
                              Fonts.fontWeightLarge,
                              Layout.textAlignCenter,
                              { color: Colors.seeAllTextColor },
                            ]}
                          >
                            View Complete Report{' '}
                          </Text>
                          <Image
                            style={{ width: 7, height: 9 }}
                            source={Images.assessment.seeAllArrow}
                            resizeMode={'contain'}
                          />
                        </View>
                      </TouchableOpacity>
                    </View>
                  );
                })}
              </View>
            ))}
          </View>
        </ScrollView>
      ) : (
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
          <Text
            style={[
              Fonts.fontSizeTiny,
              Fonts.fontWeightLarge,
              { color: Colors.white, textAlign: 'center' },
            ]}
          >
            No Data Available
          </Text>
        </View>
      )}
    </View>
  );
};

export default AssessmentInsights;

const styles = StyleSheet.create({
  box: {
    width: '100%',
    height: 100,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
    borderRadius: 10,
    position: 'relative',
  },
  line: {
    position: 'absolute',
    top: '50%',
    left: 0,
    right: 0,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.3)',
    marginHorizontal: -1,
  },
});
