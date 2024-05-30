import {
  StyleSheet,
  Text,
  View,
  Image,
  StatusBar,
  Dimensions,
  ActivityIndicator,
} from 'react-native';
import { TouchableOpacity } from 'react-native-gesture-handler';
import React, { useState, useEffect } from 'react';
import { Colors } from '../../theme/Variables';
import { useTheme } from '../../hooks';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import { ScrollView } from 'react-native-gesture-handler';
import { userActivity } from '../../utils/userActivity';
import { notifyMessage } from '../../utils/error-toast-API';
import { moderateScale } from 'react-native-size-matters';
import { getSupportData } from '../../services/supportService';

const AppGuideScreen = ({ navigation }) => {
  const { Layout, Images, Fonts } = useTheme();
  const isTablet = Dimensions.get('window').width >= 600;
  const [allAccordian, setAllAccordian] = useState();
  const [expandId, setExpandId] = useState();
  const [isLoader, setIsLoader] = useState(false);
  useEffect(() => {
    const tabPath = '/post-login/HomeTab/AppGuideScreen/';
    userActivity(tabPath).catch(notifyMessage);
  }, []);

  useEffect(() => {
    handleAppGuideData();
  }, []);

  const handleAppGuideData = () => {
    setIsLoader(true);
    let params = {
      status: 'ACTIVE',
      originType: 'B2B',
      questionType: 'APP_GUIDE',
    };
    getSupportData(params)
      .then((res) => {
        setAllAccordian(res.data);
        setExpandId(res.data[0]?.id);
        setIsLoader(false);
      })
      .catch(() => {
        notifyMessage('Something went wrong while fetching support data');
        setIsLoader(false);
      });
  };

  const toggleExpanded = (id) => {
    setExpandId(id);
  };

  const goToProfileScreen = () => {
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor="#0D0D1B" barStyle="light-content" />
      <View style={Layout.paddingForFullScreen}>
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
                App Guide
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
              FREQUENTLY ASKED QUESTIONS
            </Text>
          </View>
          {isLoader ? (
            <View
              style={[
                styles.loaderContainer,
                isTablet && {
                  marginTop: moderateScale(100),
                },
              ]}
            >
              <ActivityIndicator size="large" color="#27D4FA" />
            </View>
          ) : (
            allAccordian?.map((ele) => (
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
                <TouchableOpacity onPress={() => toggleExpanded(ele.id)}>
                  <View style={[Layout.row, Layout.justifyContentBetween]}>
                    <View style={{ width: '95%' }}>
                      <Text
                        style={[
                          Fonts.fontSizeExtraSmall,
                          Fonts.fontWeightSmall,
                          { color: Colors.white },
                        ]}
                      >
                        {ele.question}
                      </Text>
                    </View>
                    {expandId === ele.id ? (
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
                    {expandId === ele.id ? (
                      <View style={{ marginTop: 12 }}>
                        <Text
                          style={[
                            Fonts.fontSizeSmall,
                            Fonts.fontWeightSmall,
                            { color: Colors.white, opacity: 0.7 },
                          ]}
                        >
                          {ele.answer}
                        </Text>
                      </View>
                    ) : null}
                  </View>
                </TouchableOpacity>
              </View>
            ))
          )}
        </View>
      </ScrollView>
    </View>
  );
};

export default AppGuideScreen;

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
  loaderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: '50%',
  },
});
