import { StyleSheet, Text, View, Image, TouchableOpacity, ActivityIndicator } from 'react-native';
import React, { useEffect, useState } from 'react';
import { useTheme } from '../../hooks';
import { Colors } from '../../theme/Variables';
import { useNavigation } from '@react-navigation/native';
import { useSelector } from 'react-redux';
import { ScrollView } from 'react-native-gesture-handler';
import AntDesign from 'react-native-vector-icons/Feather';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  coinExpenditureHistoryDetails,
  coinReceivedHistoryDetails,
} from '../../services/coinService';
import { notifyMessage } from '../../utils/error-toast-API';
import moment from 'moment';
import { CoinHistoryBottomSheet } from '../../components';

const CoinhistoryScreen = () => {
  const { Layout, Images, Fonts } = useTheme();
  const navigation = useNavigation();
  const [isLoading, setIsLoading] = useState(true);
  const [openCoinHistoryBottomSheetVisible, setopenCoinHistoryBottomSheetVisible] = useState(false);
  const [selectedOption, setSelectedOption] = useState('Received');
  const [coinHistoryData, setCoinHistoryData] = useState([]);
  const [coinExpenditureHistoryData, setCoinExpenditureHistoryData] = useState([]);

  const getCoinFromRedux = useSelector((state) => state.coinStore.coinContainer);

  useEffect(() => {
    if (selectedOption === 'Received') {
      receiveCoins().catch(notifyMessage);
    } else if (selectedOption === 'Expenditure') {
      deductCoins().catch(notifyMessage);
    }
  }, [selectedOption]);

  const receiveCoins = async () => {
    try {
      setIsLoading(true);
      const accessToken = await AsyncStorage.getItem('accessToken');
      const response = await coinReceivedHistoryDetails(accessToken);
      setCoinHistoryData(response.data.content);
      setIsLoading(false);
    } catch (error) {
      console.log('errorfromCoinReceiveHistory', error);
      if (error.response && error?.response?.status === 401) {
        navigation.reset({
          index: 0,
          routes: [{ name: 'Login' }],
        });
        await AsyncStorage.removeItem('accessToken');
        notifyMessage('Login required');
      }
      setIsLoading(false);
    }
  };

  const deductCoins = async () => {
    try {
      setIsLoading(true);
      const accessToken = await AsyncStorage.getItem('accessToken');
      const response = await coinExpenditureHistoryDetails(accessToken);
      setCoinExpenditureHistoryData(response.data.content);
      setIsLoading(false);
    } catch (error) {
      console.log('errorfromCoinDeductHistory', error);
      if (error.response && error?.response?.status === 401) {
        navigation.reset({
          index: 0,
          routes: [{ name: 'Login' }],
        });
        await AsyncStorage.removeItem('accessToken');
        notifyMessage('Login required');
      }
      setIsLoading(false);
    }
  };

  return (
    <View style={[Layout.container]}>
      <View style={[Layout.paddingForFullScreen]}>
        <View
          style={[
            Layout.row,
            Layout.justifyContentBetween,
            Layout.alignItemsCenter,
            { display: 'flex' },
          ]}
        >
          <TouchableOpacity onPress={() => navigation.goBack()}>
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
                  { color: Colors.streakTextColor, marginLeft: '3%' },
                ]}
              >
                Coins History
              </Text>
            </View>
          </TouchableOpacity>
        </View>
        {isLoading ? (
          <View style={styles.loader}>
            <ActivityIndicator size="large" color={Colors.buttonBackgroundColor} />
          </View>
        ) : (
          <>
            <View
              style={[
                Layout.row,
                Layout.justifyContentBetween,
                Layout.alignItemsCenter,
                { display: 'flex', marginTop: '4%', paddingBottom: '4%' },
              ]}
            >
              <View style={[Layout.row, Layout.alignItemsCenter, { display: 'flex' }]}>
                <Image
                  style={{
                    width: 28,
                    height: 28,
                  }}
                  source={Images.header.coin}
                  resizeMode={'contain'}
                />
                <Text
                  style={[
                    Fonts.fontSizeLarge,
                    Fonts.fontWeightLarge,
                    { color: '#FAB123', marginLeft: '6%' },
                  ]}
                >
                  {getCoinFromRedux}
                </Text>
              </View>
              <TouchableOpacity onPress={() => setopenCoinHistoryBottomSheetVisible(true)}>
                <View style={[Layout.display, Layout.row, Layout.alignItemsCenter]}>
                  <Text
                    style={[
                      Fonts.fontWeightTiny,
                      Fonts.fontWeightLarge,
                      { color: '#B6B6BB', marginRight: 5 },
                    ]}
                  >
                    {selectedOption}
                  </Text>
                  <Image
                    style={{
                      width: 12,
                      height: 12,
                      top: -2,
                      tintColor: '#B6B6BB',
                    }}
                    source={Images.assessment.downarrow}
                    resizeMode="contain"
                  />
                </View>
              </TouchableOpacity>
            </View>
            <ScrollView
              showsVerticalScrollIndicator={false}
              contentContainerStyle={{ paddingBottom: '35%' }}
            >
              {selectedOption === 'Received' ? (
                <>
                  {coinHistoryData.length > 0 ? (
                    <>
                      {coinHistoryData?.map((ele) => {
                        const startDate = ele?.startDate;
                        const formattedDate = moment(startDate).format('MMM DD, YYYY');
                        return (
                          <View
                            key={ele.id}
                            style={[
                              Layout.fullWidth,
                              Layout.autoHeight,
                              Layout.paddingForCard,
                              {
                                backgroundColor: Colors.coinScreenCardColor,
                                marginTop: '5%',
                                borderRadius: 7,
                              },
                            ]}
                          >
                            <View
                              style={[
                                Layout.display,
                                Layout.row,
                                // Layout.alignItemsCenter,
                                Layout.justifyContentBetween,
                              ]}
                            >
                              <View
                                style={[
                                  {
                                    width: '10%',
                                  },
                                ]}
                              >
                                <View
                                  style={{
                                    width: 60,
                                    height: 60,
                                    borderRadius: 100,
                                    justifyContent: 'center',
                                    alignItems: 'center',
                                    backgroundColor: 'black',
                                  }}
                                >
                                  <AntDesign name="plus-square" color={'green'} size={40} />
                                </View>
                              </View>
                              <View
                                style={[
                                  Layout.row,
                                  Layout.justifyContentBetween,
                                  { width: '80%', marginTop: '2%' },
                                ]}
                              >
                                <View style={{ marginLeft: '4%' }}>
                                  <Text
                                    style={[
                                      Fonts.fontSizeTiny,
                                      Fonts.fontWeightSmall,
                                      { color: Colors.white },
                                    ]}
                                  >
                                    {ele?.eventDesc}
                                  </Text>
                                  <Text
                                    style={[
                                      Fonts.fontSizeTiny,
                                      Fonts.fontWeightTiny,
                                      {
                                        color: Colors.streakTextColor,
                                        marginTop: '8%',
                                      },
                                    ]}
                                  >
                                    Received
                                  </Text>
                                </View>
                                <View>
                                  <View style={{ width: '50%' }}>
                                    <Text
                                      style={[
                                        Fonts.fontSizeTiny,
                                        Fonts.fontWeightLarge,
                                        {
                                          color: Colors.white,
                                          // textAlign: 'right',
                                        },
                                      ]}
                                    >
                                      ₹ {ele?.addCoin}
                                    </Text>
                                  </View>

                                  <Text
                                    style={[
                                      Fonts.fontSizeSmall,
                                      Fonts.fontWeightTiny,
                                      {
                                        color: Colors.streakTextColor,
                                        marginTop: '8%',
                                        right: 56,
                                      },
                                    ]}
                                  >
                                    {formattedDate}
                                  </Text>
                                </View>
                              </View>
                            </View>
                          </View>
                        );
                      })}
                    </>
                  ) : (
                    <View style={[Layout.justifyContentCenter, { marginTop: '50%' }]}>
                      <Text
                        style={[
                          Fonts.fontSizeTiny,
                          Fonts.fontWeightLarge,
                          Layout.textAlignCenter,
                          { color: Colors.white },
                        ]}
                      >
                        No Data Found
                      </Text>
                    </View>
                  )}
                </>
              ) : (
                <>
                  {coinExpenditureHistoryData.length > 0 ? (
                    <>
                      {coinExpenditureHistoryData?.map((item) => {
                        const subtractDate = item?.subtractDate;
                        const formattedDate = moment(subtractDate).format('MMM DD, YYYY');
                        return (
                          <View
                            key={item?.id}
                            style={[
                              Layout.fullWidth,
                              Layout.autoHeight,
                              Layout.paddingForCard,
                              {
                                backgroundColor: Colors.coinScreenCardColor,
                                marginTop: '5%',
                                borderRadius: 7,
                              },
                            ]}
                          >
                            <View
                              style={[
                                Layout.display,
                                Layout.row,
                                // Layout.alignItemsCenter,
                                Layout.justifyContentBetween,
                              ]}
                            >
                              <View
                                style={[
                                  {
                                    width: '10%',
                                  },
                                ]}
                              >
                                <View
                                  style={{
                                    width: 60,
                                    height: 60,
                                    borderRadius: 100,
                                    justifyContent: 'center',
                                    alignItems: 'center',
                                    backgroundColor: 'black',
                                  }}
                                >
                                  <AntDesign name="minus-square" color={'red'} size={40} />
                                </View>
                              </View>
                              <View
                                style={[
                                  Layout.row,
                                  Layout.justifyContentBetween,
                                  { width: '80%', marginTop: '2%' },
                                ]}
                              >
                                <View style={{ marginLeft: '4%' }}>
                                  <Text
                                    style={[
                                      Fonts.fontSizeTiny,
                                      Fonts.fontWeightSmall,
                                      { color: Colors.white },
                                    ]}
                                  >
                                    Product purchased
                                  </Text>
                                  <Text
                                    style={[
                                      Fonts.fontSizeTiny,
                                      Fonts.fontWeightTiny,
                                      {
                                        color: Colors.streakTextColor,
                                        marginTop: '2%',
                                      },
                                    ]}
                                  >
                                    Expenses
                                  </Text>
                                </View>
                                <View>
                                  <Text
                                    style={[
                                      Fonts.fontSizeTiny,
                                      Fonts.fontWeightLarge,
                                      {
                                        color: Colors.white,
                                        textAlign: 'right',
                                      },
                                    ]}
                                  >
                                    ₹ {item?.subtractCoin}
                                  </Text>
                                  <Text
                                    style={[
                                      Fonts.fontSizeSmall,
                                      Fonts.fontWeightTiny,
                                      {
                                        color: Colors.streakTextColor,
                                        marginTop: '8%',
                                      },
                                    ]}
                                  >
                                    {formattedDate}
                                  </Text>
                                </View>
                              </View>
                            </View>
                          </View>
                        );
                      })}
                    </>
                  ) : (
                    <View style={[Layout.justifyContentCenter, { marginTop: '50%' }]}>
                      <Text
                        style={[
                          Fonts.fontSizeTiny,
                          Fonts.fontWeightLarge,
                          Layout.textAlignCenter,
                          { color: Colors.white },
                        ]}
                      >
                        No Data Found
                      </Text>
                    </View>
                  )}
                </>
              )}
            </ScrollView>
          </>
        )}
      </View>
      <CoinHistoryBottomSheet
        openCoinHistoryBottomSheetVisible={openCoinHistoryBottomSheetVisible}
        setopenCoinHistoryBottomSheetVisible={setopenCoinHistoryBottomSheetVisible}
        selectedOption={selectedOption}
        setSelectedOption={setSelectedOption}
      />
    </View>
  );
};

export default CoinhistoryScreen;

const styles = StyleSheet.create({
  loader: {
    minHeight: '100%',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
