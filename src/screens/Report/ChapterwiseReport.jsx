import { StyleSheet, Text, View, Image } from 'react-native';
import { TouchableOpacity } from 'react-native-gesture-handler';
import React from 'react';
import { Colors, Opacity } from '../../theme/Variables';
import { useTheme } from '../../hooks';
import { useNavigation, DrawerActions, useRoute } from '@react-navigation/native';
import { ScrollView } from 'react-native-gesture-handler';
import { CommonButton } from '../../theme';
import AntDesign from 'react-native-vector-icons/AntDesign';
import { PrimaryGradient } from '../../components';

const ChapterwiseReport = () => {
  const { Layout, Images, Fonts } = useTheme();
  const navigation = useNavigation();
  const { assessmentName, topicList } = useRoute().params;

  const backToReportScreen = () => {
    navigation.goBack();
  };

  const goToCoinScreen = () => {
    navigation.navigate('Coins');
  };

  const handlePractice = () => {
    navigation.navigate('ChapterWisePreparation');
  };

  return (
    <View style={[Layout.container]}>
      <View style={[Layout.paddingForFullScreen]}>
        <View style={[Layout.row, Layout.justifyContentBetween, Layout.alignItemsCenter]}>
          <TouchableOpacity onPress={backToReportScreen}>
            <View style={[Layout.row, Layout.alignItemsCenter, { display: 'flex' }]}>
              <Image
                style={{ width: 7, height: 11 }}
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
                Chapter-wise Report
              </Text>
            </View>
          </TouchableOpacity>
          {/* <TouchableOpacity onPress={goToCoinScreen}>
            <Image
              style={{ width: 28, height: 28 }}
              source={Images.header.coin}
              resizeMode={'contain'}
            />
          </TouchableOpacity> */}
        </View>
      </View>
      <ScrollView>
        <View style={[Layout.paddingForFullScreen, { paddingTop: '0%' }]}>
          {/* PRACTICE CHAPTER WISE REPORT */}
          <Text
            style={[
              Fonts.fontSizeExtraSmall,
              Fonts.fontWeightLarge,
              { color: Colors.white, opacity: Opacity.opacity },
            ]}
          >
            {assessmentName}
          </Text>
          <View>
            {topicList.map((ele, index) => (
              <View key={ele}>
                <CommonButton title={`C${index + 1}: ${ele}`} titleColor={Colors.white} />
              </View>
            ))}
          </View>

          {/* NEW JOURNEY CHAPTER WISE REPORT */}
          {/* <Text style={[Fonts.fontSizeExtraSmall, Fonts.fontWeightLarge, { color: Colors.white,}]}>{buttons.DIAGNOSTIC.name}</Text>
                    <View>
                        {buttons.DIAGNOSTIC.buttonDetails.map((ele,index) =>
                            <View key={index}>
                                <CommonButton title={ele.title}
                                    subTitle={ele.subTitle}
                                    concepts={ele.concepts}
                                    icon={ <AntDesign name="arrowright"  size={20} style={{color:Colors.buttonBackgroundColor}}/>}
                                    titleColor={Colors.white}
                                    subTitleColor={Colors.white}
                                    conceptsColor={Colors.progresJourneyCardBorderColor}
                                />
                                <View style={styles.progressBar}>
                                </View>
                            </View>
                        )}
                    </View> */}
        </View>
      </ScrollView>
      <View style={[Layout.paddingForFullScreen]}>
        <TouchableOpacity onPress={handlePractice}>
          <PrimaryGradient
            styleProp={[
              styles.practiceWiseBtn,
              Layout.alignItemsCenter,
              Layout.justifyContentCenter,
            ]}
          >
            <Text style={[Fonts.fontSizeRegular, Fonts.fontWeightLarge]}>
              Practice Chapter Wise
            </Text>
          </PrimaryGradient>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default ChapterwiseReport;

const styles = StyleSheet.create({
  practiceWiseBtn: {
    height: 48,
    borderRadius: 7,
    backgroundColor: Colors.buttonBackgroundColor,
    paddingLeft: 20,
    paddingRight: 20,
    marginTop: 10,
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },
});
