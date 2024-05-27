/* eslint-disable @typescript-eslint/no-unused-vars */
import React, { useState } from 'react';
import { View, Modal, StyleSheet, TouchableOpacity, Text, Dimensions } from 'react-native';
import { Colors } from '../../theme/Variables';
import { useTheme } from '../../hooks';
import AntDesign from 'react-native-vector-icons/AntDesign';
import { ScrollView } from 'react-native-gesture-handler';
import HTMLView from 'react-native-htmlview';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getAssessmentsByAssessmentId } from '../../services/assessmentService';
import { notifyMessage } from '../../utils/error-toast-API';

const AssessmentGeneralInstructions = (props) => {
  const {
    setAssessmentGeneralInstrucitionsBottomSheetVisible,
    assessmentGeneralInstrucitionsBottomSheetVisible,
    assessmentId,
  } = props;
  const isTablet = Dimensions.get('window').width >= 600;
  const { Layout, Images, Fonts } = useTheme();
  const [isLoading, setIsLoading] = useState(true);
  const [assessmentInstruction, setAssessmentInstruction] = useState('');

  const customStyles = {
    p: {
      // Add your custom styles for the span tag here
      fontSize: 12,
      fontWeight: '400',
      color: 'white',
      marginTop: '2%',
      textAlign: 'left',
      // marginTop: 0,
    },
    li: {
      color: 'white',
    },
    ul: {
      color: 'white',
    },
    ol: {
      color: 'white',
    },
    'img[src="https://lh4.googleusercontent.com/OqmT1i0fdOvt0sBMdhW3N6FpI_FRY-4RZSaEycgInNgw-ASoArpxpdHdStkXmHFFOuyEBCJyqd6JqVMaBpmDFO7-CHxvCO24o43HLV8mEH0kujUDnJu4X06MLK056WgWtunCJmPM9EAuPPtNmiTXMKY"]':
      {
        maxWidth: 20, // Customize the maximum width
        height: 20,
      },
  };

  const handleSlideDown = () => {
    setAssessmentGeneralInstrucitionsBottomSheetVisible(false);
  };

  // useEffect(() => {
  //   getAssessmentInstructionById();
  // }, []);

  const getAssessmentInstructionById = async () => {
    let queryParams = {
      mode: 'INSTRUCTION',
    };
    const accessToken = await AsyncStorage.getItem('accessToken');
    await getAssessmentsByAssessmentId(accessToken, queryParams, assessmentId)
      .then((res) => {
        setAssessmentInstruction(res.data.instructions);
        setIsLoading(false);
      })
      .catch((error) => {
        notifyMessage('Something went wrong while fetching instruction', error);
      });
  };

  return (
    <View style={styles.container}>
      <Modal
        visible={assessmentGeneralInstrucitionsBottomSheetVisible}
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
            <View style={{ marginTop: '5%' }}>
              <Text style={[Fonts.fontSizeRegular, Fonts.fontWeightLarge, { color: Colors.white }]}>
                General Instructions
              </Text>
            </View>
            {/* <ScrollView
              showsVerticalScrollIndicator={false}
              contentContainerStyle={{ paddingBottom: "10%" }}
            >
              <View style={{ marginLeft: "2%" }}>
                <HTMLView value={htmlContent} stylesheet={customStyles} />
                <View style={[Layout.row, { paddingTop: "0%" }]}>
                  <View style={{ flex: 2 }}>
                    <View style={[Layout.row, Layout.alignItemsCenter]}>
                      <Image
                        style={{ width: 28, height: 28 }}
                        source={Images.instructions.notAnswered}
                        resizeMode={"contain"}
                      />
                      <Text
                        style={{
                          color: Colors.white,
                          marginLeft: "5%",
                          opacity: Opacity.opacity,
                        }}
                      >
                        Not answered
                      </Text>
                    </View>
                    <View style={[Layout.row, Layout.alignItemsCenter]}>
                      <Image
                        style={{ width: 28, height: 28, marginTop: "6%" }}
                        source={Images.instructions.notVisited}
                        resizeMode={"contain"}
                      />
                      <Text
                        style={{
                          color: Colors.white,
                          marginLeft: "5%",
                          opacity: Opacity.opacity,
                        }}
                      >
                        Not visited
                      </Text>
                    </View>
                    <View style={[Layout.row, Layout.alignItemsCenter]}>
                      <Image
                        style={{ width: 28, height: 28, marginTop: "6%" }}
                        source={Images.instructions.current}
                        resizeMode={"contain"}
                      />
                      <Text
                        style={{
                          color: Colors.white,
                          marginLeft: "5%",
                          opacity: Opacity.opacity,
                        }}
                      >
                        Current
                      </Text>
                    </View>
                  </View>
                  <View style={{ flex: 2 }}>
                    <View style={[Layout.row, Layout.alignItemsCenter]}>
                      <Image
                        style={{ width: 28, height: 28 }}
                        source={Images.instructions.attempted}
                        resizeMode={"contain"}
                      />
                      <Text
                        style={{
                          color: Colors.white,
                          marginLeft: "5%",
                          opacity: Opacity.opacity,
                        }}
                      >
                       Answered
                      </Text>
                    </View>
                    <View style={[Layout.row, Layout.alignItemsCenter]}>
                      <Image
                        style={{ width: 28, height: 28, marginTop: "6%" }}
                        source={Images.instructions.markedAndAnswered}
                        resizeMode={"contain"}
                      />
                      <Text
                        style={{
                          color: Colors.white,
                          marginLeft: "5%",
                          opacity: Opacity.opacity,
                        }}
                      >
                        Marked & answered
                      </Text>
                    </View>
                    <View style={[Layout.row, Layout.alignItemsCenter]}>
                      <Image
                        style={{ width: 28, height: 28, marginTop: "6%" }}
                        source={Images.instructions.marked}
                        resizeMode={"contain"}
                      />
                      <Text
                        style={{
                          color: Colors.white,
                          marginLeft: "5%",
                          opacity: Opacity.opacity,
                        }}
                      >
                        Marked
                      </Text>
                    </View>
                  </View>
                </View>
              </View>
            </ScrollView> */}

            {/* <ScrollView
              showsVerticalScrollIndicator={false}
              contentContainerStyle={{ paddingBottom: "10%" }}
            > */}
            <ScrollView
              showsVerticalScrollIndicator={false}
              contentContainerStyle={{ paddingBottom: '10%' }}
            >
              <View style={{ marginLeft: '2%' }}>
                <HTMLView value={assessmentInstruction} stylesheet={customStyles} />
              </View>
            </ScrollView>

            {/* </ScrollView> */}
          </View>
        </View>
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
    backgroundColor: 'rgba(0, 0, 0, 0.9)',
  },
  modalTabContainer: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.9)',
  },
  bottomSheetContent: {
    height: 450,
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

export default AssessmentGeneralInstructions;
