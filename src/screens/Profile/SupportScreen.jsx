import { StyleSheet, Text, View, Image, StatusBar, Linking, Dimensions } from 'react-native';
import { TouchableOpacity } from 'react-native-gesture-handler';
import React, { useState, useEffect } from 'react';
import { Colors } from '../../theme/Variables';
import { useTheme } from '../../hooks';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { ScrollView } from 'react-native-gesture-handler';
import { userActivity } from '../../utils/userActivity';
import { notifyMessage } from '../../utils/error-toast-API';
import { moderateScale } from 'react-native-size-matters';

// var buttonId = 1;

const SupportScreen = ({ navigation }) => {
  const { Layout, Images, Fonts } = useTheme();
  const isTablet = Dimensions.get('window').width >= 600;
  const [allAccordian, setAllAccordian] = useState({
    name: 'FREQUENTLY ASKED QUESTIONS',
    buttonDetails: [
      {
        id: 1,
        title: 'When is CUET 2024?',
        subTitle:
          'The dates for the CUET 2024 exam have not yet been released by the NTA, but as per the trends in 2022 &amp; 2023, the CUET 2024 would tentatively be held in May-June 2024.',
        isExpand: true,
      },
      {
        id: 2,
        title: 'When does the registration begin for CUET 2024?',
        subTitle:
          'Registration for the CUET 2024 is expected to begin in the first week of February 2024.',
        isExpand: false,
      },
      {
        id: 3,
        title: 'What kind of question will be there?',
        subTitle:
          'The test has questions varying in levels from Easy to moderate to difficult. Live test will be scheduled online. These tests will be available till 3 months from unlocking the test. 1 Mock &amp; 1 Diagnostic is already Live',
        isExpand: false,
      },
      {
        id: 4,
        title: 'What kind of question will be there?',
        subTitle:
          'The test has questions varying in levels from Easy to moderate to difficult. Live test will be scheduled online. These tests will be available till 3 months from unlocking the test. 1 Mock &amp; 1 Diagnostic is already Live',
        isExpand: false,
      },
    ],
  });
  const phoneNumber = '9876543210';

  useEffect(() => {
    const tabPath = '/post-login/HomeTab/SupportScreen/';
    userActivity(tabPath).catch(notifyMessage);
  }, []);

  const handleCallPress = () => {
    const phoneNumberWithPrefix = `tel:${phoneNumber}`;
    Linking.openURL(phoneNumberWithPrefix)
      .then(() => {
        // console.log('Opened phone dialer successfully:', result);
      })
      .catch(() => {
        // console.log('Error opening phone dialer:', error);
      });
  };

  const toggleExpanded = (id, isExpand) => {
    let obj = {
      ...allAccordian,
    };
    let selectedAccordianIndex = obj.buttonDetails.findIndex((ele) => ele.id == id);
    obj.buttonDetails[selectedAccordianIndex].isExpand = !isExpand;
    setAllAccordian(obj);
  };

  const goToProfileScreen = () => {
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor="#0D0D1B" barStyle="light-content" />
      <View style={[Layout.paddingForFullScreen]}>
        <View
          style={[
            Layout.row,
            Layout.justifyContentBetween,
            Layout.alignItemsCenter,
            { display: 'flex' },
          ]}
        >
          <TouchableOpacity onPress={goToProfileScreen}>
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
                  { color: Colors.streakTextColor, marginLeft: '6%' },
                ]}
              >
                Support
              </Text>
            </View>
          </TouchableOpacity>
        </View>
      </View>
      <ScrollView>
        <View style={[Layout.paddingForFullScreen, { paddingTop: '0%' }]}>
          <View style={{ marginTop: isTablet ? moderateScale(0) : '5%' }}>
            <Text
              style={[
                Fonts.fontSizeTiny,
                Fonts.fontWeightLarge,
                { color: Colors.white, opacity: 0.4 },
              ]}
            >
              {allAccordian.name}
            </Text>
          </View>
          {allAccordian.buttonDetails.map((ele) => (
            <View
              style={[
                styles.arrowView,
                {
                  backgroundColor: Colors.categoryScreenbuttonBackgroundColor,
                  padding: isTablet ? moderateScale(10) : '4%',
                  marginTop: isTablet ? moderateScale(10) : '3%',
                },
              ]}
              key={ele.id}
            >
              <TouchableOpacity onPress={() => toggleExpanded(ele.id, ele.isExpand)}>
                <View style={[Layout.row, Layout.justifyContentBetween]}>
                  <View style={{ width: '95%' }}>
                    <Text
                      style={[
                        Fonts.fontSizeExtraSmall,
                        Fonts.fontWeightSmall,
                        { color: Colors.white },
                      ]}
                    >
                      {ele.title}
                    </Text>
                  </View>
                  {ele.isExpand ? (
                    <FontAwesome
                      name="angle-up"
                      color={'#27D4FA'}
                      size={20}
                      style={{ bottom: 3, color: Colors.buttonTextColor }}
                    />
                  ) : (
                    <FontAwesome
                      name="angle-down"
                      color={'#27D4FA'}
                      size={20}
                      style={{ color: Colors.buttonTextColor }}
                    />
                  )}
                </View>
                <View>
                  {ele.isExpand ? (
                    <View style={{ marginTop: 12 }}>
                      <Text
                        style={[
                          Fonts.fontSizeSmall,
                          Fonts.fontWeightSmall,
                          { color: Colors.white, opacity: 0.7 },
                        ]}
                      >
                        {ele.subTitle}
                      </Text>
                    </View>
                  ) : null}
                </View>
              </TouchableOpacity>
            </View>
          ))}
          <Text
            style={[
              Fonts.fontSizeTiny,
              Fonts.fontWeightLarge,
              { color: Colors.white, marginTop: isTablet ? moderateScale(25) : '6%', opacity: 0.4 },
            ]}
          >
            CONTACT US
          </Text>
          <TouchableOpacity
            style={[
              Layout.fullWidth,
              Layout.autoHeight,
              // Layout.paddingForCard,
              {
                backgroundColor: Colors.CardBackgroundColor,
                borderRadius: 14,
                marginTop: isTablet ? moderateScale(10) : '5%',
                padding: isTablet ? '2%' : '4%',
              },
            ]}
            onPress={handleCallPress}
          >
            <View
              style={[
                Layout.display,
                Layout.row,
                Layout.justifyContentBetween,
                Layout.alignItemsCenter,
              ]}
            >
              <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightSmall, { color: Colors.white }]}>
                +91-{phoneNumber}
              </Text>
              <Ionicons name="call" size={20} style={{ color: Colors.buttonTextColor }} />
            </View>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
};

export default SupportScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.screenBackgroundColor,
    width: '100%',
  },
  arrowView: {
    borderRadius: 16,
    overflow: 'hidden',
    width: '100%',
    height: 'auto',
    borderWidth: 1,
  },
});
