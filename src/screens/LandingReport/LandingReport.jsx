/* eslint-disable prettier/prettier */
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import React, { useEffect, useState } from 'react';
import { useTheme } from '../../hooks';
import {
  Header,
  ChangeYourCategoryBottomSheet
} from '../../components';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { notifyMessage } from '../../utils/error-toast-API';
import { getMockReportDetails } from '../../services/bottomtabReportService';
import { Colors, Opacity } from '../../theme/Variables';
import { Text } from 'react-native';
import { formatSeconds } from '../../utils/date-time-utility';
import { Svg, Path } from 'react-native-svg';
import { ScrollView } from 'react-native-gesture-handler';
import AntDesign from 'react-native-vector-icons/AntDesign';
import { ActivityIndicator } from 'react-native';
import { Image } from 'react-native';
import { useSelector } from 'react-redux';
import { userActivity } from '../../utils/userActivity';

const LandingReport = () => {
  const { Layout, Images, Fonts } = useTheme();
  const navigation = useNavigation();
  const selectedGoals = useSelector((state) => state.myGoalData.chooseMyGoalDataContainer);

  const [changeYourCategoryBottomsheetVisible, setchangeYourCategoryBottomsheetVisible] =
    React.useState(false);
  const [mockReportData, setMockReportData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const tabPath = '/post-login/ReportTab';
    getReportDetails().catch(notifyMessage);
    userActivity(tabPath).catch(notifyMessage);
  }, []);

  useFocusEffect(
    React.useCallback(() => {
      const tabPath = '/post-login/ReportTab';
      userActivity(tabPath).catch(notifyMessage);
      getReportDetails().catch(notifyMessage);
    }, [selectedGoals])
  );

  const goToCoinScreen = () => {
    navigation.navigate('Coins');
  };

  const openCategoryBottomSheet = () => {
    setchangeYourCategoryBottomsheetVisible(true);
  };

  const getReportDetails = async () => {
    setIsLoading(true);
    const accessToken = await AsyncStorage.getItem('accessToken');
    try {
      let result = await getMockReportDetails(accessToken);
      console.log('result', result.data);
      setMockReportData(result.data);
      setIsLoading(false);
    } catch (error) {
      console.log('product list error', error);
      setIsLoading(false);
      if (error?.response?.status === 401 || error.code === 'invalid_grant') {
        navigation.reset({
          index: 0,
          routes: [{ name: 'Login' }],
        });
        await AsyncStorage.removeItem('accessToken');
        notifyMessage('Login required');
      } else {
        notifyMessage('Something went wrong while fetching prices');
        // setmakePaymentBottomSheetVisible(false);
      }
    }
  };

  const renderSegments = (correct, incorrect, unAttemptedCount) => {
    const questionStatus = {
      correct: correct,
      incorrect: incorrect,
      unAttemptedCount: unAttemptedCount,
    };

    const totalQuestions = Object.values(questionStatus).reduce((sum, value) => sum + value, 0);
    const values = Object.values(questionStatus).map((value) => (value / totalQuestions) * 100);

    const colors = ['#3DD598', '#FF575F', '#FFC542', '#3D3D4B'];

    // Calculate total value for all segments
    const totalValue = values.reduce((sum, value) => sum + value, 0.01);

    // Calculate angles for each segment
    const angles = values.map((value) => (value / totalValue) * Math.PI * 2);

    // Calculate cumulative angles for each segment
    const cumulativeAngles = angles.reduce((acc, angle) => {
      if (acc.length === 0) {
        return [angle];
      }
      const lastAngle = acc[acc.length - 1];
      return [...acc, lastAngle + angle];
    }, []);

    const centerX = 100; // X-coordinate of the center of the circle
    const centerY = 100; // Y-coordinate of the center of the circle
    const radius = 60; // Radius of the circle
    const strokeWidth = 10; // Width of the donut

    return angles.map((angle, index) => {
      const startAngle = index === 0 ? -Math.PI / 2 : cumulativeAngles[index - 1] - Math.PI / 2;
      const endAngle = cumulativeAngles[index] - Math.PI / 2;

      const startX = centerX + Math.cos(startAngle) * radius;
      const startY = centerY + Math.sin(startAngle) * radius;
      const endX = centerX + Math.cos(endAngle) * radius;
      const endY = centerY + Math.sin(endAngle) * radius;

      const largeArcFlag = angle > Math.PI ? 1 : 0;

      const pathData = `
              M ${startX} ${startY}
              A ${radius} ${radius} 0 ${largeArcFlag} 1 ${endX} ${endY}
              L ${centerX + Math.cos(endAngle) * (radius - strokeWidth)} ${
  centerY + Math.sin(endAngle) * (radius - strokeWidth)
}
              A ${radius - strokeWidth} ${radius - strokeWidth} 0 ${largeArcFlag} 0 ${
  centerX + Math.cos(startAngle) * (radius - strokeWidth)
} ${centerY + Math.sin(startAngle) * (radius - strokeWidth)}
              Z
            `;

      return <Path key={`segment-${index}`} d={pathData} fill={colors[index]} />;
    });
  };

  const goToReportScreen = (sessionId, assessmentId) => {
    if (sessionId) {
      navigation.navigate('ReportScreen', {
        sessionId,
        assessmentId,
        // totalTime,
      });
    }
  };

  return (
    <View style={[Layout.container]}>
      <View style={{ backgroundColor: '#0D0D1B' }}>
        <Header
          goToCoinScreen={goToCoinScreen}
          openCategoryBottomSheet={openCategoryBottomSheet}
          //   refresh={refreshing}
        />
      </View>
      {isLoading ? (
        <View style={styles.loader}>
          <ActivityIndicator size="large" color={Colors.buttonBackgroundColor} />
        </View>
      ) : (
        <ScrollView
          contentContainerStyle={[Layout.paddingForFullScreen, { paddingBottom: '20%' }]}
          showsVerticalScrollIndicator={false}
        >
          {mockReportData?.length === 0 || mockReportData[0].completedMock?.length === 0 ? (
            <View
              style={[
                Layout.fullWidth,
                {
                  backgroundColor: Colors.CardBackgroundColor,
                  borderRadius: 5,
                  height: 'auto',
                  paddingTop: '20%',
                  paddingBottom: '20%',
                },
              ]}
            >
              <View
                style={{
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  // marginTop: "0%",
                }}
              >
                <Image
                  style={{ width: 252, height: 213 }}
                  source={Images.reportTab.landingReport}
                  resizeMode="contain"
                />
                <TouchableOpacity
                  style={[
                    Layout.justifyContentCenter,
                    Layout.alignItemsCenter,
                    {
                      width: 208,
                      height: 38,
                      borderWidth: 1,
                      borderColor: Colors.buttonBorderColor,
                      borderRadius: 8,
                      marginTop: '8%',
                    },
                  ]}
                  onPress={() => navigation.navigate('AssessmentTab')}
                >
                  <Text
                    style={[
                      Fonts.fontSizeExtraSmall,
                      Fonts.fontWeightLarge,
                      Layout.textAlignCenter,
                      { color: Colors.buttonBorderColor },
                    ]}
                  >
                    Explore Product
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          ) : (
            <>
              {mockReportData?.map((ele) => (
                <View key={ele.id}>
                  <Text
                    style={[
                      Fonts.fontSizeTiny,
                      Fonts.fontWeightLarge,
                      { color: Colors.white, opacity: Opacity.opacity },
                    ]}
                  >
                    {ele?.completedMock?.length ? ele?.productName : ''}
                  </Text>
                  {ele?.completedMock?.map((item) => {
                    // Given millisecond timestamp
                    const timestamp = item?.testEndTimeStamp;
                    // Create a Date object using the timestamp
                    const date = new Date(timestamp);
                    // Format the date string
                    const formattedDate = new Intl.DateTimeFormat('en-US', {
                      month: 'long',
                      day: 'numeric',
                      year: 'numeric',
                      hour12: true,
                    }).format(date);
                    const hour = date.getHours();
                    // const minute = date.getMinutes();
                    const minute = String(date.getMinutes()).padStart(2, '0');
                    const second = date.getSeconds();
                    const amPm = hour >= 12 ? 'PM' : 'AM';
                    const hour12 = hour % 12 || 12;

                    return (
                      <View key={item?.assessmentId}>
                        <View
                          style={[
                            Layout.fullWidth,
                            Layout.paddingForCard,
                            {
                              height: 'auto',
                              backgroundColor: Colors.CardBackgroundColor,
                              borderRadius: 12,
                              marginTop: 10,
                              bottom: 5,
                            },
                          ]}
                        >
                          <Text
                            style={[
                              Fonts.fontSizeRegular,
                              Fonts.fontWeightLarge,
                              { color: Colors.white },
                            ]}
                          >
                            {item?.assessmentName}
                          </Text>
                          <Text
                            style={[
                              Fonts.fontSizeSmall,
                              Fonts.fontWeightSmall,
                              { color: Colors.white, opacity: Opacity.opacity },
                            ]}
                          >
                            {formatSeconds(item?.timeSpent)}
                          </Text>

                          <View
                            style={[
                              Layout.fullWidth,
                              Layout.rowHCenter,
                              {
                                backgroundColor: Colors.leaderBoardCellBackgroundColor,
                                borderRadius: 12,
                                height: 'auto',
                                paddingRight: '5%',
                              },
                            ]}
                          >
                            <View
                              style={{
                                position: 'relative',
                                width: '50%',
                                justifyContent: 'center',
                                alignItems: 'center',
                                marginTop: '-3%',
                              }}
                            >
                              <Svg width={180} height={180} style={{ right: 10, bottom: 5 }}>
                                {renderSegments(
                                  item?.correctCount,
                                  item?.incorrectCount,
                                  item?.unAttemptedCount
                                )}
                              </Svg>
                              <View
                                style={{
                                  position: 'absolute',
                                }}
                              >
                                <Text
                                  style={[
                                    Fonts.fontSizeSmall,
                                    Fonts.fontWeightSmall,
                                    {
                                      textAlign: 'center',
                                      justifyContent: 'center',
                                      color: Colors.white,
                                      opacity: Opacity.opacity,
                                    },
                                  ]}
                                >
                                  {item?.numberOfQuestions}
                                </Text>
                                <Text
                                  style={[
                                    Fonts.fontSizeSmall,
                                    Fonts.fontWeightSmall,
                                    {
                                      textAlign: 'center',
                                      justifyContent: 'center',
                                      color: Colors.white,
                                      opacity: Opacity.opacity,
                                    },
                                  ]}
                                >
                                  Questions
                                </Text>
                              </View>
                            </View>

                            <View
                              style={{
                                // left: 8,
                                width: '50%',
                                borderWidth: 1,
                                borderRadius: 10,
                                borderColor: Colors.white,
                              }}
                            >
                              <View
                                style={[
                                  Layout.display,
                                  Layout.row,
                                  Layout.justifyContentBetween,
                                  Layout.alignItemsCenter,
                                  {
                                    marginTop: '3%',
                                    width: '100%',
                                    paddingLeft: '3%',
                                    paddingRight: '3%',
                                    paddingBottom: '3%',
                                  },
                                ]}
                              >
                                <View
                                  style={{
                                    width: '50%',
                                    flexDirection: 'row',
                                  }}
                                >
                                  <Text
                                    style={[
                                      Fonts.fontSizeSmall,
                                      Fonts.fontWeightSmall,
                                      {
                                        color: Colors.white,
                                        opacity: Opacity.tinyOpacity,
                                        flexShrink: 1,
                                      },
                                    ]}
                                  >
                                    Accuracy Percentage
                                  </Text>
                                </View>

                                <Text
                                  style={[
                                    Fonts.fontSizeTiny,
                                    Fonts.fontWeightSmall,
                                    { color: Colors.white },
                                  ]}
                                >
                                  {item?.accuracy.toFixed(2)}%
                                </Text>
                              </View>

                              <View style={styles.horizontalLine} />
                              <View
                                style={[
                                  Layout.display,
                                  Layout.row,
                                  Layout.justifyContentBetween,
                                  Layout.alignItemsCenter,
                                  {
                                    marginTop: '3%',
                                    width: '100%',
                                    paddingLeft: '3%',
                                    paddingRight: '3%',
                                  },
                                ]}
                              >
                                <View style={{ width: '50%', height: 30 }}>
                                  <Text
                                    style={[
                                      Fonts.fontSizeSmall,
                                      Fonts.fontWeightSmall,
                                      {
                                        color: Colors.white,
                                        opacity: Opacity.tinyOpacity,
                                      },
                                    ]}
                                  >
                                    Score
                                  </Text>
                                </View>

                                <Text
                                  style={[
                                    Fonts.fontSizeTiny,
                                    Fonts.fontWeightSmall,
                                    { color: Colors.white },
                                  ]}
                                >
                                  {item?.score}/{item?.fullMark}
                                </Text>
                              </View>
                            </View>
                          </View>

                          <Text
                            style={[
                              Fonts.fontSizeTiny,
                              Fonts.fontWeightSmall,
                              {
                                color: '#BDBDC0',
                                marginTop: '2%',
                                fontFamily: 'Poppins-Italic',
                              },
                            ]}
                          >
                            Completed on {formattedDate || '-'} at
                            <Text
                              style={[
                                Fonts.fontSizeTiny,
                                Fonts.fontWeightSmall,
                                {
                                  color: Colors.buttonBackgroundColor,
                                  marginTop: '2%',
                                  fontFamily: 'Poppins-Italic',
                                  opacity: 1,
                                },
                              ]}
                            >
                              {''} {hour12}:{minute} {amPm}
                            </Text>
                          </Text>
                          <View
                            style={{
                              justifyContent: 'flex-end',
                              marginTop: '3%',
                            }}
                          >
                            <TouchableOpacity
                              style={styles.smallBtn}
                              onPress={() => goToReportScreen(item?.id, item?.assessmentId)}
                            >
                              <View style={[Layout.display, Layout.row, Layout.alignItemsCenter]}>
                                <Text
                                  style={[
                                    Fonts.fontSizeTiny,
                                    Fonts.fontWeightLarge,
                                    { color: Colors.buttonBorderColor },
                                  ]}
                                >
                                  View Complete Report
                                </Text>
                                <AntDesign
                                  name="arrowright"
                                  size={20}
                                  color={Colors.buttonBorderColor}
                                  style={{ marginLeft: '2%', top: -1 }}
                                />
                              </View>
                            </TouchableOpacity>
                          </View>
                        </View>
                      </View>
                    );
                  })}
                </View>
              ))}
            </>
          )}
        </ScrollView>
      )}

      <ChangeYourCategoryBottomSheet
        setchangeYourCategoryBottomsheetVisible={setchangeYourCategoryBottomsheetVisible}
        changeYourCategoryBottomsheetVisible={changeYourCategoryBottomsheetVisible}
        text={'Change your goal'}
      />
    </View>
  );
};

export default LandingReport;

const styles = StyleSheet.create({
  horizontalLine: {
    width: '100%',
    height: 1,
    backgroundColor: Colors.textGray,
    marginTop: '3%',
  },
  smallBtn: {
    height: 42,
    borderRadius: 9,
    borderColor: Colors.white,
    borderWidth: 1,
    paddingLeft: 20,
    paddingRight: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  loader: {
    minHeight: '85%',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
