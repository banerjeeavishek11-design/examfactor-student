import {
  StyleSheet,
  Text,
  View,
  Dimensions,
  FlatList,
  Image,
  TouchableOpacity,
  ImageBackground,
} from 'react-native';
import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { testimonialList } from '../../services/testimonialService';
import HTMLView from 'react-native-htmlview';
import { useTheme } from '../../hooks';
import { Colors, Opacity } from '../../theme/Variables';
import Icon from 'react-native-vector-icons/FontAwesome';
import RenderHTML from 'react-native-render-html';
import { notifyMessage } from '../../utils/error-toast-API';

const { width } = Dimensions.get('window');
const SPACING = 3;
const ITEM_LENGTH = width * 0.92;
const BORDER_RADIUS = 16;

const filledStar = 'star';
const emptyStar = 'star-o';
const starSize = 15;
const starColor = '#FFAB48';

const TestimonialsCarousel = ({ rating, refresh }) => {
  const navigation = useNavigation();
  const [selectedIndex, setSelectedIndex] = React.useState(0);
  const [subjectCarouselData, setSubjecCarouselData] = useState([]);
  const { Layout, Images, Fonts } = useTheme();
  const selectedGoals = useSelector((state) => state.myGoalData.chooseMyGoalDataContainer);

  useEffect(() => {
    getCarouselList();
  }, []);
  useEffect(() => {
    if (refresh) getCarouselList();
  }, [refresh]);

  const renderStars = (rating) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      const starIconName = i <= rating ? filledStar : emptyStar;
      stars.push(
        <Icon
          key={i}
          name={starIconName}
          size={starSize}
          style={{ marginRight: 5 }}
          color={starColor}
        />
      );
    }
    return stars;
  };

  let params = {
    page: 0,
    size: 10,
    active: true,
    categoryId: selectedGoals[0].categoryName,
    examId: selectedGoals[0].exams[0].examId,
  };

  const getCarouselList = async () => {
    const accessToken = await AsyncStorage.getItem('accessToken');
    await testimonialList(accessToken, params)
      .then((res) => {
        setSubjecCarouselData(res.data.content);
      })
      .catch((error) => {
        console.log(error);
        if (error?.response?.status === 401 || error.code === 'invalid_grant') {
          navigation.reset({
            index: 0,
            routes: [{ name: 'Login' }],
          });
          AsyncStorage.removeItem('accessToken');
          notifyMessage('Login required');
        } else {
          notifyMessage('Something went wrong while fetching testimonials');
        }
      });
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={subjectCarouselData}
        renderItem={({ item, index }) => {
          result = item.summary?.replace(/(<([^>]+)>)/gi, '');
          const capitalizedTesimonialTypeName =
            item?.testimonialType?.charAt(0).toUpperCase() +
            item?.testimonialType?.slice(1).toLowerCase();
          return (
            <View
              style={{
                width: ITEM_LENGTH,
                height: 200,
                backgroundColor: Colors.CardBackgroundColor,
                justifyContent: 'center',
                borderRadius: BORDER_RADIUS,
                padding: '4%',
                paddingTop: '0%',
              }}
            >
              <View style={[styles.backgroundContainerStar, Layout.top0, Layout.right0]}>
                <ImageBackground
                  source={Images.homeScreen.cardBackground}
                  style={[styles.backgroundImage, Layout.fill]}
                ></ImageBackground>
              </View>
              <View
                style={[
                  {
                    display: 'flex',
                    flexDirection: 'row',
                    alignItems: 'center',
                  },
                ]}
              >
                {item.imageUrl && (
                  <Image
                    source={{ uri: item.imageUrl }}
                    style={{ height: 56, width: 56, borderRadius: 100 }}
                  />
                )}
                <View style={{ marginLeft: '3%' }}>
                  <Text style={[{ color: 'white', fontSize: 14, fontWeight: '700' }]}>
                    {item?.name}
                  </Text>
                  <Text
                    style={[
                      {
                        color: '#96A7AF',
                        marginTop: '4%',
                        fontSize: 12,
                        fontWeight: 400,
                      },
                    ]}
                  >
                    {capitalizedTesimonialTypeName}
                  </Text>
                  <View style={{ flexDirection: 'row', marginTop: '4%' }}>
                    {renderStars(item?.rating)}
                  </View>
                </View>
              </View>
              <View
                style={{
                  width: '100%',
                  marginTop: '3%',
                }}
              >
                <Text
                  style={[
                    Fonts.fontSizeTiny,
                    Fonts.fontWeightSmall,
                    { color: Colors.white, opacity: 0.7 },
                  ]}
                >
                  {result}
                </Text>
              </View>
            </View>
          );
        }}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item, i) => `${item.testimonialId}-${Math.random()}`}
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
                marginTop: '5%',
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
    </View>
  );
};

export default TestimonialsCarousel;

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  pagination: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: '0%',
    marginBottom: '10%',
  },
  paginationItem: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginHorizontal: 5,
  },
  htmlContent: {
    fontSize: 14,
    fontWeight: '400',
    color: 'white',
    fontFamily: 'Poppins-Regular',
    // width:'95%'
  },
  backgroundContainerStar: {
    position: 'absolute',
    width: 90,
    height: 88,
  },
  backgroundImage: {
    resizeMode: 'cover',
  },
});
