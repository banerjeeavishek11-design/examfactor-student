import React from 'react';
import { StyleSheet, Text, View, Image, Dimensions } from 'react-native';
import { ScrollView, TouchableOpacity } from 'react-native-gesture-handler';
import { Header } from '../../components';
import { Colors, Opacity } from '../../theme/Variables';
import { useTheme } from '../../hooks';
import { useNavigation } from '@react-navigation/native';
import AntDesign from 'react-native-vector-icons/AntDesign';
import LinearGradient from 'react-native-linear-gradient';
import WebEngage from 'react-native-webengage';
import { moderateScale } from 'react-native-size-matters';

var webengage = new WebEngage();

const LandingPractice = () => {
  const { Layout, Images, Fonts } = useTheme();
  const navigation = useNavigation();
  const isTablet = Dimensions.get('window').width >= 600;

  // useFocusEffect(
  //   React.useCallback(() => {
  //     const showDetails = storage.getString('studentlogindetails');
  //     const studentDetailsAfterparse = showDetails ? JSON.parse(showDetails) : null;
  //     console.log('studentDetailsAfterparse?.contractMode',studentDetailsAfterparse?.contractMode)
  //     // setStudentDetails(studentDetailsAfterparse?.contractMode);
  //     if (studentDetailsAfterparse?.contractMode === 'INDIVIDUAL') {
  //       navigation.navigate('PaynowAfterEnroll');
  //     } else {
  //       navigation.navigate('PracticeTab');
  //     }
  //   }, [])
  // );

  // console.log('showDetails outside', studentDetails?.contractMode);

  const handleStartChapterWise = () => {
    // await analytics().logEvent('practice_tools', {
    //   module_name: 'chapter wise',
    // });
    webengage.track('practice_tools', { module_name: 'chapter wise' });
    navigation.navigate('ChapterWisePreparation');
  };

  const handleStartNeoJourney = () => {
    webengage.track('practice_tools', { module_name: 'neo journey' });
    navigation.navigate('NEOJourney');
  };

  return (
    <View style={[Layout.container]}>
      <View style={{ backgroundColor: '#0D0D1B' }}>
        <Header />
      </View>
      <View style={[Layout.paddingForFullScreen]}>
        <ScrollView>
          {/* Practice */}
          <LinearGradient
            start={{ x: 0.0, y: 0.0 }}
            end={{ x: 1.0, y: 0.0 }}
            colors={['#2E554E', '#22222D']}
            style={[
              isTablet ? Layout.paddingForFullScreenTab : Layout.paddingForFullScreen,
              Layout.fullWidth,
              {
                height: 'auto',
                borderRadius: 14,
                paddingLeft: 0,
                paddingRight: 0,
                paddingBottom: 0,
              },
            ]}
          >
            <View
              style={[
                Layout.row,
                Layout.justifyContentBetween,
                {
                  paddingLeft: isTablet ? moderateScale(10) : '4%',
                  paddingRight: isTablet ? moderateScale(10) : '4%',
                },
              ]}
            >
              <Image
                style={{ width: 54, height: 54 }}
                source={Images.practiceJourney.chapterWise}
                resizeMode="contain"
              />
            </View>
            <View
              style={{
                marginTop: isTablet ? moderateScale(4) : '3%',
                paddingLeft: isTablet ? moderateScale(15) : '4%',
                paddingRight: isTablet ? moderateScale(15) : '4%',
              }}
            >
              <Text style={[Fonts.fontSizeRegular, Fonts.fontWeightLarge, { color: Colors.white }]}>
                Home Work
              </Text>
              <Text
                style={[
                  Fonts.fontSizeTiny,
                  Fonts.fontWeightSmall,
                  {
                    color: Colors.white,
                    opacity: Opacity.opacity,
                  },
                ]}
              >
                Learning Paths : Step-by-step paths to mastery
              </Text>
            </View>
            <TouchableOpacity
              activeOpacity={1}
              style={[
                styles.enrollBtn,
                Layout.row,
                Layout.alignItemsCenter,
                Layout.justifyContentBetween,
                isTablet ? Layout.paddingForFullScreenTab : Layout.paddingForCard,
                {
                  paddingHorizontal: isTablet ? '2%' : '4%',
                  backgroundColor: Colors.CardBackgroundColor,
                  marginTop: isTablet ? moderateScale(20) : '4%',
                  height: 55,
                },
              ]}
              onPress={handleStartChapterWise}
            >
              <Text
                style={[
                  Fonts.fontSizeTiny,
                  Fonts.fontWeightLarge,
                  { color: Colors.buttonBackgroundColor },
                ]}
              >
                START HOME WORK
              </Text>
              <AntDesign name="arrowright" color={'#27D4FA'} size={20} />
            </TouchableOpacity>
          </LinearGradient>

          {/* Neo Journey */}
          <LinearGradient
            start={{ x: 0.0, y: 0.0 }}
            end={{ x: 1.0, y: 0.0 }}
            colors={['#2F406D', '#22222D']}
            style={[
              isTablet ? Layout.paddingForFullScreenTab : Layout.paddingForFullScreen,
              Layout.fullWidth,
              {
                height: 'auto',
                borderRadius: 14,
                paddingLeft: 0,
                paddingRight: 0,
                paddingBottom: 0,
                marginTop: 20,
              },
            ]}
          >
            <View
              style={[
                Layout.row,
                Layout.justifyContentBetween,
                {
                  paddingLeft: isTablet ? moderateScale(10) : '4%',
                  paddingRight: isTablet ? moderateScale(10) : '4%',
                },
              ]}
            >
              <Image
                style={{ width: 78, height: 78 }}
                source={Images.practiceJourney.neoJourney}
                resizeMode="contain"
              />
            </View>
            <View
              style={{
                marginTop: isTablet ? moderateScale(4) : '3%',
                paddingLeft: isTablet ? moderateScale(15) : '4%',
                paddingRight: isTablet ? moderateScale(15) : '4%',
              }}
            >
              <Text style={[Fonts.fontSizeRegular, Fonts.fontWeightLarge, { color: Colors.white }]}>
                Diagnostic buddy!
              </Text>
              <Text
                style={[
                  Fonts.fontSizeTiny,
                  Fonts.fontWeightSmall,
                  { color: Colors.white, opacity: Opacity.opacity },
                ]}
              >
                Knowledge tracing AI tool to access your exam preparedness
              </Text>
            </View>
            <TouchableOpacity
              style={[
                styles.enrollBtn,
                Layout.row,
                Layout.alignItemsCenter,
                Layout.justifyContentBetween,
                isTablet ? Layout.paddingForFullScreenTab : Layout.paddingForCard,
                {
                  paddingHorizontal: isTablet ? '2%' : '4%',
                  backgroundColor: Colors.CardBackgroundColor,
                  marginTop: isTablet ? moderateScale(20) : '4%',
                  height: 55,
                },
              ]}
              onPress={handleStartNeoJourney}
            >
              <Text
                style={[
                  Fonts.fontSizeTiny,
                  Fonts.fontWeightLarge,
                  { color: Colors.buttonBackgroundColor },
                ]}
              >
                START DIAGNOSTIC TEST
              </Text>
              <AntDesign name="arrowright" color={'#27D4FA'} size={20} />
            </TouchableOpacity>
          </LinearGradient>
          {/* testing YourCurrentProgress screen */}
          {/* <TouchableOpacity
            style={[
              styles.enrollBtn,
              Layout.row,
              Layout.alignItemsCenter,
              Layout.justifyContentBetween,
              Layout.paddingForCard,
              { backgroundColor: Colors.CardBackgroundColor },
            ]}
            onPress={() => navigation.navigate('YourCurrentProgress')}
          >
            <Text
              style={[
                Fonts.fontSizeTiny,
                Fonts.fontWeightLarge,
                { color: Colors.buttonBackgroundColor },
              ]}
            >
              Go to Your Current Progress
            </Text>
          </TouchableOpacity> */}
        </ScrollView>
      </View>
    </View>
  );
};

export default LandingPractice;

const styles = StyleSheet.create({
  enrollBtn: {
    width: '100%',
    borderBottomLeftRadius: 14,
    borderBottomRightRadius: 14,
  },
});
