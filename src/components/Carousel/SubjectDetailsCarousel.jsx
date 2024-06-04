/* eslint-disable @typescript-eslint/no-floating-promises */
import { StyleSheet, View, Dimensions, FlatList, Image, TouchableOpacity } from 'react-native';
import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { useNavigation, DrawerActions } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { carouselList } from '../../services/carouselService';
import { useTheme } from '../../hooks';
import WebEngage from 'react-native-webengage';
import { Linking } from 'react-native';

var webengage = new WebEngage();
const { width } = Dimensions.get('window');
const SPACING = 3;
const ITEM_LENGTH = width * 0.92;
const BORDER_RADIUS = 16;

let intervalId;

const SubjectDetailsCarousel = ({ refresh, openPayment }) => {
  const navigation = useNavigation();
  const [selectedIndex, setSelectedIndex] = React.useState(0);
  const [subjectCarouselData, setSubjecCarouselData] = useState([]);
  const flatListRef = React.useRef(null);
  const { Layout } = useTheme();
  const selectedGoals = useSelector((state) => state.myGoalData.chooseMyGoalDataContainer);

  useEffect(() => {
    getCarouselList();

    return () => {
      if (intervalId) {
        clearInterval(intervalId);
      }
    };
  }, []);

  useEffect(() => {
    if (refresh) {
      getCarouselList();
      if (intervalId) {
        clearInterval(intervalId);
      }
    }
  }, [refresh]);

  useEffect(() => {
    if (subjectCarouselData?.length > 1) {
      intervalId = setInterval(() => {
        setSelectedIndex((prev) => (prev < subjectCarouselData.length ? prev + 1 : 0));
      }, 5000);
    }
  }, [subjectCarouselData]);

  useEffect(() => {
    if (flatListRef?.current) {
      if (selectedIndex < subjectCarouselData.length) {
        flatListRef.current.scrollToIndex({
          animated: true,
          index: selectedIndex,
        });
      } else {
        flatListRef.current.scrollToIndex({ animated: true, index: 0 });
      }
    }
  }, [selectedIndex]);

  let params = {
    page: 0,
    size: 10,
    active: true,
    categoryId: selectedGoals[0].categoryName,
    examId: selectedGoals[0].exams[0].examId,
  };

  const getCarouselList = async () => {
    const accessToken = await AsyncStorage.getItem('accessToken');
    await carouselList(accessToken, params)
      .then((res) => {
        // console.log('banner carousel', subjectCarouselData);
        setSubjecCarouselData(res.data.content);
      })
      .catch((error) => {
        // console.log('setSubjecCarouselData', error);
        if (error.code === 'invalid_grant') {
          navigation.reset({
            index: 0,
            routes: [{ name: 'Login' }],
          });
          AsyncStorage.removeItem('accessToken');
        }
        // console.log('carousel', error);
      });
  };

  const bannerPress = (item) => {
    webengage.track('banner_clicked', {
      banner_name: item.carouselId,
      banner_url: item.carouselUrl,
    });
    if (item?.pageUrl.includes('https')) {
      Linking.openURL(item?.pageUrl);
    } else {
      navigateToPage(item?.pageName);
    }
  };

  // add more to navigate
  const navigateToPage = (key) => {
    switch (key) {
      case 'PRACTICE_PAGE':
        navigation.navigate('PracticeTab');
        break;
      case 'TEST_PAGE':
        navigation.navigate('AssessmentTab');
        break;
      case 'COIN_PAGE':
        navigation.navigate('Coins');
        break;
      case 'SUBJECT_INSIGHT_PAGE':
        navigation.navigate('SubjectInsights');
        break;
      case 'PROFILE_PAGE':
        navigation.dispatch(DrawerActions.openDrawer());
        break;
      case 'PAYMENT_POPUP':
        openPayment();
        break;
      case 'MAHAPACK':
        navigation.navigate('Recommended', { item: null, tagName: 'MAHAPACK' });
        break;
      case 'AITS':
        navigation.navigate('Recommended', { item: null, tagName: 'AITS' });
        break;
      case 'STEP_BY_STEP_TEST':
        navigation.navigate('Recommended', {
          item: null,
          tagName: 'STEP_BY_STEP_TEST',
        });
        break;
    }
  };

  return (
    <View style={styles.container}>
      {subjectCarouselData.length ? (
        <>
          <FlatList
            ref={flatListRef}
            data={subjectCarouselData}
            renderItem={({ item }) => {
              return (
                <View
                  style={{
                    width: ITEM_LENGTH,
                  }}
                >
                  {item.imgMobile ? (
                    <TouchableOpacity
                      style={styles.itemContent}
                      onPress={() => bannerPress(item)}
                      activeOpacity={1}
                    >
                      <Image source={{ uri: item.imgMobile }} style={styles.itemImage} />
                    </TouchableOpacity>
                  ) : null}
                </View>
              );
            }}
            horizontal
            showsHorizontalScrollIndicator={false}
            keyExtractor={(item) => `${item.carouselId}- ${Math.random()}`}
            pagingEnabled
            onMomentumScrollEnd={(event) => {
              const newIndex = Math.round(event.nativeEvent.contentOffset.x / ITEM_LENGTH);
              setSelectedIndex(newIndex);
            }}
          />
          <View
            style={[
              Layout.row,
              Layout.alignItemsCenter,
              Layout.justifyContentCenter,
              styles.pagination,
            ]}
          >
            {subjectCarouselData.map((item, index) => {
              return (
                <View
                  key={index}
                  style={{
                    marginTop: 8,
                    width: selectedIndex == index ? 20 : 8,
                    height: selectedIndex == index ? 10 : 8,
                    borderRadius: selectedIndex == index ? 5 : 4,
                    backgroundColor: selectedIndex == index ? '#FFFFFF' : 'gray',
                    marginLeft: 5,
                  }}
                ></View>
              );
            })}
          </View>
        </>
      ) : null}
    </View>
  );
};

export default SubjectDetailsCarousel;

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  itemContent: {
    marginHorizontal: SPACING * 3,
    alignItems: 'center',
    backgroundColor: 'white',
    borderRadius: BORDER_RADIUS + SPACING * 2,
    marginLeft: SPACING * 3,
  },
  itemImage: {
    width: '100%',
    height: 140,
    borderRadius: BORDER_RADIUS,
    resizeMode: 'stretch',
  },
  pagination: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: '5%',
    marginBottom: '10%',
  },
  paginationItem: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginHorizontal: 5,
  },
});
