import {
  StyleSheet,
  Text,
  View,
  StatusBar,
  Image,
  Dimensions,
  ActivityIndicator,
} from 'react-native';
import React, { useEffect, useState } from 'react';
import { Colors, Opacity } from '../../theme/Variables';
import { useTheme } from '../../hooks';
import { useRoute } from '@react-navigation/native';
import { ScrollView, TouchableOpacity } from 'react-native-gesture-handler';
import AsyncStorage from '@react-native-async-storage/async-storage';
import HTMLView from 'react-native-htmlview';
import {
  getAssessmentsByAssessmentId,
  getAssessmentsByAssessmentIdAndProductId,
} from '../../services/assessmentService';
import { notifyMessage, notifyWarningMessage } from '../../utils/error-toast-API';
import { userActivity } from '../../utils/userActivity';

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

const windowWidth = Dimensions.get('window').width;

const Instructions = ({ navigation }) => {
  const { Layout, Images, Fonts } = useTheme();
  const route = useRoute();
  const { assessmentId, assessmentName, productId } = route.params;
  const [isLoading, setIsLoading] = useState(true);
  const [assessmentInstruction, setAssessmentInstruction] = useState([]);

  useEffect(() => {
    getAssessmentInstructionById();
    const tabPath = `/post-login/AssessmentTab/ProductInfositeBeforeEnroll/${productId}/Instructions/${assessmentId}`;
    userActivity(tabPath);
  }, []);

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
        console.log('assessmentInstruction', error);
        if (error?.response?.status === 401 || error.code === 'invalid_grant') {
          navigation.reset({
            index: 0,
            routes: [{ name: 'Login' }],
          });
          AsyncStorage.removeItem('accessToken');
          notifyMessage('Login required');
        } else {
          notifyMessage('Something went wrong while fetching instruction');
        }
      });
  };

  const goToAssessmentScreen = async (assessmentIdAndProductId) => {
    const accessToken = await AsyncStorage.getItem('accessToken');
    const { assessmentId, productId } = assessmentIdAndProductId;
    if (!assessmentId) {
      console.error('Assessment ID is missing.');
      return;
    }
    try {
      const apiParams = productId ? assessmentIdAndProductId : { assessmentId };
      const res = await getAssessmentsByAssessmentIdAndProductId(accessToken, apiParams);
      console.log('res', res.data);
      navigation.replace('CountdownScreen', {
        assessmentDetails: res?.data,
        assessmentId,
        productId,
        assessmentName,
        getIdFromInstruction: res?.data?.id,
        type: 'ASSESSMENT',
      });
    } catch (error) {
      if (error?.response?.status === 400) {
        notifyWarningMessage('Assessment already submitted');
      }
      console.error('Error from Instruction', error);
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor="#0D0D1B" barStyle="light-content" />
      <View style={[{ display: 'flex', flex: 1 }]}>
        {isLoading ? (
          <View style={styles.loader}>
            <ActivityIndicator size="large" color={Colors.buttonBackgroundColor} />
          </View>
        ) : (
          <View style={[Layout.paddingForFullScreen]}>
            <View style={[Layout.rowHCenter, Layout.justifyContentBetween, Layout.display]}>
              <TouchableOpacity onPress={() => navigation.goBack()}>
                <View style={[Layout.row, Layout.alignItemsCenter, { display: 'flex' }]}>
                  <Image
                    style={{
                      width: 7,
                      height: 11,
                      top: -1,
                      tintColor: Colors.streakTextColor,
                    }}
                    source={Images.header.backArrow}
                    resizeMode={'contain'}
                  />
                  <Text
                    style={[
                      Fonts.fontSizeExtraSmall,
                      Fonts.fontWeightLarge,
                      { color: Colors.streakTextColor, marginLeft: '7%' },
                    ]}
                  >
                    Back
                  </Text>
                </View>
              </TouchableOpacity>
            </View>
            <Text
              style={[Fonts.fontSizeExtraSmall, Fonts.fontWeightLarge, { color: Colors.white }]}
            >
              {assessmentName}
            </Text>

            <Text
              style={[
                Fonts.fontSizeTiny,
                Fonts.fontWeightLarge,
                {
                  color: Colors.white,
                  marginTop: '5%',
                  opacity: Opacity.opacity,
                },
              ]}
            >
              GENERAL INSTRUCTIONS
            </Text>
            <View
              style={[
                Layout.fullWidth,
                // Layout.paddingForCard,
                {
                  backgroundColor: Colors.CardBackgroundColor,
                  borderRadius: 12,
                  maxHeight: '80%',
                  height: 'auto',
                  marginTop: '3%',
                  paddingTop: 0,
                },
              ]}
            >
              <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ paddingBottom: '10%' }}
              >
                <View style={{ marginLeft: '2%' }}>
                  <HTMLView value={assessmentInstruction} stylesheet={customStyles} />
                </View>
              </ScrollView>
            </View>
          </View>
        )}
        {isLoading ? (
          <View style={styles.loader}>
            <ActivityIndicator size="large" color={Colors.buttonBackgroundColor} />
            {/* <Text style={styles.indicatorText}>Loading purchased product details...</Text> */}
          </View>
        ) : (
          <View style={[styles.footerContainer]}>
            <TouchableOpacity
              style={[
                styles.enrollBtn,
                Layout.alignItemsCenter,
                Layout.justifyContentCenter,
                { backgroundColor: Colors.buttonBackgroundColor },
                { width: windowWidth - 32 },
              ]}
              onPress={() =>
                goToAssessmentScreen({
                  assessmentId: assessmentId,
                  productId: productId,
                })
              }
            >
              {/* <PrimaryGradient styleProp={[styles.enrollBtn, Layout.alignItemsCenter, Layout.justifyContentCenter,]}> */}
              <Text
                style={[
                  Fonts.fontSizeRegular,
                  Fonts.fontWeightLarge,
                  { color: Colors.homeScreenSmallBtnText },
                ]}
              >
                START TEST
              </Text>
              {/* </PrimaryGradient> */}
            </TouchableOpacity>
          </View>
        )}
      </View>
    </View>
  );
};

export default Instructions;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.screenBackgroundColor,
  },
  loader: {
    minHeight: '100%',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  enrollBtn: {
    // width: '100%',
    height: 48,
    borderRadius: 10,
  },
  footerContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    alignItems: 'center',
    justifyContent: 'center',
    paddingLeft: '4%',
    paddingRight: '4%',
    paddingBottom: '3%',
    paddingTop: '3%',
    backgroundColor: Colors.screenBackgroundColor,
  },
  gradientBackground: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 10,
    overflow: 'hidden',
  },
});
