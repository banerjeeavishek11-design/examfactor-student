// import { StyleSheet, Text, View, } from 'react-native'
// import React, { useEffect, useState } from 'react'
// import { useTheme } from '../../hooks';
// import { Colors } from '../../theme/Variables';
// import { ScrollView } from 'react-native-gesture-handler';
// import { CommonButton } from '../../theme';
// import Rightarrow from 'react-native-vector-icons/AntDesign';
// import { useDispatch } from 'react-redux';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import { getChooseYourGoalData } from '../../services/chooseYourGoalService';
// import { showChooseYourGoalData } from '../../store/chooseYourGoalData';
// import { getStudentSelectedGoalByToken } from '../../services/myGoalsService';
// // import { showMyGoalData } from '../../store/myGoalData';
// import { showStudentSelectedGoalData } from '../../store/studentSelectedGoalData';
// import { saveGoals } from '../../services/myGoalsService';

// const Category = ({ navigation }) => {
//     const { Layout, Images, Fonts, Common } = useTheme();
//     const dispatch = useDispatch();
//     const [chooseYourGoal, setChooseYourGoal] = useState([])

//     useEffect(() => {
//         getGoalDataFromService()
//     }, [])

//     const getChooseYourGoalDataByToken = async () => {
//         try {
//             const accessToken = await AsyncStorage.getItem('accessToken');
//             let chooseYourGoalData = await getChooseYourGoalData(accessToken);
//             setChooseYourGoal(chooseYourGoalData.data)
//         } catch (error) {
//             console.log('consolefromCategory', error)
//         }
//     }

//     const getGoalDataFromService = async () => {
//         try {
//             const accessToken = await AsyncStorage.getItem('accessToken');
//             let selectedGoalsByStudent = await getStudentSelectedGoalByToken(accessToken)
//             storeStudentSelectedGoalInRedux = selectedGoalsByStudent.data.selectedGoals
//             if (storeStudentSelectedGoalInRedux.length > 0) {
//                 dispatch(showStudentSelectedGoalData(storeStudentSelectedGoalInRedux))
//                 navigation.navigate('AuthorizecStack')
//             }
//             else {
//                 getChooseYourGoalDataByToken()
//             }
//         } catch (error) {
//             console.log('consolefromCategory', error)
//         }
//     }

//     // const goToChooseYourGoal = async (chooseGoal) => {
//     //     try {
//     //         const accessToken = await AsyncStorage.getItem('accessToken');
//     //         let chooseGoalByStudent = await saveGoals(accessToken, chooseGoal)
//     //         console.log('chooseGoalByStudent', chooseGoalByStudent)
//     //         navigation.navigate('AuthorizecStack')
//     //     } catch (error) {
//     //         console.log('consolefromCategoryForGoalPost', error)
//     //     }
//     // }

//     return (
//         <View style={styles.container}>
//             <View style={{ paddingRight: '4%', paddingLeft: '4%', marginTop: '10%' }}>
//                 <Text style={[Fonts.fontSizeRegular, Fonts.fontWeightLarge, { color: Colors.white, fontFamily: 'Poppins-Bold' }]}>Choose your goal</Text>
//             </View>
//             <ScrollView>
//                 {chooseYourGoal.map((ele, i) => (
//                     <View key={i} style={{ paddingRight: '4%', paddingLeft: '4%', marginTop: '5%' }}>
//                         <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightLarge, { color: Colors.textGray }]}>{ele.displayValue}</Text>
//                         {ele.exams.map((item, i) =>
//                             <View key={i}>
//                                 <CommonButton
//                                     title={item.displayValue}
//                                     onPress={() => goToChooseYourGoal(
//                                         {
//                                             categoryId: ele.categoryId,
//                                             categoryName: ele.displayValue,
//                                             exams: [
//                                                 {
//                                                     examId: item.examId,
//                                                     exam: item.displayValue,
//                                                     subjects: item.subjects
//                                                 }
//                                             ]
//                                         }
//                                     )}
//                                     icon={<Rightarrow name="arrowright" color={'#27D4FA'} size={20} />}
//                                     titleColor={Colors.white}
//                                 />
//                             </View>
//                         )}
//                     </View>
//                 ))}
//             </ScrollView>
//         </View>
//     )
// }

// export default Category;

// const styles = StyleSheet.create({
//     container: {
//         flex: 1,
//         backgroundColor: Colors.screenBackgroundColor,
//     },
//     button: {
//         borderRadius: 16,
//         overflow: 'hidden',
//         alignItems: 'center',
//         justifyContent: 'center',
//         backgroundColor: Colors.categoryScreenbuttonBackgroundColor,
//         width: '100%',
//         height: 50,
//         borderWidth: 1,
//         paddingLeft: '4%',
//         paddingRight: '4%',
//         marginTop: '3%'
//     },
//     btnText: {
//         color: 'white',
//     },
//     image: {
//         width: 25,
//         height: 12,
//         marginLeft: '4%',
//     },
//     textstyle: {
//         fontSize: 14,
//         fontWeight: 700,
//         color: Colors.white
//     }

// })

import { StyleSheet, Text, View, ActivityIndicator } from 'react-native';
import React, { useEffect, useState } from 'react';
import { useTheme } from '../../hooks';
import { Colors, Opacity } from '../../theme/Variables';
import { ScrollView } from 'react-native-gesture-handler';
import { CommonButton } from '../../theme';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useDispatch } from 'react-redux';
import { useNavigation } from '@react-navigation/native';
import { getChooseYourGoalDataByToken } from '../../services/chooseYourGoalService';
import {
  saveGoalsByStudent,
  getStudentSelectedGoalByToken,
} from '../../services/studentSelectedGoalService';
import { showStudentSelectedGoalData } from '../../store/studentSelectedGoalData';
import { notifyMessage } from '../../utils/error-toast-API';
import AntDesign from 'react-native-vector-icons/AntDesign';
import WebEngage from 'react-native-webengage';

var webengage = new WebEngage();

const CategoryScreen = () => {
  const { Layout, Images, Fonts, Common } = useTheme();
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const [category, setCategory] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [getIndex, setGetIndex] = useState();

  useEffect(() => {
    getChooseYourGoal().catch(notifyMessage);
  }, []);

  const getChooseYourGoal = async () => {
    const accessToken = await AsyncStorage.getItem('accessToken');
    getChooseYourGoalDataByToken(accessToken)
      .then((res) => {
        const sortedCategory = res?.data?.sort((a, b) => a.displaySequence - b.displaySequence);
        setCategory(sortedCategory);
      })
      .catch(async (error) => {
        console.log('consolefromCategoryforallgoal', error);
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

  // const storeStudentSelectedGoals = async (chooseGoal,i) => {
  //   setGetIndex(i);
  //   try {
  //     const accessToken = await AsyncStorage.getItem("accessToken");
  //     await saveGoalsByStudent(
  //       accessToken,
  //       createPayloadForSetGoal(chooseGoal)
  //     );
  //     await getStudentSelectedGoal();
  //   } catch (error) {
  //     console.log("consolefromChangeYourGoalBottomSheetForGoalPost", error);
  //     if (error?.response?.status === 401) {
  //       navigation.reset({
  //         index: 0,
  //         routes: [{ name: "Login" }],
  //       });
  //       AsyncStorage.removeItem("accessToken");
  //       notifyMessage("Login required");
  //     } else {
  //       notifyMessage("Something went wrong while saving your goal");
  //     }
  //   }
  // };

  const storeStudentSelectedGoals = async (chooseGoal, i) => {
    setGetIndex(i);
    const accessToken = await AsyncStorage.getItem('accessToken');
    const selectedGoalAfterConfirmation = createPayloadForSetGoal(chooseGoal);
    saveGoalsByStudent(accessToken, selectedGoalAfterConfirmation)
      .then(async (res) => {
        // console.log("resFromSelectGoalpostcall", res.data);
        const responseData = res.data;
        await AsyncStorage.setItem('firstLogin', JSON.stringify(responseData));
        console.log('Stored selected goals data in AsyncStorage:', responseData.firstLogin);
        webengage.track('set_your_goal_clicked', {
          goal_name: selectedGoalAfterConfirmation.exams[0].examId,
          page_url: '',
        });
        getStudentSelectedGoal().catch(notifyMessage);
      })
      .catch(async (error) => {
        console.log('consolefromChangeYourGoalBottomSheetForGoalPost', error);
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
      });
  };

  const getStudentSelectedGoal = async () => {
    setIsLoading(true);
    const accessToken = await AsyncStorage.getItem('accessToken');
    await getStudentSelectedGoalByToken(accessToken)
      .then(async (response) => {
        const subjects = response.data.selectedGoals[0].exams[0].subjects;
        subjects.sort((a, b) => a.displaySequence - b.displaySequence);
        console.log('finalselectedgoalbystudent', response.data.selectedGoals);
        dispatch(showStudentSelectedGoalData(response.data.selectedGoals));
        await AsyncStorage.setItem('selectedGoals', JSON.stringify(response.data.selectedGoals));
        setIsLoading(false);
        navigation.reset({
          index: 0,
          routes: [{ name: 'AuthorizecStack' }],
        });
      })
      .catch((error) => {
        console.log('finalselectedgoalbystudent', error);
      });
  };

  return (
    <View style={[Layout.container]}>
      <View style={[Layout.paddingForFullScreen, { marginTop: '5%' }]}>
        <Text
          style={[
            Fonts.fontSizeRegular,
            Fonts.fontWeightLarge,
            { color: Colors.white, fontFamily: 'Poppins-Bold' },
          ]}
        >
          Choose your goal
        </Text>
      </View>
      <ScrollView>
        {category?.map((ele, i) => (
          <View key={i} style={{ paddingRight: '4%', paddingLeft: '4%', marginTop: '5%' }}>
            <Text
              style={[
                Fonts.fontSizeRegular,
                Fonts.fontWeightTiny,
                { color: Colors.white, opacity: Opacity.opacity },
              ]}
            >
              {ele.displayValue}
            </Text>
            {ele.exams.map((item, i) => (
              <View key={i}>
                <CommonButton
                  title={item.displayValue}
                  titleColor={Colors.white}
                  onPress={() =>
                    storeStudentSelectedGoals(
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
      </ScrollView>
    </View>
  );
};

export default CategoryScreen;

const styles = StyleSheet.create({});
