import {
  View,
  Modal,
  StyleSheet,
  TouchableOpacity,
  Text,
  Image,
  ActivityIndicator,
} from 'react-native';
import { Colors } from '../../theme/Variables';
import { useTheme } from '../../hooks';
import AntDesign from 'react-native-vector-icons/AntDesign';
import { ScrollView } from 'react-native-gesture-handler';
import OptionCard from '../OptionCard/OptionCard';
import { useEffect, useState } from 'react';
import MathJax from 'react-native-mathjax';

const insightData = [
  { id: 1, title: 'Difficulty Level', value: 'Easy' },
  { id: 2, title: 'Total user attempts', value: '45' },
  { id: 3, title: 'Got it right', value: '67%' },
  { id: 4, title: 'Time spent', value: '1 min 10 secs' },
];

const ViewSolutionBottomSheet = ({
  visible,
  setVisible,
  type,
  insights,
  solution,
  correct,
  incorrect,
  btnText,
  nextQuestion,
}) => {
  const { Layout, Images, Fonts } = useTheme();
  const [loader, setLoader] = useState(false);
  const isTablet = Dimensions.get('window').width >= 600;
  const mmlOptions = {
    styles: {
      '#formula': {
        color: 'white',
        fontFamily: 'Poppins-SemiBold',
        fontSize: 24,
      },
    },
    jax: ['input/MathML'],
  };

  const mathjaxStyles = {
    mathjaxContainer: {
      backgroundColor: 'transparent',
      fontFamily: 'Poppins-SemiBold',
    },
  };

  useEffect(() => {
    // Set a timer to turn off the loader after 1 second
    let timer;
    if (visible) {
      setLoader(true);
      timer = setTimeout(() => {
        setLoader(false);
      }, 1000);
    }
    // Clean up the timer when the component unmounts or when the dependency array changes
    return () => clearTimeout(timer);
  }, [visible]); // Empty dependency array ensures this effect runs only once

  const handleSlideDown = () => {
    setVisible(false);
  };

  const handleButtonPress = () => {
    setVisible(false);
    nextQuestion();
  };

  return (
    <View>
      <Modal visible={visible} animationType="slide" transparent={true}>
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
            {loader ? (
              <View style={styles.loader}>
                <ActivityIndicator size={'large'} color={Colors.buttonBackgroundColor} />
              </View>
            ) : (
              <>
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
                <ScrollView
                  showsVerticalScrollIndicator={false}
                  contentContainerStyle={{ paddingBottom: '10%' }}
                >
                  <View style={{ marginTop: '5%' }}>
                    <Text
                      style={[
                        Fonts.fontSizeRegular,
                        Fonts.fontWeightLarge,
                        {
                          color:
                            type === 'correct'
                              ? Colors.correctAnswerColor
                              : Colors.othersProgressbarColor,
                        },
                      ]}
                    >
                      Your answer is {type === 'correct' ? 'correct' : 'incorrect'}!
                    </Text>
                  </View>
                  <View>
                    {incorrect && (
                      <View style={{ marginTop: '3%' }}>
                        <View
                          style={[
                            styles.SectionStyle,
                            {
                              borderColor: Colors.othersProgressbarColor,
                            },
                          ]}
                        >
                          <View style={[Layout.rowHCenter]}>
                            <Text
                              style={[
                                Fonts.fontSizeTiny,
                                Fonts.fontWeightLarge,
                                {
                                  color: Colors.white,
                                  flex: 1,
                                  marginLeft: '5%',
                                },
                              ]}
                            >
                              {incorrect.id}
                            </Text>
                            <View
                              style={[
                                Fonts.fontSizeTiny,
                                Fonts.fontWeightSmall,
                                {
                                  color: Colors.white,
                                  flex: 11,
                                },
                              ]}
                            >
                              <MathJax
                                mathJaxOptions={mmlOptions}
                                html={incorrect.value}
                                style={[mathjaxStyles.mathjaxContainer]}
                              />
                            </View>
                            <View>
                              <Image
                                style={[
                                  styles.imageStyle,
                                  {
                                    tintColor: Colors.othersProgressbarColor,
                                  },
                                ]}
                                source={Images.report.cross}
                                resizeMode={'contain'}
                              />
                            </View>
                          </View>
                        </View>
                      </View>
                    )}
                    {correct && (
                      <View style={{ marginTop: '3%' }}>
                        <View
                          style={[
                            styles.SectionStyle,
                            {
                              borderColor: Colors.correctAnswerColor,
                            },
                          ]}
                        >
                          <View style={[Layout.rowHCenter]}>
                            <Text
                              style={[
                                Fonts.fontSizeTiny,
                                Fonts.fontWeightLarge,
                                {
                                  color: Colors.white,
                                  flex: 1,
                                  marginLeft: '5%',
                                },
                              ]}
                            >
                              {correct.id}
                            </Text>
                            <View
                              style={[
                                Fonts.fontSizeTiny,
                                Fonts.fontWeightSmall,
                                {
                                  color: Colors.white,
                                  flex: 11,
                                },
                              ]}
                            >
                              <MathJax
                                mathJaxOptions={mmlOptions}
                                html={correct.value}
                                style={[mathjaxStyles.mathjaxContainer]}
                              />
                            </View>
                            <View>
                              <Image
                                style={[
                                  styles.imageStyle,
                                  {
                                    tintColor: Colors.correctAnswerColor,
                                  },
                                ]}
                                source={Images.report.tick}
                                resizeMode={'contain'}
                              />
                            </View>
                          </View>
                        </View>
                      </View>
                    )}
                  </View>
                  <View style={{ marginTop: 31 }}>
                    <View style={{ marginBottom: 10 }}>
                      <Text
                        style={[Fonts.fontSizeTiny, Fonts.fontWeightLarge, { color: Colors.white }]}
                      >
                        INSIGHTS
                      </Text>
                    </View>
                    <View style={[styles.cardContainer, styles.insightContainer]}>
                      {insights.map((val, index) => (
                        <View
                          key={val.id}
                          style={[
                            styles.insightContent,
                            index !== insightData.length - 1 && styles.borderBottom,
                          ]}
                        >
                          <Text style={[Fonts.fontSizeSmall, { color: Colors.white }]}>
                            {val.title}
                          </Text>
                          <Text style={[Fonts.fontSizeSmall, { color: Colors.white }]}>
                            {val.value}
                          </Text>
                        </View>
                      ))}
                    </View>
                    <View style={{ marginTop: 31 }}>
                      <View style={{ marginBottom: 10 }}>
                        <Text
                          style={[
                            Fonts.fontSizeTiny,
                            Fonts.fontWeightLarge,
                            { color: Colors.white },
                          ]}
                        >
                          SOLUTION
                        </Text>
                      </View>
                      <View style={[styles.cardContainer, styles.solutionContainer]}>
                        {solution.length > 1 && (
                          <ScrollView
                            horizontal={true}
                            style={{
                              flexDirection: 'row',
                              marginBottom: 15,
                            }}
                          >
                            {solution.map((val) => (
                              <TouchableOpacity
                                onPress={() => handleSolutionBtn(val.title)}
                                key={val.title}
                                style={[
                                  styles.TabButton,
                                  Layout.alignItemsCenter,
                                  Layout.justifyContentCenter,
                                  {
                                    padding: 10,
                                    borderWidth: 1,
                                    borderColor: val.isActive
                                      ? Colors.buttonTextColor
                                      : '1px solid rgba(255, 255, 255, 0.40);',
                                    backgroundColor:
                                  Colors.categoryScreenbuttonBackgroundColor,
                                  },
                                ]}
                              >
                                <Text
                                  style={{
                                    color: val.isActive
                                      ? Colors.buttonTextColor
                                      : Colors.textGray,
                                  }}
                                >
                                  {val.title}
                                </Text>
                              </TouchableOpacity>
                            ))}
                          </ScrollView>
                        )}
                        <Text style={[Fonts.fontSizeSmall, { color: Colors.white }]}>
                        >
                          {solution}
                        </Text>
                        <MathJax
                          mathJaxOptions={mmlOptions}
                          html={solution}
                          style={[mathjaxStyles.mathjaxContainer]}
                        />
                      </View>
                    </View>
                  </View>
                </ScrollView>
                <View
                  style={{
                    paddingTop: 20,
                  }}
                >
                  <TouchableOpacity style={styles.nextQuesBtn} onPress={handleButtonPress}>
                    <Text
                      style={[
                        Fonts.fontSizeTiny,
                        { color: Colors.buttonTextColor, fontWeight: '600' },
                      ]}
                    >
                      {btnText}
                    </Text>
                    <Image
                      style={[
                        styles.imageStyleArrow,
                        { tintColor: Colors.buttonTextColor, marginLeft: 10 },
                      ]}
                      source={Images.categoryScreenArrow.arrow}
                      resizeMode={'contain'}
                    />
                  </TouchableOpacity>
                </View>
              </>
            )}
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default ViewSolutionBottomSheet;

const styles = StyleSheet.create({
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
    height: '90%',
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
  imageStyle: {
    width: 25,
    height: 25,
  },
  imageStyleArrow: {
    width: 16,
    height: 20,
  },
  cardContainer: {
    borderRadius: 14,
    backgroundColor: Colors.CardBackgroundColor,
  },
  insightContainer: {
    paddingHorizontal: 15,
  },
  insightContent: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 15,
  },
  borderBottom: {
    borderBottomWidth: 0.5,
    borderBottomColor: Colors.white,
  },
  solutionContainer: {
    padding: 15,
  },
  nextQuesBtn: {
    backgroundColor: Colors.CardBackgroundColor,
    width: '100%',
    paddingVertical: 14,
    borderRadius: 9,
    flexDirection: 'row',
    justifyContent: 'center',
  },
  TabButton: {
    width: 73,
    height: 42,
    borderRadius: 12,
    paddingHorizontal: 15,
    marginRight: 15,
    borderWidth: 1,
  },
  SectionStyle: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    width: '100%',
    height: 50,
    borderRadius: 10,
    margin: 6,
    marginLeft: 0,
    paddingRight: '6%',
    overflow: 'hidden',
  },
  loader: {
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
