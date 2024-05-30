import {
  StyleSheet,
  Text,
  View,
  Image,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  Dimensions,
} from 'react-native';
import React, { useRef, useState } from 'react';
import { useTheme } from '../../hooks';
import { Colors, Opacity } from '../../theme/Variables';
import AntDesign from 'react-native-vector-icons/AntDesign';
import { Header } from '../../components';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { MMKV } from 'react-native-mmkv';
import { notifyMessage } from '../../utils/error-toast-API';
import { getClassWork } from '../../services/getClassWorkService';
import moment from 'moment';
import { moderateScale } from 'react-native-size-matters';

const storage = new MMKV();

const ClassWork = () => {
  const { Layout, Images, Fonts } = useTheme();
  const isTablet = Dimensions.get('window').width >= 600;
  const scrollViewRef = useRef(null);
  const navigation = useNavigation();
  const [selectedSubject, setSelectedSubject] = useState();
  const [subjectListData, setSubjectListData] = useState([
    { displaySeq: '0', active: true, name: 'All', subjectId: '' },
  ]);
  const [isLoading, setLoading] = useState(false);
  const [gradeId, setGradeId] = useState('');
  const [sectionId, setSectionId] = useState('');
  const [alldata, setAllData] = useState([]);
  const [currentlyLiveData, setCurrentlyLiveData] = useState([]);
  const [completedData, setCompletedData] = useState([]);
  const [missedData, setMissedData] = useState([]);
  const [yetToStartData, setYetToStartData] = useState([]);

  useFocusEffect(
    React.useCallback(() => {
      const showDetails = storage.getString('studentlogindetails');
      const subjectDetails = showDetails ? JSON.parse(showDetails) : null;
      setGradeId(subjectDetails?.gradeId);
      setSectionId(subjectDetails?.partnerSectionId);

      setSubjectListData([
        { displaySeq: '0', active: true, name: 'All', subjectId: '' },
        ...(subjectDetails && subjectDetails.subjectList ? subjectDetails.subjectList : []),
      ]);
      setSelectedSubject('All');
      getChapter('');
    }, [])
  );

  const getChapter = (subjectId) => {
    // const accessToken = storage.getString('access_token');
    setLoading(true);
    let parameters = {
      subjectId: subjectId,
      gradeId: gradeId,
      sectionId: sectionId,
    };
    getClassWork(parameters)
      .then((res) => {
        setAllData(res.data);
        const currentlyLive = res.data.filter((item) => item.groupTag === 'CURRENTLY LIVE');
        const completed = res.data.filter((item) => item.groupTag === 'COMPLETED');
        const yetToStart = res.data.filter((item) => item.groupTag === 'YET TO START');
        const missed = res.data.filter((item) => item.groupTag === 'MISSED');
        setCurrentlyLiveData(currentlyLive);
        setCompletedData(completed);
        setMissedData(missed);
        setYetToStartData(yetToStart);

        setLoading(false);
      })
      .catch((error) => {
        notifyMessage('Something Went Wrong', error);
        setLoading(false);
      });
  };

  const goToViewReportScreen = (studentClassWorkId, totalTime) => {
    navigation.navigate('ReportScreen', { studentClassWorkId, totalTime });
  };

  return (
    <View>
      <View style={{ backgroundColor: '#0D0D1B' }}>
        <Header />
      </View>
      <ScrollView contentContainerStyle={[Layout.paddingForFullScreen, { paddingBottom: '30%' }]}>
        <Image source={Images.assessment.SchoolImage} style={{ width: '100%', height: 140 }} />
        <View style={{ marginTop: '2%' }}>
          <ScrollView ref={scrollViewRef} horizontal={true} showsHorizontalScrollIndicator={false}>
            <View style={[Layout.row, { marginTop: '2%', marginBottom: '2%' }]}>
              {subjectListData.map((ele) => (
                <TouchableOpacity
                  key={ele.subjectId}
                  style={[
                    styles.button,
                    {
                      borderColor: Colors.buttonBorderColor,
                      borderWidth: ele.name === selectedSubject ? 1 : 0,
                    },
                  ]}
                  onPress={() => {
                    getChapter(ele?.subjectId);
                    setSelectedSubject(ele?.name);
                  }}
                >
                  <Text
                    style={[
                      ele.name === selectedSubject ? styles.activeButtonText : styles.buttonText,
                      Fonts.fontWeightLarge,
                    ]}
                  >
                    {ele.name}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </ScrollView>
        </View>

        {isLoading ? (
          <ActivityIndicator
            size="large"
            style={styles.loader}
            color={Colors.buttonBackgroundColor}
          />
        ) : alldata == null || alldata.length === 0 ? (
          <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
            <Text
              style={[
                Fonts.fontSizeTiny,
                Fonts.fontWeightLarge,
                { color: 'white', marginTop: isTablet ? moderateScale(25) : '15%' },
              ]}
            >
              No Data Available
            </Text>
          </View>
        ) : (
          <View>
            {yetToStartData?.length > 0 && (
              <View>
                <Text
                  style={[
                    Fonts.fontSizeTiny,
                    Fonts.fontWeightLarge,
                    { color: Colors.streakTextColor },
                  ]}
                >
                  WAITIING FOR LIVE
                </Text>
                <View>
                  {yetToStartData.map((item, index) => {
                    return (
                      <TouchableOpacity
                        key={index}
                        style={[
                          Layout.fullWidth,
                          isTablet ? Layout.paddingForFullScreenTab : Layout.paddingForCard,
                          Layout.rowHCenter,
                          Layout.justifyContentBetween,
                          {
                            backgroundColor: Colors.CardBackgroundColor,
                            borderRadius: 14,
                            marginTop: isTablet ? moderateScale(15) : '3%',
                          },
                        ]}
                        onPress={() =>
                          navigation.navigate('Instructions', {
                            assessmentId: item?.assessmentId,
                            assessmentName: item?.assessmentName,
                          })
                        }
                      >
                        <View>
                          <Text
                            style={[
                              Fonts.fontWeightLarge,
                              Fonts.fontSizeTiny,
                              { color: Colors.white },
                            ]}
                          >
                            {item.assessmentName}
                          </Text>
                          <Text
                            style={[
                              Fonts.fontSizeSmall,
                              Fonts.fontWeightSmall,
                              {
                                color: Colors.streakTextColor,
                                marginVertical: '3%',
                                fontStyle: 'italic',
                              },
                            ]}
                          >
                            Live on {moment(item.startTestDateTime).format('MMM D, YYYY')}
                          </Text>
                        </View>
                        <AntDesign name="arrowright" color={'#27D4FA'} size={20} />
                      </TouchableOpacity>
                    );
                  })}
                </View>
              </View>
            )}

            {currentlyLiveData?.length > 0 && (
              <View style={{ marginTop: isTablet ? moderateScale(20) : '5%' }}>
                <Text
                  style={[
                    Fonts.fontSizeTiny,
                    Fonts.fontWeightLarge,
                    { color: Colors.streakTextColor },
                  ]}
                >
                  CURRENTLY LIVE
                </Text>
                <View>
                  {currentlyLiveData.map((item, index) => {
                    return (
                      <TouchableOpacity
                        key={index}
                        style={[
                          Layout.fullWidth,
                          isTablet ? Layout.paddingForFullScreenTab : Layout.paddingForCard,
                          Layout.rowHCenter,
                          Layout.justifyContentBetween,
                          {
                            backgroundColor: Colors.CardBackgroundColor,
                            borderRadius: 14,
                            marginTop: isTablet ? moderateScale(15) : '3%',
                          },
                          isTablet && {
                            paddingRight: moderateScale(10),
                          },
                        ]}
                        onPress={() =>
                          navigation.navigate('Instructions', {
                            assessmentId: item?.assessmentId,
                            assessmentName: item?.assessmentName,
                          })
                        }
                      >
                        <View>
                          <Text
                            style={[
                              Fonts.fontWeightLarge,
                              Fonts.fontSizeTiny,
                              { color: Colors.white },
                            ]}
                          >
                            {item.assessmentName}
                          </Text>
                          <Text
                            style={[
                              Fonts.fontSizeSmall,
                              Fonts.fontWeightSmall,
                              {
                                color: Colors.white,
                                opacity: Opacity.opacity,
                                marginTop: isTablet ? moderateScale(1) : '2%',
                              },
                            ]}
                          >
                            {item.totalQuestions} Questions {item.totalTime} mins
                          </Text>
                        </View>
                        <AntDesign name="arrowright" color={'#27D4FA'} size={20} />
                      </TouchableOpacity>
                    );
                  })}
                </View>
              </View>
            )}

            {completedData?.length > 0 && (
              <View style={{ marginTop: isTablet ? moderateScale(15) : '5%' }}>
                <Text
                  style={[
                    Fonts.fontSizeTiny,
                    Fonts.fontWeightLarge,
                    { color: Colors.streakTextColor },
                  ]}
                >
                  COMPLETED
                </Text>
                {isTablet ? (
                  <View>
                    {completedData.map((item, index) => {
                      return (
                        <View
                          key={index}
                          style={[
                            Layout.fullWidth,
                            Layout.paddingForFullScreenTab,
                            {
                              backgroundColor: Colors.CardBackgroundColor,
                              borderRadius: 14,
                              marginTop: '1%',
                              marginBottom: '3%',
                              flexDirection: 'row',
                              justifyContent: 'space-between',
                              alignItems: 'center',
                              paddingBottom: '2%',
                            },
                          ]}
                        >
                          <View style={{ width: '88%' }}>
                            <Text
                              style={[
                                Fonts.fontWeightLarge,
                                Fonts.fontSizeTiny,
                                { color: Colors.white },
                              ]}
                            >
                              {item.assessmentName}
                            </Text>
                            <Text
                              style={[
                                Fonts.fontSizeSmall,
                                Fonts.fontWeightSmall,
                                {
                                  color: Colors.streakTextColor,
                                  marginBottom: moderateScale(5),
                                  fontStyle: 'italic',
                                },
                              ]}
                            >
                              Completed on {moment(item.endTestDateTime).format('MMM D, YYYY')}
                            </Text>
                          </View>
                          <TouchableOpacity
                            onPress={() =>
                              item?.studentClassWorkId
                                ? goToViewReportScreen(item?.studentClassWorkId, item?.totalTime)
                                : notifyMessage('Not found!')
                            }
                            style={{ flexDirection: 'row', alignItems: 'center' }}
                          >
                            <Text
                              style={[
                                Fonts.fontWeightSmall,
                                { color: Colors.buttonBackgroundColor },
                              ]}
                            >
                              View Report
                            </Text>
                            <AntDesign name="right" color={'#27D4FA'} size={12} />
                          </TouchableOpacity>
                        </View>
                      );
                    })}
                  </View>
                ) : (
                  <View>
                    {completedData.map((item, index) => {
                      return (
                        <View
                          key={index}
                          style={[
                            Layout.fullWidth,
                            Layout.paddingForCard,
                            {
                              backgroundColor: Colors.CardBackgroundColor,
                              borderRadius: 14,
                              marginTop: isTablet ? moderateScale(15) : '3%',
                            },
                          ]}
                        >
                          <Text
                            style={[
                              Fonts.fontWeightLarge,
                              Fonts.fontSizeTiny,
                              { color: Colors.white },
                            ]}
                          >
                            {item.assessmentName}
                          </Text>
                          <Text
                            style={[
                              Fonts.fontSizeSmall,
                              Fonts.fontWeightSmall,
                              {
                                color: Colors.streakTextColor,
                                marginVertical: '3%',
                                fontStyle: 'italic',
                              },
                            ]}
                          >
                            Completed on {moment(item.endTestDateTime).format('MMM D, YYYY')}
                          </Text>
                          <TouchableOpacity
                            // onPress={() => goToViewReportScreen(item?.studentClassWorkId)}
                            onPress={() =>
                              item?.studentClassWorkId
                                ? goToViewReportScreen(item?.studentClassWorkId, item?.totalTime)
                                : notifyMessage('Not found!')
                            }
                            style={[Layout.rowHCenter, { gap: 6 }]}
                          >
                            <Text
                              style={[
                                Fonts.fontWeightSmall,
                                Fonts.fontWeightSmall,
                                { color: Colors.buttonBackgroundColor },
                              ]}
                            >
                              View Report
                            </Text>
                            <AntDesign name="right" color={'#27D4FA'} size={12} />
                          </TouchableOpacity>
                        </View>
                      );
                    })}
                  </View>
                )}
              </View>
            )}

            {missedData?.length > 0 && (
              <View style={{ marginTop: isTablet ? moderateScale(20) : '5%' }}>
                <Text
                  style={[
                    Fonts.fontSizeTiny,
                    Fonts.fontWeightLarge,
                    { color: Colors.streakTextColor },
                  ]}
                >
                  MISSED CLASS WORK
                </Text>
                <View>
                  {missedData.map((item, index) => {
                    return (
                      <View
                        key={index}
                        style={[
                          Layout.fullWidth,
                          isTablet ? Layout.paddingForFullScreenTab : Layout.paddingForCard,
                          {
                            backgroundColor: Colors.CardBackgroundColor,
                            borderRadius: 14,
                            marginTop: isTablet ? moderateScale(8) : '3%',
                            marginBottom: isTablet ? moderateScale(5) : '2%',
                          },
                        ]}
                      >
                        <Text
                          style={[
                            Fonts.fontWeightLarge,
                            Fonts.fontSizeTiny,
                            { color: Colors.white },
                          ]}
                        >
                          {item.assessmentName}
                        </Text>
                        <Text
                          style={[
                            Fonts.fontSizeSmall,
                            Fonts.fontWeightSmall,
                            {
                              color: Colors.streakTextColor,
                              marginVertical: '1%',
                              fontStyle: 'italic',
                            },
                          ]}
                        >
                          Expired on {moment(item.endTestDateTime).format('MMM D, YYYY')}
                        </Text>
                        {/* <TouchableOpacity
                      onPress={() =>
                        item?.studentClassWorkId
                          ? goToViewReportScreen(item?.studentClassWorkId)
                          : notifyMessage('Not found!')
                      }
                      style={[Layout.row, Layout.itemsCenter, { gap: 6 }]}
                    >
                      <Text
                        style={[
                          Fonts.fontSizeSmall,
                          Fonts.fontWeightSmall,
                          { color: Colors.buttonBackgroundColor },
                        ]}
                      >
                        View Report
                      </Text>
                      <AntDesign name="right" color={'#27D4FA'} size={12} />
                    </TouchableOpacity> */}
                      </View>
                    );
                  })}
                </View>
              </View>
            )}
          </View>
        )}
      </ScrollView>
    </View>
  );
};

export default ClassWork;

const styles = StyleSheet.create({
  loader: {
    minHeight: '55%',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  button: {
    height: 42,
    borderRadius: 12,
    backgroundColor: Colors.CardBackgroundColor,
    paddingLeft: 22,
    paddingRight: 22,
    alignItems: 'center',
    justifyContent: 'center',
    margin: 6,
    marginLeft: 0,
    borderWidth: 1,
    borderColor: Colors.CardBackgroundColor,
  },
  activeButton: {
    borderColor: Colors.buttonBorderColor,
  },
  buttonText: {
    color: Colors.white,
    opacity: Opacity.opacity,
  },
  activeButtonText: {
    color: Colors.buttonBorderColor,
  },
});
