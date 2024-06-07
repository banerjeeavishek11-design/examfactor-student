import { StyleSheet, Text, View, Image, ScrollView, Dimensions } from 'react-native';
import { TouchableOpacity } from 'react-native-gesture-handler';
import React, { useState, useRef } from 'react';
import { Colors } from '../../theme/Variables';
import { useTheme } from '../../hooks';
import { useRoute, useNavigation } from '@react-navigation/native';
import AntDesign from 'react-native-vector-icons/AntDesign';
import { CommonButton } from '../../theme';
// import { TermsAndConditions } from '../../components';

const NEOInsights = () => {
  const { Layout, Images, Fonts } = useTheme();
  const isTablet = Dimensions.get('window').width >= 600;
  const navigation = useNavigation();
  const route = useRoute();
  const scrollViewRef = useRef(null);
  const { getchaptersStatusInfo, selectedSubject } = route.params;
  const selectedSubjectName = selectedSubject?.name || '';
  // const [modalVisible, setModalVisible] = React.useState(false);
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [selectedUnit, setselectedUnit] = useState(
    getchaptersStatusInfo?.length > 0 ? getchaptersStatusInfo[0]?.unit : null
  );

  const backToHomeScreen = () => {
    navigation.goBack();
  };

  const handleButtonPress = (ele, ind) => {
    setSelectedIdx(ind);
    setselectedUnit(ele);
    const buttonWidth = 100;
    const scrollX = ind * buttonWidth;
    if (scrollViewRef.current) {
      scrollViewRef.current.scrollTo({ x: scrollX, y: 0, animated: true });
    }
  };

  return (
    <View style={[Layout.container]}>
      <View style={[Layout.paddingForFullScreen, { paddingBottom: '0%' }]}>
        <View
          style={[
            Layout.row,
            Layout.justifyContentBetween,
            Layout.alignItemsCenter,
            { display: 'flex' },
          ]}
        >
          <TouchableOpacity onPress={backToHomeScreen}>
            <View style={[Layout.row, Layout.alignItemsCenter, { display: 'flex' }]}>
              <Image
                style={{
                  width: 7,
                  height: 11,
                  tintColor: Colors.streakTextColor,
                  top: -1,
                }}
                source={Images.header.backArrow}
                resizeMode={'contain'}
              />
              <Text
                style={[
                  Fonts.fontSizeExtraSmall,
                  Fonts.fontWeightLarge,
                  { color: Colors.streakTextColor, marginLeft: '5%' },
                ]}
              >
                Home Work Insights ({selectedSubjectName})
              </Text>
            </View>
          </TouchableOpacity>
        </View>
      </View>

      {getchaptersStatusInfo === null ? (
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
          <Text style={{ textAlign: 'center', color: 'white', fontSize: 16 }}>
            No Data Available
          </Text>
        </View>
      ) : (
        <View>
          <View style={[Layout.paddingForFullScreen, { paddingBottom: '0%' }]}>
            <ScrollView
              ref={scrollViewRef}
              horizontal={true}
              showsHorizontalScrollIndicator={false}
            >
              <View style={[Layout.row]}>
                {getchaptersStatusInfo &&
                  getchaptersStatusInfo
                    .filter(
                      (ele, index, self) => self.findIndex((t) => t.unit === ele.unit) === index
                    )
                    .map((ele, index) => (
                      <TouchableOpacity
                        key={index}
                        style={[styles.button, index === selectedIdx && styles.activeButton]}
                        onPress={() => {
                          handleButtonPress(ele.unit, index);
                        }}
                      >
                        <Text
                          style={[
                            styles.buttonText,
                            Fonts.fontSizeTiny,
                            Fonts.fontWeightLarge,
                            index === selectedIdx && styles.activeButtonText,
                          ]}
                        >
                          {ele.unit}
                        </Text>
                      </TouchableOpacity>
                    ))}
              </View>
            </ScrollView>
          </View>

          <ScrollView>
            <View style={[Layout.paddingForFullScreen, { paddingTop: '0%' }]}>
              {getchaptersStatusInfo &&
                getchaptersStatusInfo.map((chapterInfo) => (
                  <View key={chapterInfo.chapterId}>
                    {selectedUnit === chapterInfo.unit && (
                      <CommonButton
                        title={chapterInfo.chapter}
                        subTitle={`${chapterInfo.strongAreaCount} strong & ${chapterInfo.weakAreaCount} weak areas identified`}
                        icon={<AntDesign name="arrowright" color={'#27D4FA'} size={20} />}
                        titleColor={Colors.white}
                        subTitleColor={Colors.mocksSubTitleColor}
                        onPress={() =>
                          navigation.navigate('ChapterWisePreparation', {
                            screen: 'CompletedTab',
                          })
                        }
                      />
                    )}
                  </View>
                ))}
            </View>
          </ScrollView>
        </View>
      )}
    </View>
  );
};

export default NEOInsights;

const styles = StyleSheet.create({
  button: {
    height: 42,
    borderRadius: 12,
    backgroundColor: Colors.CardBackgroundColor,
    paddingLeft: 22,
    paddingRight: 22,
    alignItems: 'center',
    justifyContent: 'center',
    margin: 10,
    marginTop: 0,
    marginLeft: 0,
    borderWidth: 1,
    borderColor: Colors.CardBackgroundColor,
  },
  activeButton: {
    borderColor: Colors.buttonTextColor,
  },
  buttonText: {
    color: Colors.streakTextColor,
  },
  activeButtonText: {
    color: Colors.buttonTextColor,
  },
});
