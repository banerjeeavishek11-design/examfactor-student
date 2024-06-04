/* eslint-disable @typescript-eslint/no-misused-promises */
/* eslint-disable @typescript-eslint/no-unused-vars */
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
  Dimensions,
} from 'react-native';
import { Colors } from '../../theme/Variables';
import { useTheme } from '../../hooks';
import AntDesign from 'react-native-vector-icons/AntDesign';
import PrimaryGradient from '../LinearGradient/PrimaryGradient';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { ratingApp } from '../../services/ratingService';
import { useNavigation } from '@react-navigation/native';
import ThanksForYourFeedbackBottomSheet from './ThanksForYourFeedbackBottomSheet';
import { ScrollView } from 'react-native-gesture-handler';

const starRatings = [
  { id: 1, selected: false },
  { id: 2, selected: false },
  { id: 3, selected: false },
  { id: 4, selected: false },
  { id: 5, selected: false },
];

const lessThanThreeStarOptions = [
  { id: 1, name: 'Unclear and irrelevant questions', isChecked: false },
  { id: 2, name: 'Incorrect or misleading information', isChecked: false },
  { id: 3, name: 'Confusing and non-intuitive navigation', isChecked: false },
  { id: 4, name: 'Unappealing platform theme', isChecked: false },
];
const moreThanThreeStarOptions = [
  { id: 1, name: 'Great quality of questions', isChecked: false },
  { id: 2, name: 'Great quality of solutions', isChecked: false },
  { id: 3, name: 'Best platform interface', isChecked: false },
  { id: 4, name: 'Great platform theme', isChecked: false },
  { id: 5, name: 'Features are engaging', isChecked: false },
  { id: 6, name: 'Overall great experience', isChecked: false },
];

const deviceHeight = Dimensions.get('window').height;
const bottomSheetHeight = deviceHeight * 0.7;

const RateUsBottomSheet = (props) => {
  const navigation = useNavigation();
  const { setRateUsBottomsheet, rateUsBottomSheet, assessmentId, type } = props;
  const { Layout, Images, Fonts } = useTheme();
  const [selectedRating, setSelectedRating] = useState(0);
  const [submittedRating, setSubmittedRating] = useState(0);
  const [lessThanThreeOptions, setLessThanThreeOptions] = useState(lessThanThreeStarOptions);
  const [thanksForYourFeedbackBottomSheetVisible, setThanksForYourFeedbackBottomSheetVisible] =
    useState(false);

  const [comment, setComment] = useState('');
  const [selectedIssues, setSelectedIssues] = useState([]);
  const isTablet = Dimensions.get('window').width >= 600;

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

  const handleSlideDown = () => {
    setRateUsBottomsheet(false);
    setSubmittedRating(0);
    setSelectedRating(0);
  };

  const handleStarPress = (ratingId) => {
    setSelectedRating(ratingId);
    setSelectedIssues([]);
  };

  const toggleSelection = (name) => {
    if (selectedIssues.includes(name)) {
      setSelectedIssues((prevSelected) => prevSelected.filter((item) => item !== name));
    } else {
      setSelectedIssues((prevSelected) => [...prevSelected, name]);
    }
  };

  const submitRating = async (rating) => {
    const accessToken = await AsyncStorage.getItem('accessToken');
    await ratingApp(accessToken, rating)
      .then((res) => {
        setSubmittedRating(res.data);
        // console.log('res.data', res.data);
        setRateUsBottomsheet(false);
        setSelectedIssues([]);
        setSubmittedRating(0);
        setSelectedRating(0);
        setComment('');
        setThanksForYourFeedbackBottomSheetVisible(true);
        setTimeout(() => {
          setThanksForYourFeedbackBottomSheetVisible(false);
        }, 2000);
      })
      .catch((error) => {
        console.log('errorFromRating', error);
      });
    console.log(rating);
  };

  return (
    <View style={styles.container}>
      <Modal visible={rateUsBottomSheet} animationType="slide" transparent={true}>
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={isTablet ? styles.modalTabContainer : styles.modalContainer}
        >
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
                <Text>-</Text>
              </TouchableOpacity>
            </View>

            <View>
              <View style={{ marginTop: '5%' }}>
                <Text
                  style={[Fonts.fontSizeRegular, Fonts.fontWeightLarge, { color: Colors.white }]}
                >
                  How is your experience so far?
                </Text>
              </View>
              <ScrollView
                contentContainerStyle={{ paddingBottom: '0%' }}
                showsVerticalScrollIndicator={false}
              >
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
                <View style={styles.row}>
                  <Text style={styles.text}>Not satisfied</Text>
                  <Text style={styles.text}>Great</Text>
                </View>
                {selectedRating > 0 && (
                  <View style={{ marginTop: '8%' }}>
                    <View
                      style={{
                        flexDirection: 'column',
                      }}
                    >
                      <View
                        style={{
                          flexDirection: 'row',
                          justifyContent: 'center',
                          flexWrap: 'wrap',
                          rowGap: 10,
                          columnGap: 10,
                          marginBottom: 10,
                        }}
                      >
                        {lessThanThreeOptions.map((ele) => (
                          <TouchableOpacity
                            key={ele.id}
                            style={{
                              backgroundColor: Colors.CardBackgroundColor,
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
                                Fonts.fontSizeSmall,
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
                      onPress={() =>
                        submitRating({
                          rating: selectedRating,
                          comment: comment,
                          feedbacks: selectedIssues,
                          functionPoint: type,
                          functionPointId: assessmentId,
                        })
                      }
                    >
                      <PrimaryGradient styleProp={[styles.button]}>
                        <Text
                          style={[
                            Fonts.fontSizeRegular,
                            Fonts.fontWeightLarge,
                            { color: Colors.homeScreenSmallBtnText },
                          ]}
                        >
                          Submit
                        </Text>
                      </PrimaryGradient>
                    </TouchableOpacity>
                  </View>
                )}
              </ScrollView>
            </View>
          </View>
        </KeyboardAvoidingView>
      </Modal>
      <ThanksForYourFeedbackBottomSheet
        thanksForYourFeedbackBottomSheetVisible={thanksForYourFeedbackBottomSheetVisible}
        setThanksForYourFeedbackBottomSheetVisible={setThanksForYourFeedbackBottomSheetVisible}
      />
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
    backgroundColor: 'rgba(0, 0, 0, 0.9)',
  },
  bottomSheetContent: {
    // height: 500,
    // minHeight: bottomSheetHeight,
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
    color: Colors.streakTextColor,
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

export default RateUsBottomSheet;
