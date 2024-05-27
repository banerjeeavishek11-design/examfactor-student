import { StyleSheet, Text, View, Modal, TouchableOpacity } from 'react-native';
import React, { useState } from 'react';
import { Colors } from '../../theme/Variables';
import { useTheme } from '../../hooks';
import { useSelector } from 'react-redux';
import AntDesign from 'react-native-vector-icons/AntDesign';
import PrimaryGradient from '../LinearGradient/PrimaryGradient';
import RadioButton from '../RadioButton/RadioButton';
import { useNavigation } from '@react-navigation/native';
import { Dimensions } from 'react-native';

const ScholarShipTestAllSubjectBottomSheet = (props) => {
  const {
    setOpenScholarShipTestAllSubjectBottomSheetVisible,
    openScholarShipTestAllSubjectBottomSheetVisible,
  } = props;
  const { Layout, Fonts } = useTheme();
  const navigation = useNavigation();

  const [option, setOption] = useState('');
  const [specificSubjactId, setSpecificSubjactId] = useState();
  const [specificSubject, setSpecificSubject] = useState();

  const selectedGoals = useSelector((state) => state.myGoalData.chooseMyGoalDataContainer);
  const examName = selectedGoals[0].exams[0].exam;
  const capitalizedExamName = examName?.charAt(0).toUpperCase() + examName?.slice(1).toLowerCase();
  const isTablet = Dimensions.get('window').width >= 600;
  const handleSlideDown = () => {
    setOpenScholarShipTestAllSubjectBottomSheetVisible(false);
    setOption('');
  };

  const handleOptionChange = (subjectId, subjectName) => {
    setOption(subjectId);
    setSpecificSubjactId(subjectId);
    setSpecificSubject(subjectName);
  };

  const handleApply = () => {
    setOpenScholarShipTestAllSubjectBottomSheetVisible(false);
    setOption('');
    navigation.navigate('ScholarShipTestInstruction', {
      subjectId: specificSubjactId,
      subjectName: specificSubject,
    });
  };

  return (
    <View style={styles.container}>
      <Modal
        visible={openScholarShipTestAllSubjectBottomSheetVisible}
        animationType="slide"
        transparent={true}
      >
        <View style={isTablet ? styles.modalTabContainer : styles.modalContainer}>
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
            <View style={[{ marginTop: '5%' }]}>
              <Text
                style={[Fonts.fontSizeExtraSmall, Fonts.fontWeightLarge, { color: Colors.white }]}
              >
                {selectedGoals[0].categoryName} {capitalizedExamName}
              </Text>
              <Text
                style={[Fonts.fontSizeTiny, Fonts.fontWeightSmall, { color: '#E2E2E2', top: 2 }]}
              >
                Choose your subject for free test
              </Text>
            </View>
            <View>
              {selectedGoals.map((ele) =>
                ele.exams.map((item) =>
                  item.subjects.map((sub) => {
                    return (
                      <TouchableOpacity
                        key={sub.subjectId}
                        style={styles.radioButtonContainer}
                        onPress={() => handleOptionChange(sub.subjectId, sub.subject)}
                        activeOpacity={1}
                      >
                        <View style={{ marginLeft: 10 }}>
                          <RadioButton isActive={option === sub.subjectId} />
                        </View>
                        <Text
                          style={[
                            Fonts.fontSizeTiny,
                            Fonts.fontWeightSmall,
                            { color: Colors.white, marginLeft: 8 },
                          ]}
                        >
                          {sub.subject}
                        </Text>
                      </TouchableOpacity>
                    );
                  })
                )
              )}
            </View>

            <TouchableOpacity
              style={[styles.buttonContainer, { opacity: option === '' ? 0.5 : 1 }]}
              onPress={handleApply}
              disabled={option === ''}
            >
              <PrimaryGradient styleProp={[styles.button, Layout.rowHCenter]}>
                <Text
                  style={[
                    Fonts.fontSizeRegular,
                    Fonts.fontWeightLarge,
                    { color: Colors.homeScreenSmallBtnText },
                  ]}
                >
                  Start Scholarship Test
                </Text>
                <AntDesign name="arrowright" size={20} color="black" />
              </PrimaryGradient>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default ScholarShipTestAllSubjectBottomSheet;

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
  bottomSheetContent: {
    // height: 320,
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
    justifyContent: 'center',
    marginTop: '5%',
  },
  radioButtonContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 20,
    backgroundColor: '#22222F',
    borderRadius: 12,
    height: 52,
    marginTop: 10,
    width: '100%',
  },
});
