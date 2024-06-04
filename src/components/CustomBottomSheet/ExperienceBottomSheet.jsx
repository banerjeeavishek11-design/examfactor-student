import React, { useState, useEffect } from 'react';
import {
  View,
  Modal,
  StyleSheet,
  TouchableOpacity,
  Text,
  Image,
  TextInput,
  KeyboardAvoidingView,
  Platform,
  TouchableWithoutFeedback,
  Keyboard,
} from 'react-native';
import { Colors } from '../../theme/Variables';
import { useTheme } from '../../hooks';
// import AntDesign from 'react-native-vector-icons/AntDesign';
import PrimaryGradient from '../LinearGradient/PrimaryGradient';
// import AsyncStorage from '@react-native-async-storage/async-storage';
import { ratingApp } from '../../services/ratingService';
import { useNavigation } from '@react-navigation/native';
import { MMKV } from 'react-native-mmkv';
import { Dimensions } from 'react-native';

const starRatings = [
  { id: 1, selected: false },
  { id: 2, selected: false },
  { id: 3, selected: false },
  { id: 4, selected: false },
  { id: 5, selected: false },
];

const lessThanThreeStarOptions = [
  { id: 1, name: 'Question quality', isChecked: false },
  { id: 2, name: 'Unclear solutions', isChecked: false },
  { id: 3, name: 'Poor question visibility', isChecked: false },
  { id: 4, name: 'Non-functional buttons', isChecked: false },
  { id: 5, name: 'High loading time', isChecked: false },
  { id: 6, name: 'No change In question difficulty level', isChecked: false },
];
const moreThanThreeStarOptions = [
  { id: 1, name: 'Great question quality', isChecked: false },
  { id: 2, name: 'Excellent solution quality', isChecked: false },
  { id: 3, name: 'Easy to navigate', isChecked: false },
  { id: 4, name: 'Navigation', isChecked: false },
];

const storage = new MMKV();

const ExperienceBottomSheet = (props) => {
  const navigation = useNavigation();
  // const commentInputRef = useRef(null);
  const {
    setRateUsBottomsheet,
    rateUsBottomSheet,
    assessmentId,
    type,
    totalTime,
    timeSpentForEachQuestion,
    scholarShipTestName,
    subjectId,
  } = props;
  const { Layout, Images, Fonts } = useTheme();
  const isTablet = Dimensions.get('window').width >= 600;
  const [selectedRating, setSelectedRating] = useState(0);
  const [submittedRating, setSubmittedRating] = useState(0);
  console.log(submittedRating);
  const [lessThanThreeOptions, setLessThanThreeOptions] = useState(lessThanThreeStarOptions);
  // const [moreThanThreeOptions, setMoreThanThreeOptions] = useState(moreThanThreeStarOptions)
  const [comment, setComment] = useState('');
  const [selectedIssues, setSelectedIssues] = useState([]);

  useEffect(() => {
    // Update optionsData based on the selectedRating
    if (selectedRating >= 1 && selectedRating <= 3) {
      // Display the first set of options
      setLessThanThreeOptions(lessThanThreeStarOptions);
    } else if (selectedRating >= 4 && selectedRating <= 5) {
      // Display the second set of options
      setLessThanThreeOptions(moreThanThreeStarOptions);
    }
  }, [selectedRating]);

  // const handleSlideDown = () => {
  //   setRateUsBottomsheet(false);
  // };

  const handleStarPress = (ratingId) => {
    setSelectedRating(ratingId);
    // Reset selectedIssues when the star rating changes
    setSelectedIssues([]);
  };

  const toggleSelection = (name) => {
    if (selectedIssues.includes(name)) {
      // If the item is already selected, remove it
      setSelectedIssues((prevSelected) => prevSelected.filter((item) => item !== name));
    } else {
      // If the item is not selected, add it
      setSelectedIssues((prevSelected) => [...prevSelected, name]);
    }
  };

  const submitRating = async (rating) => {
    // const accessToken = await AsyncStorage.getItem('accessToken');
    const accessToken = storage.getString('access_token');
    await ratingApp(accessToken, rating)
      .then((res) => {
        setSubmittedRating(res.data);
        // console.log('res.data', res.data);
        if (type === 'ASSESSMENT') {
          navigation.replace('FinishTestSuccess', {
            totalTime,
            timeSpentForEachQuestion,
            scholarShipTestName,
          });
        } else {
          navigation.replace('ChapterWiseFinish', { subjectId });
        }
        setRateUsBottomsheet(false);
      })
      .catch((error) => {
        console.log('errorFromRating', error);
      });
    // console.log(rating);
  };

  const handleOutsideTap = () => {
    Keyboard.dismiss();
  };

  return (
    <View style={styles.container}>
      <Modal visible={rateUsBottomSheet} animationType="slide" transparent={true}>
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={isTablet ? styles.modalTabContainer : styles.modalContainer}
        >
          <TouchableWithoutFeedback onPress={handleOutsideTap}>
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
              {/* <T<TouchableOpacity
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
              <TouchableOpacity
                style={styles.slideIndicator}
                onPress={handleSlideDown}
              >
                <Text>-</Text>
              </TouchableOpacity>
            </View> */}

              <View>
                <View style={{ marginTop: '5%' }}>
                  <Text
                    style={[Fonts.fontSizeRegular, Fonts.fontWeightLarge, { color: Colors.white }]}
                  >
                    How is your experience so far?
                  </Text>
                </View>

                <View style={styles.row}>
                  {starRatings.map((rating) => (
                    <TouchableOpacity key={rating.id} onPress={() => handleStarPress(rating.id)}>
                      <Image
                        style={{
                          width: 48,
                          height: 48,
                          tintColor: rating.id <= selectedRating ? '#FFAB48' : '#585868',
                        }}
                        source={Images.profile.rateUsStar}
                        resizeMode={'contain'}
                      />
                    </TouchableOpacity>
                  ))}
                </View>
                {selectedRating === 0 && (
                  <View style={styles.row}>
                    <Text style={styles.text}>Not satisfied</Text>
                    <Text style={styles.text}>Great</Text>
                  </View>
                )}
                {selectedRating > 0 && (
                  <View style={{ marginTop: '8%' }}>
                    <View
                      style={{
                        flexDirection: 'column',
                      }}
                    >
                      {/* {Array.from(
                      { length: Math.ceil(lessThanThreeOptions.length / 2) },
                      (_, rowIndex) => (
                      
                      )
                    )} */}
                      <View
                        style={{
                          flexDirection: 'row',
                          justifyContent: 'center',
                          flexWrap: 'wrap',
                          rowGap: 10,
                          columnGap: 10,
                          marginBottom: 10, // Adjust the margin as needed
                        }}
                      >
                        {lessThanThreeOptions.map((ele) => (
                          <TouchableOpacity
                            key={ele.id}
                            style={{
                              backgroundColor: Colors.CardBackgroundColor,
                              // 48% to leave some space between buttons
                              height: 42,
                              paddingHorizontal: 12,
                              display: 'flex',
                              justifyContent: 'center',
                              alignItems: 'center',
                              borderRadius: 4,
                              borderWidth: 2,
                              borderColor: selectedIssues.includes(ele.name)
                                ? Colors.buttonBackgroundColor
                                : 'transparent',
                            }}
                            onPress={() => toggleSelection(ele.name)}
                          >
                            <Text
                              style={[
                                Fonts.fontSizeTiny,
                                Fonts.fontWeightSmall,
                                Layout.textAlignCenter,
                                {
                                  color: selectedIssues.includes(ele.name)
                                    ? Colors.buttonBackgroundColor
                                    : '#7A7A82',
                                },
                              ]}
                            >
                              {ele.name}
                            </Text>
                          </TouchableOpacity>
                        ))}
                      </View>
                    </View>

                    <View
                      style={[
                        Layout.display,
                        Layout.row,
                        Layout.alignItemsCenter,
                        styles.inputField,
                        { paddingHorizontal: 10, marginTop: '5%', height: 90 },
                      ]}
                    >
                      <TextInput
                        style={[
                          Layout.fullWidth,
                          Layout.justifyContentCenter,
                          Fonts.textCenter,
                          Fonts.fontSizeExtraSmall,
                          {
                            color: Colors.inputFieldTextColor,
                            textAlign: 'left',
                            paddingLeft: '0%',
                            minHeight: 70,
                            verticalAlign: 'top',
                          },
                        ]}
                        placeholder="Add Comment"
                        placeholderTextColor="#7A7A82"
                        multiline={true}
                        value={comment}
                        onChangeText={(text) => setComment(text)}
                      />
                    </View>

                    <TouchableOpacity
                      style={styles.buttonContainer}
                      onPress={submitRating({
                        rating: selectedRating,
                        comment: comment,
                        feedbacks: selectedIssues,
                        functionPoint: type,
                        functionPointId: assessmentId,
                      })}
                    >
                      <PrimaryGradient styleProp={[styles.button]}>
                        <Text
                          style={[
                            Fonts.fontSizeRegular,
                            Fonts.fontWeightLarge,
                            { color: Colors.homeScreenSmallBtnText },
                          ]}
                        >
                          SUBMIT
                        </Text>
                      </PrimaryGradient>
                    </TouchableOpacity>
                  </View>
                )}
              </View>
            </View>
          </TouchableWithoutFeedback>
        </KeyboardAvoidingView>
      </Modal>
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
    backgroundColor: 'rgba(0, 0, 0, 1)',
  },
  modalTabContainer: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.9)',
  },
  bottomSheetContent: {
    // height:500,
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
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: '5%',
  },
  text: {
    textAlign: 'center',
    color: '#7A7A82',
  },
  buttonContainer: {
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  button: {
    padding: 10,
    paddingTop: 11,
    width: '100%',
    borderRadius: 9,
    alignItems: 'center',
    marginTop: '5%',
  },
  inputField: {
    height: 48,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
    borderRadius: 4,
  },
});

export default ExperienceBottomSheet;
