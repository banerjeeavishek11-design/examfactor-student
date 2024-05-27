/* eslint-disable @typescript-eslint/no-unused-vars */
import React, { useState, useEffect } from 'react';
import {
  View,
  Button,
  Modal,
  StyleSheet,
  TouchableOpacity,
  Text,
  Image,
  ScrollView,
  ActivityIndicator,
  Alert,
  Dimensions,
} from 'react-native';
import { Colors } from '../../theme/Variables';
import { useTheme } from '../../hooks';
import AntDesign from 'react-native-vector-icons/AntDesign';
import { CommonButton } from '../../theme';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getChooseYourGoalDataByToken } from '../../services/chooseYourGoalService';
import {
  getStudentSelectedGoalByToken,
  saveGoalsByStudent,
} from '../../services/studentSelectedGoalService';
import { showStudentSelectedGoalData } from '../../store/studentSelectedGoalData';
import GoalChangeConfirmationBottomSheet from './GoalChangeConfirmationBottomSheet';
import { notifyMessage } from '../../utils/error-toast-API';
import WebEngage from 'react-native-webengage';

var webengage = new WebEngage();

const ReferandearnBottomsheet = (props) => {
  const { setchangeYourCategoryBottomsheetVisible, changeYourCategoryBottomsheetVisible } = props;
  const { Layout, Images, Fonts } = useTheme();
  const isTablet = Dimensions.get('window').width >= 600;
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const [category, setCategory] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [getIndex, setGetIndex] = useState(null);
  const [previousIndex, setPreviousIndex] = useState(null);
  const [selectedGoalAfterConfirmation, setSelectedGoalAfterConfirmation] = useState();
  // const [
  //   GoalChangeConfirmationBottomSheetVisible,
  //   SetGoalChangeConfirmationBottomSheetVisible,
  // ] = useState(false);

  useEffect(() => {
    // getChooseYourGoal().catch(notifyMessage);
    return () => {
      setSelectedGoalAfterConfirmation(null);
    };
  }, []);

  useEffect(() => {
    if (selectedGoalAfterConfirmation) {
      Alert.alert('Are you sure to change the goal?', '', [
        {
          text: 'No',
          onPress: () => setGetIndex(previousIndex),
        },
        {
          text: 'Yes',
          onPress: () => {
            changeGoalAfterConfirmation(true).catch(notifyMessage);
          },
        },
      ]);
    }
  }, [selectedGoalAfterConfirmation]);

  const handleSlideDown = () => {
    setchangeYourCategoryBottomsheetVisible(false);
  };

  const getChooseYourGoal = async () => {
    const accessToken = await AsyncStorage.getItem('accessToken');
    getChooseYourGoalDataByToken(accessToken)
      .then((res) => {
        const sortedCategory = res.data.sort((a, b) => a.displaySequence - b.displaySequence);
        setCategory(sortedCategory);
      })
      .catch(async (error) => {
        // Alert.alert('Network Error', error.message);
        if (error?.response?.status === 401 || error.code === 'invalid_grant') {
          navigation.reset({
            index: 0,
            routes: [{ name: 'Login' }],
          });
          await AsyncStorage.removeItem('accessToken');
          notifyMessage('Login required');
        } else {
          notifyMessage('Something went wrong while fetching goals');
        }
      });
  };

  const createPayloadForSetGoal = (setGoal) => {
    let selectedGoal = setGoal.exams[0].subjects.map((sub) => {
      let obj = {
        subjectId: sub.subjectId,
        subject: sub.displayValue,
      };
      return obj;
    });
    setGoal.exams[0].subjects = selectedGoal;
    return setGoal;
  };

  // eslint-disable-next-line @typescript-eslint/require-await
  const setChangesGoal = async (chooseGoal, i) => {
    setPreviousIndex(getIndex);
    setGetIndex(i);
    setSelectedGoalAfterConfirmation(createPayloadForSetGoal(chooseGoal));
  };

  const getStudentSelectedGoal = async () => {
    const accessToken = await AsyncStorage.getItem('accessToken');
    await getStudentSelectedGoalByToken(accessToken)
      .then(async (response) => {
        const subjects = response.data.selectedGoals[0].exams[0].subjects;
        subjects.sort((a, b) => a.displaySequence - b.displaySequence);
        dispatch(showStudentSelectedGoalData(response.data.selectedGoals));
        await AsyncStorage.setItem('selectedGoals', JSON.stringify(response.data.selectedGoals));
      })
      .catch(() => {});
  };

  const changeGoalAfterConfirmation = async (isChangedGoal) => {
    if (isChangedGoal) {
      try {
        setIsLoading(true);
        // setGetIndex(i);
        const accessToken = await AsyncStorage.getItem('accessToken');
        await saveGoalsByStudent(accessToken, selectedGoalAfterConfirmation);
        await getStudentSelectedGoal();
        setIsLoading(false);
        setchangeYourCategoryBottomsheetVisible(false);
        webengage.track('set_your_goal_clicked', {
          goal_name: selectedGoalAfterConfirmation.exams[0].examId,
          page_url: '',
        });
        // SetGoalChangeConfirmationBottomSheetVisible(false);
      } catch (error) {
        if (error?.response?.status === 401 || error.code === 'invalid_grant') {
          navigation.reset({
            index: 0,
            routes: [{ name: 'Login' }],
          });
          await AsyncStorage.removeItem('accessToken');
          notifyMessage('Login required');
        } else {
          notifyMessage('Something went wrong while saving your goal');
        }
      }
    }
  };

  return (
    <View style={styles.container}>
      <Modal
        visible={changeYourCategoryBottomsheetVisible}
        animationType="slide"
        transparent={true}
        // onRequestClose={closeBottomSheet}
      >
        <View style={isTablet ? styles.modalTabContainer : styles.modalContainer}>
          {/* {isLoading ? (
            <View style={styles.loader}>
              <ActivityIndicator size="large" color="white" />
            </View>
          ) : ( */}
          <View
            style={[
              styles.bottomSheetContent,
              isTablet && {
                height: 'auto',
                width: '50%',
                alignSelf: 'center',
                justifyContent: 'center',
                borderBottomEndRadius: 10,
                borderBottomStartRadius: 10,
              },
              Layout.paddingForCard,
              { backgroundColor: Colors.bottomTabBackgroundColor },
            ]}
          >
            <TouchableOpacity
              onPress={handleSlideDown}
              style={{
                position: 'absolute',
                top: isTablet ? -30 : -35,
                left: isTablet ? '112%' : '98%',
              }}
            >
              <AntDesign name="close" size={24} color="white" />
            </TouchableOpacity>
            <View style={styles.center}>
              <TouchableOpacity style={styles.slideIndicator} onPress={handleSlideDown}>
                <AntDesign name="minus" size={24} color="#2F2B3A" />
              </TouchableOpacity>
            </View>
            <View style={{ marginTop: '5%' }}>
              <Text
                style={[
                  Fonts.fontSizeRegular,
                  Fonts.fontWeightLarge,
                  { color: Colors.white, bottom: 5 },
                ]}
              >
                Change your Goal
              </Text>
            </View>
            <ScrollView
              contentContainerStyle={{ paddingBottom: '10%' }}
              showsVerticalScrollIndicator={false}
            >
              {category?.length > 0 ? (
                <>
                  {category?.map((ele, i) => (
                    <View
                      key={i}
                      style={{
                        paddingRight: '4%',
                        paddingLeft: '4%',
                        marginTop: '5%',
                      }}
                    >
                      <Text
                        style={[
                          Fonts.fontSizeRegular,
                          Fonts.fontWeightTiny,
                          { color: Colors.textGray },
                        ]}
                      >
                        {ele.displayValue}
                      </Text>
                      {ele.exams.map((item, i) => (
                        <View key={i}>
                          <CommonButton
                            title={item.displayValue}
                            titleColor={Colors.white}
                            hasBorder={item.examId === getIndex}
                            onPress={() =>
                              setChangesGoal(
                                {
                                  categoryId: ele.categoryId,
                                  categoryName: ele.displayValue,
                                  exams: [
                                    {
                                      examId: item.examId,
                                      exam: item.displayValue,
                                      subjects: [...item.subjects],
                                    },
                                  ],
                                },
                                item.examId
                              )
                            }
                            icon={
                              isLoading && item.examId == getIndex ? (
                                <ActivityIndicator size="small" color={Colors.buttonBorderColor} />
                              ) : (
                                <AntDesign name="arrowright" color={'#27D4FA'} size={20} />
                              )
                            }
                          />
                        </View>
                      ))}
                    </View>
                  ))}
                </>
              ) : (
                <>
                  <Text
                    style={[
                      Fonts.fontSizeRegular,
                      Fonts.fontWeightSmall,
                      {
                        color: Colors.white,
                        textAlign: 'center',
                        marginTop: '10%',
                      },
                    ]}
                  >
                    No Goal Found
                  </Text>
                </>
              )}
            </ScrollView>
          </View>
        </View>
      </Modal>
      {/* <GoalChangeConfirmationBottomSheet
        SetGoalChangeConfirmationBottomSheetVisible={
          SetGoalChangeConfirmationBottomSheetVisible
        }
        GoalChangeConfirmationBottomSheetVisible={
          GoalChangeConfirmationBottomSheetVisible
        }
        changeGoalAfterConfirmation={changeGoalAfterConfirmation}
        setchangeYourCategoryBottomsheetVisible={
          setchangeYourCategoryBottomsheetVisible
        }
      /> */}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0, 0, 0, 0.9)',
  },
  modalTabContainer: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.9)',
  },
  loader: {
    minHeight: '100%',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  bottomSheetContent: {
    maxHeight: 500,
    height: 'auto',
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
    borderTopWidth: 2,
    borderColor: Colors.textGray,
  },
  center: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  slideIndicator: {
    width: 88,
    height: 8,
    backgroundColor: '#2F2B3A',
    borderRadius: 20,
    alignSelf: 'center',
  },
  line: {
    position: 'absolute',
    top: '70%',
    left: 18,
    right: 18,
    borderBottomWidth: 1,
    borderBottomColor: 'white',
  },
  button: {
    backgroundColor: Colors.buttonBackgroundColor,
    padding: 10,
    paddingTop: 11,
    borderRadius: 9,
    alignItems: 'center',
  },
});

export default ReferandearnBottomsheet;
