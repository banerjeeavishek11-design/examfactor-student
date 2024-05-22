/* eslint-disable indent */
/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable prettier/prettier */
import {
  StyleSheet,
  Text,
  View,
  Image,
  ScrollView,
  ActivityIndicator,
  TouchableOpacity,
} from 'react-native';
import React, { useEffect, useRef, useState } from 'react';
import { useTheme } from '../../hooks';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import { Circularprogressbar, UnitProgressChapterStepper, ProgressGamify } from '../../components';
import { Colors, Opacity } from '../../theme/Variables';
import AntDesign from 'react-native-vector-icons/AntDesign';
import {
  neoChaptersList,
  getDiagnosticsDetails,
  diagnosticworks,
} from '../../services/practiceService';
import { notifyMessage } from '../../utils/error-toast-API';
import { MMKV } from 'react-native-mmkv';

const storage = new MMKV();

const NeoJourney = () => {
  const { Layout, Images, Fonts } = useTheme();
  const navigation = useNavigation();
  const scrollViewRef = useRef(null);
  const [activeButton, setActiveButton] = useState('button1');
  const [makePaymentBottomSheetVisible, setmakePaymentBottomSheetVisible] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [chapLoading, setChapLoading] = useState(false);
  const [payLoading, setPayLoading] = useState(false);
  const [activatedChapterList, setActivatedChapterList] = useState([]);
  const [roadChapList, setRoadChapList] = useState([]);
  const [selectedChapter, setSelectedChapter] = useState();
  const [currentUnitIndex, setCurrentUnitIndex] = useState(0);
  const [unitList, setUnitList] = useState([]);
  // const [ setPlansOptions] = useState([]);
  const [isSubscribe] = useState(false);
  // const [attemptCount, setAttemptCount] = useState(0);
  const [isProgress, setIsProgress] = useState(false);

  // const [diagnosticworksSubIdData, setDiagnosticworksSubIdData] = useState([]);
  const [diagnosticworksUnitIdData, setDiagnosticworksUnitIdData] = useState([]);
  const [diagnosticworksData, setDiagnosticworksData] = useState([]);
  const [selectedSubject, setSelectedSubject] = React.useState(null);
  const [filteredUnits, setFilterUnits] = useState([]);
  const [gradeId, setGradeId] = useState();
  const [sectionId, setSectionId] = useState();
  const [subjectList, setSubjectList] = useState([]);

  const getSubjectName = (_subjectId) => {
    return subjectList.find((sd) => sd.subjectId === _subjectId)?.name || '';
  };

  useEffect(() => {
    const studentloginAlldetails = storage.getString('studentlogindetails');
    const studentAllDetails = studentloginAlldetails ? JSON.parse(studentloginAlldetails) : {};
    const gradeId = studentAllDetails.gradeId;
    const sectionId = studentAllDetails.partnerSectionId;
    const categoryId = studentAllDetails.categoryId;
    const subjectList = studentAllDetails.subjectList.sort((a, b) => a.displaySeq - b.displaySeq);

    setGradeId(gradeId);
    setSectionId(sectionId);
    setSubjectList(subjectList);
    setSelectedSubject(subjectList[0].subjectId);
  }, []);

  useFocusEffect(
    React.useCallback(() => {
      // getChapterList();
      setFilterUnits([]);
      if (selectedSubject) {
        handlediagnosticapicall();
      }
    }, [selectedSubject])
  );

  useEffect(() => {
    if (diagnosticworksData?.length && diagnosticworksUnitIdData?.length) {
      setUnitList([]);
      setCurrentUnitIndex(0);
      getChapterList();
    }
  }, [diagnosticworksUnitIdData]);

  const handleButtonPress = (subjectId, index) => {
    setSelectedSubject(subjectId);
    const buttonWidth = 100;
    const scrollX = index * buttonWidth;
    if (scrollViewRef.current) {
      scrollViewRef.current.scrollTo({ x: scrollX, y: 0, animated: true });
    }
  };

  const handleButtonClick = (buttonName) => {
    setActiveButton(buttonName);
  };

  const handleUnitChangePress = (type) => {
    const index = currentUnitIndex;
    if (type === 'right') {
      if (index + 1 >= filteredUnits.length) {
        setCurrentUnitIndex(0);
      } else {
        setCurrentUnitIndex((prev) => prev + 1);
      }
    } else {
      if (index - 1 < 0) {
        setCurrentUnitIndex(filteredUnits.length - 1);
      } else {
        setCurrentUnitIndex((prev) => prev - 1);
      }
    }
  };

  const handleStartNeoJourney = () => {
    selectedChapter.resumeId = selectedChapter.id;
    if (selectedChapter?.resumeId) {
      navigation.navigate('DiagnosTicsAssessment', {
        subjectId: selectedSubject,
        subjectName: getSubjectName(selectedSubject),
        gradeId: gradeId,
        sectionId: sectionId,
        chapterId: selectedChapter.chapterId,
        unitId: unitList[currentUnitIndex].unitId,
        resumeId: selectedChapter.resumeId ?? '',
        chapterName: selectedChapter?.displayNames[0]?.name,
      });
    } else {
      navigation.navigate('NEOJourneyInstructions', {
        topic: selectedChapter?.displayNames[0]?.name,
        minCountDiagnostic: selectedChapter?.minCountDiagnostic,
        maxCountDiagnostic: selectedChapter?.maxCountDiagnostic,
        subjectId: selectedSubject,
        chapterId: selectedChapter.chapterId,
        unitId: unitList[currentUnitIndex].unitId,
        resumeId: selectedChapter.resumeId ?? '',
        subjectName: getSubjectName(selectedSubject),
        gradeId: gradeId,
        sectionId: sectionId,
        chapterName: selectedChapter?.displayNames[0]?.name,
      });
    }
  };

  useEffect(() => {
    if (unitList[currentUnitIndex]?.unitId) {
      unitList[currentUnitIndex].chapters.sort((a, b) => a.displaySeq - b.displaySeq);
      /* console.log('DW chapters',diagnosticworksData.map(d=>({chapterId: d.chapterId}))) */
      const _filteredUnits = [];
      unitList.forEach((unit) => {
        if (
          diagnosticworksData.find(
            (dw) => dw.unitId === unit.unitId && dw.subjectId === selectedSubject
          )
        ) {
          _filteredUnits.push(unit);
        }
      });

      setFilterUnits(_filteredUnits);

      const currentUnit = _filteredUnits[currentUnitIndex];
      const chapList = currentUnit?.chapters
        ?.filter((ch) => {
          return diagnosticworksData.find(
            (dw) =>
              dw.unitId === currentUnit.unitId &&
              dw.subjectId === selectedSubject &&
              dw.chapterId === ch.chapterId
          );
        })
        .map((val) => {
          return {
            ...val,
            status: '',
            resumeId: '',
          };
        });

      /* console.log('chapList', JSON.stringify(chapList.map(c=>({chapterId: c.chapterId, name: c.chapterDesc})),2,4)) */
      setActivatedChapterList(chapList);
      setSelectedChapter({
        ...chapList[0],
        status: '',
        resumeId: '',
      });
      const roadData = chapList?.map((val, index) => ({
        id: val.chapterId,
        name: val.displayNames[0].name,
        completed: false,
        isStarted: index === 0 ? true : false,
      }));
      setRoadChapList(roadData);
      getDiagnosticsDetailsByUnitId(chapList).catch(notifyMessage);
    }
  }, [unitList, currentUnitIndex]);

  const getChapterList = () => {
    setIsLoading(true);
    const accessToken = storage.getString('access_token');
    neoChaptersList(accessToken, selectedSubject)
      .then((res) => {
        res.data.units.sort((a, b) => a.displaySeq - b.displaySeq);
        setUnitList(res.data?.units || []);
        setIsLoading(false);
      })
      .catch((error) => {
        notifyMessage('Something went wrong while fetching chapters');
        navigation.goBack();
      });
  };

  const handlediagnosticapicall = () => {
    setPayLoading(true);
    const accessToken = storage.getString('access_token');

    diagnosticworks(accessToken, selectedSubject)
      .then((res) => {
        const data = res.data;
        setDiagnosticworksData(data);
        const unitids = data.map((val) => val.unitId);
        setDiagnosticworksUnitIdData(unitids);
        setPayLoading(false);
      })
      .catch((error) => {
        notifyMessage('Something went wrong while fetching diagnosticworks');
        navigation.goBack();
      });
  };

  const getDiagnosticsDetailsByUnitId = async (tpList) => {
    setChapLoading(true);
    const accessToken = storage.getString('access_token');

    let queryParams = {
      subjectId: selectedSubject,
      unitId: unitList[currentUnitIndex]?.unitId,
    };

    await getDiagnosticsDetails(accessToken, queryParams)
      .then((res) => {
        if (res.data?.length) {
          const progressChap = res.data.find(
            (val) => val.unitId === unitList[currentUnitIndex].unitId
          );
          if (progressChap) {
            modifyChapList(progressChap, tpList);
          }
        }
        setChapLoading(false);
      })
      .catch((error) => {
        notifyMessage('Something went wrong while fetching diagnostics details');
      });
  };

  const modifyChapList = (progressChap, tpList) => {
    if (progressChap.currentChapterStatus === 'INPROGRESS') {
      setIsProgress(true);
    } else {
      setIsProgress(false);
    }
    if (tpList?.length) {
      const tempList = tpList?.map((val) => {
        const progress = progressChap?.chapterDetailsDtos?.find(
          (ele) => ele.chapterId === val.chapterId
        );
        if (progress) {
          const topics = val?.topics?.map((topic) => {
            const topicStatus = progress?.topics?.find((pt) => pt.topicId === topic.topicId);
            if (topicStatus?.state) {
              return {
                ...topic,
                state: topicStatus.state,
              };
            }
            return {
              ...topic,
            };
          });
          return {
            ...val,
            topics,
            resumeId: progress.status === 'COMPLETED' ? '' : progressChap.id,
            status: progress.status,
            completionPercentage: progress.completionPercentage,
          };
        }
        return {
          ...val,
        };
      });
      setActivatedChapterList(tempList);
      const selected = tempList?.find((val) => val.status === 'INPROGRESS');
      if (selected) {
        setSelectedChapter({ ...selected });
      } else {
        setSelectedChapter({ ...tempList[0] });
      }

      const road = tempList.map((val) => ({
        id: val.chapterId,
        name: val.displayNames[0].name,
        completed: val.status === 'COMPLETED',
        isStarted: val.status === 'INPROGRESS',
      }));

      setRoadChapList(road);
    }
  };

  const showSelectedTopic = (chapterId) => {
    const temp = activatedChapterList.find((ele) => ele.chapterId === chapterId);
    if (temp) {
      setSelectedChapter(temp);
    }
  };
  return (
    <View style={[Layout.container]}>
      <View style={{ backgroundColor: '#0D0D1B' }}>
        <View style={[Layout.paddingForFullScreen]}>
          <View style={[Layout.rowHCenter, Layout.justifyContentBetween, Layout.display]}>
            <TouchableOpacity onPress={() => navigation.goBack()}>
              <View style={[Layout.row, Layout.alignItemsCenter, { display: 'flex' }]}>
                <Image
                  style={{
                    width: 7,
                    height: 11,
                    top: -1,
                    tintColor: Colors.streakTextColor,
                  }}
                  source={Images.header.backArrow}
                  resizeMode={'contain'}
                />
                <Text
                  style={[
                    Fonts.fontSizeExtraSmall,
                    Fonts.fontWeightLarge,
                    { color: Colors.streakTextColor, marginLeft: '4%' },
                  ]}
                >
                  NEO Journey
                </Text>
              </View>
            </TouchableOpacity>
          </View>
          <ScrollView ref={scrollViewRef} horizontal={true} showsHorizontalScrollIndicator={false}>
            <View style={[Layout.row, { marginTop: '3%', marginBottom: '3%' }]}>
              {subjectList &&
                subjectList.map((subject, index) => (
                  <TouchableOpacity
                    key={subject.subjectId}
                    style={[
                      styles.button,
                      {
                        borderColor:
                          subject.subjectId === selectedSubject
                            ? Colors.buttonTextColor
                            : Colors.buttonBorderColor,
                        borderWidth: subject.subjectId === selectedSubject ? 1 : 0,
                      },
                    ]}
                    onPress={() => handleButtonPress(subject.subjectId, index)}
                  >
                    <Text
                      style={[
                        subject.subjectId === selectedSubject
                          ? styles.activeButton
                          : styles.buttonText,
                        Fonts.fontWeightLarge,
                      ]}
                    >
                      {subject.name}
                    </Text>
                  </TouchableOpacity>
                ))}
            </View>
          </ScrollView>
          {isLoading ? null : filteredUnits.length ? (
            <View style={[Layout.rowHCenter, Layout.justifyContentBetween]}>
              <TouchableOpacity
                onPress={() => handleUnitChangePress('left')}
                disabled={currentUnitIndex === 0}
                style={{ opacity: currentUnitIndex === 0 ? 0.5 : 1 }}
              >
                <AntDesign name="arrowleft" color={'#27D4FA'} size={20} />
              </TouchableOpacity>
              <Text
                style={[
                  Fonts.fontSizeExtraSmall,
                  Fonts.fontWeightLarge,
                  Layout.textAlignCenter,
                  { color: Colors.white, width: '80%' },
                ]}
              >
                Unit {currentUnitIndex + 1}:{' '}
                {filteredUnits[currentUnitIndex]?.displayNames[0]?.name}
              </Text>
              <TouchableOpacity
                onPress={() => handleUnitChangePress('right')}
                style={{ opacity: currentUnitIndex === filteredUnits.length - 1 ? 0.5 : 1 }}
                disabled={currentUnitIndex === filteredUnits.length - 1}
              >
                <AntDesign name="arrowright" color={'#27D4FA'} size={20} />
              </TouchableOpacity>
            </View>
          ) : null}
        </View>
      </View>

      {chapLoading ? (
        <View style={styles.loader}>
          <ActivityIndicator size="large" color={Colors.buttonBackgroundColor} />
        </View>
      ) : filteredUnits == null || filteredUnits.length === 0 ? (
        <View style={{ flex: 1, alignItems: 'center' }}>
          <Text
            style={[
              Fonts.fontSizeTiny,
              Fonts.fontWeightLarge,
              { color: 'white', marginTop: '55%' },
            ]}
          >
            Data Not Available
          </Text>
        </View>
      ) : (
        <ScrollView>
          <View style={[Layout.paddingForFullScreen]}>
            <View
              style={[
                Layout.fullWidth,
                {
                  height: 160,
                  backgroundColor: Colors.CardBackgroundColor,
                  borderRadius: 14,
                  paddingBottom: '5%',
                },
              ]}
            >
              <View
                style={[
                  Layout.row,
                  Layout.justifyContentBetween,
                  {
                    padding: '4%',
                  },
                ]}
              >
                <View style={{ width: '65%' }}>
                  <Text
                    numberOfLines={1}
                    style={[Fonts.fontSizeTiny, Fonts.fontWeightLarge, { color: Colors.white }]}
                  >
                    Ch {selectedChapter?.displaySeq}: {selectedChapter?.displayNames?.[0]?.name}
                  </Text>
                  <Text
                    numberOfLines={2}
                    style={[
                      Fonts.fontSizeSmall,
                      Fonts.fontSizeSmall,
                      {
                        color: Colors.white,
                        marginTop: '3%',
                        opacity: Opacity.opacity,
                      },
                    ]}
                  >
                    {selectedChapter?.chapterDesc}
                  </Text>
                </View>
                <View>
                  <Circularprogressbar
                    progress={Math.round(selectedChapter?.completionPercentage ?? 0)}
                  />
                </View>
              </View>
              <View style={styles.divider} />
              <View
                style={[
                  Layout.row,
                  Layout.alignItemsCenter,
                  Layout.justifyContentBetween,
                  {
                    paddingTop: '3%',
                    paddingRight: '4%',
                    paddingLeft: '4%',
                  },
                ]}
              >
                <View style={{ width: isSubscribe ? '100%' : 'auto' }}>
                  <TouchableOpacity
                    disabled={selectedChapter?.status === 'COMPLETED'}
                    onPress={handleStartNeoJourney}
                    style={{
                      opacity: selectedChapter?.status === 'COMPLETED' ? 0.5 : 1,
                      marginTop: 5,
                    }}
                  >
                    <Text
                      style={[
                        Fonts.fontSizeTiny,
                        Fonts.fontWeightLarge,
                        {
                          color: Colors.buttonBorderColor,
                        },
                      ]}
                    >
                      START YOUR JOURNEY
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>

            <View style={styles.unitProgressCard}>
              <View
                style={[
                  Layout.row,
                  Layout.alignItemsCenter,
                  Layout.justifyContentBetween,
                  Layout.paddingForCard,
                ]}
              >
                <View>
                  <Text
                    style={[Fonts.fontSizeTiny, Fonts.fontWeightLarge, { color: Colors.white }]}
                  >
                    Unit Progress
                  </Text>
                  <Text
                    style={[Fonts.fontSizeSmall, Fonts.fontWeightSmall, { color: Colors.textGray }]}
                  >
                    Estimated time:{' '}
                  </Text>

                  {selectedChapter?.minCountDiagnostic === selectedChapter?.maxCountDiagnostic ||
                  selectedChapter?.minCountDiagnostic === 0 ? (
                    <Text
                      style={[
                        Fonts.fontSizeSmall,
                        Fonts.fontWeightSmall,
                        { color: Colors.textGray },
                      ]}
                    >
                      {selectedChapter?.maxCountDiagnostic} mins per chapter{' '}
                    </Text>
                  ) : (
                    <Text
                      style={[
                        Fonts.fontSizeSmall,
                        Fonts.fontWeightSmall,
                        { color: Colors.textGray },
                      ]}
                    >
                      {selectedChapter?.minCountDiagnostic}-{selectedChapter?.maxCountDiagnostic}{' '}
                      mins per chapter{' '}
                    </Text>
                  )}
                </View>
                <View style={[Layout.row]}>
                  <TouchableOpacity
                    onPress={() => handleButtonClick('button1')}
                    style={[styles.button1, activeButton === 'button1' && styles.activeButton1]}
                  >
                    <Image
                      source={Images.practiceJourney.roadStepper}
                      style={[
                        styles.buttonImage,
                        { width: 25, height: 25 },
                        activeButton === 'button1' && { tintColor: '#27D4FA' },
                        activeButton === 'button2' && { tintColor: 'white' },
                      ]}
                    />
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={() => handleButtonClick('button2')}
                    style={[styles.button1, activeButton === 'button2' && styles.activeButton1]}
                  >
                    <Image
                      source={Images.practiceJourney.menuStepper}
                      style={[
                        styles.buttonImage,
                        { width: 25, height: 25 },
                        activeButton === 'button2' && { tintColor: '#27D4FA' },
                      ]}
                    />
                  </TouchableOpacity>
                </View>
              </View>
              <View>
                {activeButton === 'button1' && (
                  <View
                    style={{
                      color: 'white',
                    }}
                  >
                    {roadChapList?.length ? <ProgressGamify chaptersList={roadChapList} /> : null}
                  </View>
                )}
                {activeButton === 'button2' && (
                  <View>
                    <UnitProgressChapterStepper
                      list={activatedChapterList?.map((ele) => {
                        return {
                          id: ele.chapterId,
                          name: ele.displayNames[0].name,
                          description: ele.chapterDesc,
                          completedStatus: ele.status === 'COMPLETED' ? 1 : 0,
                          topics: ele.topics,
                          status: ele.status,
                        };
                      })}
                      handlePress={showSelectedTopic}
                    />
                  </View>
                )}
              </View>
            </View>
          </View>
        </ScrollView>
      )}
    </View>
  );
};

export default NeoJourney;

const styles = StyleSheet.create({
  loader: {
    minHeight: '70%',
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
  activeButtonText: {
    color: Colors.buttonBorderColor,
  },
  divider: {
    height: 1,
    backgroundColor: '#0B0B18',
    borderWidth: 1,
  },
  unitProgressCard: {
    width: '100%',
    height: 'auto',
    backgroundColor: Colors.CardBackgroundColor,
    borderRadius: 14,
    marginTop: '4%',
    paddingBottom: '6%',
  },

  button1: {
    borderColor: 'lightgray',
    width: 50,
    height: 50,
    borderWidth: 1,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 10,
  },
  activeButton1: {
    borderColor: '#27D4FA',
  },
  buttomView: {
    height: 90,
    borderTopRightRadius: 14,
    borderTopLeftRadius: 14,
    borderTopWidth: 1,
    borderTopColor: Colors.white,
    padding: '5%',
  },
  enrollBtn: {
    height: 42,
    borderRadius: 7,
    backgroundColor: Colors.buttonBackgroundColor,
    paddingLeft: 20,
    paddingRight: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  activeButton: {
    color: Colors.buttonBorderColor,
  },
  buttonText: {
    color: Colors.white,
    opacity: Opacity.opacity,
  },
});
