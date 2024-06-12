import React, { useEffect, useState } from 'react';
import { View, StyleSheet, Dimensions, Image, Text, FlatList, ImageBackground } from 'react-native';
import { useTheme } from '../../hooks';
import { TouchableOpacity } from 'react-native-gesture-handler';
import { Colors } from '../../theme/Variables';
import { AirbnbRating } from 'react-native-ratings';
import { testimonialList } from '../../services/testimonialService';
import { notifyMessage } from '../../utils/error-toast-API';
import { ActivityIndicator } from 'react-native-paper';
import { moderateScale } from 'react-native-size-matters';

const { width } = Dimensions.get('window');
// const SPACING = 3;
const ITEM_LENGTH = width * 0.92;
const TAB_ITEM_LENGTH = width * 0.37;

// const BORDER_RADIUS = 16;

const CarouselCards = () => {
  const [selectedIndex, setSelectedIndex] = React.useState(0);
  const [subjectCarouselData, setSubjecCarouselData] = useState([...carouselData]);
  const [loading, setLoading] = useState(true);
  // const isCarousel = React.useRef(null);
  const { Layout /* , Images, Fonts */ } = useTheme();
  const isTablet = Dimensions.get('window').width >= 600;
  const totalItems = subjectCarouselData.length;
  const halfLength = Math.ceil(totalItems / 2);

  useEffect(() => {
    getCarouselList().catch(notifyMessage);
  }, []);

  const getCarouselList = async () => {
    try {
      setLoading(true);
      let params = {
        page: 0,
        size: 10,
        active: true,
        categoryId: null,
        examId: null,
      };
      const res = await testimonialList(null, params);
      setSubjecCarouselData(res.data.content);
      // console.log(res.data.content);
    } catch (error) {
      // notifyMessage('Something went wrong while fetching testimonials');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {loading ? (
        <ActivityIndicator />
      ) : (
        <View>
          {isTablet ? (
            <View>
              <FlatList
                data={subjectCarouselData}
                renderItem={({ item, index }) => {
                  return (
                    <View
                      key={index}
                      style={{
                        width: TAB_ITEM_LENGTH,
                      }}
                    >
                      <CarouselCardItemForTab item={item} />

                      {/* // <CarouselCardItem item={item} /> */}
                    </View>
                  );
                }}
                horizontal
                showsHorizontalScrollIndicator={false}
                keyExtractor={(item) => item.id}
                pagingEnabled
                onMomentumScrollEnd={(event) => {
                  const newIndex = Math.round(event.nativeEvent.contentOffset.x / TAB_ITEM_LENGTH);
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
                {subjectCarouselData.slice(0, halfLength).map((item, index) => {
                  const pairIndex = index * 2;
                  const isPairSelected =
                    selectedIndex === pairIndex || selectedIndex === pairIndex + 1;

                  // Handle the last item if the total count is odd
                  const isLastItemOdd = totalItems % 2 !== 0 && index === halfLength - 1;
                  return (
                    <View
                      key={pairIndex}
                      style={{
                        width: isPairSelected ? 20 : 8,
                        height: isPairSelected ? 10 : 8,
                        borderRadius: isPairSelected ? 5 : 4,
                        backgroundColor: isPairSelected ? '#FFFFFF' : 'gray',
                        marginLeft: 5,
                      }}
                    >
                      {isLastItemOdd && (
                        <View
                          style={{
                            width: selectedIndex === pairIndex ? 20 : 8,
                            height: selectedIndex === pairIndex ? 10 : 8,
                            borderRadius: selectedIndex === pairIndex ? 5 : 4,
                            backgroundColor: selectedIndex === pairIndex ? '#FFFFFF' : 'gray',
                            marginLeft: 5,
                          }}
                        ></View>
                      )}
                    </View>
                  );
                })}
              </View>
            </View>
          ) : (
            <View>
              <FlatList
                data={subjectCarouselData}
                renderItem={({ item, index }) => {
                  return (
                    <View
                      key={index}
                      style={{
                        width: ITEM_LENGTH,
                      }}
                    >
                      <CarouselCardItem item={item} />

                      {/* // <CarouselCardItem item={item} /> */}
                    </View>
                  );
                }}
                horizontal
                showsHorizontalScrollIndicator={false}
                keyExtractor={(item) => item.id}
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
          )}
        </View>
      )}
    </>
  );
};

export default CarouselCards;

const CarouselCardItemForTab = ({ item }) => {
  const { Layout, Images, Fonts } = useTheme();

  const handlePress = () => {
    // Linking.openURL(item.url);
  };
  return (
    <TouchableOpacity style={styles.containerTab} activeOpacity={1} onPress={handlePress}>
      <View style={[{ width: '80%', display: 'flex', flexDirection: 'row' }]}>
        <Image
          source={item.profilePhoto}
          style={{ width: 56, height: 56, margin: '6%', marginRight: '3%' }}
        />
        <View style={{ marginRight: 'auto', marginTop: '7%' }}>
          <Text style={[Fonts.fontSizeExtraSmall, Fonts.fontWeightSmall, { color: '#FFFFFF' }]}>
            {item.name}
          </Text>
          <Text style={[Fonts.fontSizeSmall, Fonts.fontWeightSmall, { color: '#96A7AF' }]}>
            {item.occupation}
          </Text>
          <View style={{ marginRight: 'auto' }}>
            <AirbnbRating
              count={5}
              defaultRating={item.rating}
              size={12}
              showRating={false}
              isDisabled
            />
          </View>
        </View>
        <View style={{ marginLeft: 'auto', width: '40%' }}>
          <ImageBackground
            source={Images.homeScreen.testimonialBg}
            style={[styles.backgroundImage, Layout.fill, { right: 0 }]}
          ></ImageBackground>
        </View>
      </View>

      {/* <View
        style={[
          {
            width: '100%',
            padding: '4%',
            backgroundColor: Colors.CardBackgroundColor,
            borderBottomLeftRadius: 14,
            borderBottomRightRadius: 14,
            // backgroundColor:'red'
          },
        ]}
      > */}

      <View
        style={{ width: '100%', marginTop: '2%', paddingTop: 0, paddingBottom: 0, padding: '6%' }}
      >
        <Text
          style={[Fonts.fontSizeTiny, Fonts.fontWeightTiny, { color: Colors.white }]}
          // numberOfLines={3}
          ellipsizeMode="tail"
        >
          {item.text}
        </Text>
      </View>
      {/* </View> */}
    </TouchableOpacity>
  );
};

const CarouselCardItem = ({ item }) => {
  const { Layout, Images, Fonts } = useTheme();

  const handlePress = () => {
    // Linking.openURL(item.url);
  };
  return (
    <TouchableOpacity style={styles.container} activeOpacity={1} onPress={handlePress}>
      <View style={[{ width: '100%', display: 'flex', flexDirection: 'row' }]}>
        <Image
          source={item.profilePhoto}
          style={{ width: 56, height: 56, margin: '6%', marginRight: '3%' }}
        />
        <View style={{ marginRight: 'auto', marginTop: '7%' }}>
          <Text style={[Fonts.fontSizeExtraSmall, Fonts.fontWeightSmall, { color: '#FFFFFF' }]}>
            {item.name}
          </Text>
          <Text style={[Fonts.fontSizeSmall, Fonts.fontWeightSmall, { color: '#96A7AF' }]}>
            {item.occupation}
          </Text>
          <View style={{ marginRight: 'auto' }}>
            <AirbnbRating
              count={5}
              defaultRating={item.rating}
              size={12}
              showRating={false}
              isDisabled
            />
          </View>
        </View>
        <View style={{ marginLeft: 'auto', width: '40%' }}>
          <ImageBackground
            source={Images.homeScreen.testimonialBg}
            style={[styles.backgroundImage, Layout.fill, { right: 0 }]}
          ></ImageBackground>
        </View>
      </View>

      {/* <View
        style={[
          {
            width: '100%',
            padding: '4%',
            backgroundColor: Colors.CardBackgroundColor,
            borderBottomLeftRadius: 14,
            borderBottomRightRadius: 14,
            // backgroundColor:'red'
          },
        ]}
      > */}

      <View
        style={{ width: '100%', marginTop: '2%', paddingTop: 0, paddingBottom: 0, padding: '6%' }}
      >
        <Text
          style={[Fonts.fontSizeTiny, Fonts.fontWeightTiny, { color: Colors.white }]}
          // numberOfLines={3}
          ellipsizeMode="tail"
        >
          {item.text}
        </Text>
      </View>
      {/* </View> */}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#22222D',
    borderRadius: 16,
    shadowOpacity: 0.29,
    shadowRadius: 4.65,
    elevation: 7,
    height: 199,
    marginRight: 2,
  },
  containerTab: {
    backgroundColor: '#22222D',
    borderRadius: 16,
    shadowOpacity: 0.29,
    shadowRadius: 4.65,
    elevation: 7,
    height: 199,
    width: moderateScale(290),
  },
  header: {
    color: '#222',
    fontSize: 28,
    fontWeight: 'bold',
    paddingLeft: 20,
    paddingTop: 10,
  },
  body: {
    color: '#222',
    fontSize: 18,
    paddingLeft: 20,
    paddingRight: 20,
  },
  backgroundContainerStar: {
    position: 'absolute',
    width: 104,
    height: 87,
  },
  backgroundImage: {
    resizeMode: 'cover',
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

const carouselData = [
  {
    id: 1,
    name: 'Sarthak Chadha',
    occupation: 'Student',
    rating: 5,
    profilePhoto: require('../../theme/assets/images/testimonial1.png'),
    text: 'Super smooth process. I am very thankful that I came across you on Google. I was stressed about the Exam. Thank you very very much! :).',
  },
  {
    id: 2,
    name: 'Avishek Chadha',
    occupation: 'Student',
    rating: 5,
    profilePhoto: require('../../theme/assets/images/testimonial1.png'),
    text: 'Super smooth process. I am very thankful that I came across you on Google. I was stressed about the Exam. Thank you very very much! :).',
  },
  {
    id: 3,
    name: 'Goutam Chadha',
    occupation: 'Student',
    rating: 5,
    profilePhoto: require('../../theme/assets/images/testimonial1.png'),
    text: 'Super smooth process. I am very thankful that I came across you on Google. I was stressed about the Exam. Thank you very very much! :).',
  },
  {
    id: 4,
    name: 'Manish Chadha',
    occupation: 'Student',
    rating: 5,
    profilePhoto: require('../../theme/assets/images/testimonial1.png'),
    text: 'Super smooth process. I am very thankful that I came across you on Google. I was stressed about the Exam. Thank you very very much! :).',
  },
  {
    id: 5,
    name: 'Vikash Chadha',
    occupation: 'Student',
    rating: 5,
    profilePhoto: require('../../theme/assets/images/testimonial1.png'),
    text: 'Super smooth process. I am very thankful that I came across you on Google. I was stressed about the Exam. Thank you very very much! :).',
  },
  {
    id: 6,
    name: 'Kumar Chadha',
    occupation: 'Student',
    rating: 5,
    profilePhoto: require('../../theme/assets/images/testimonial1.png'),
    text: 'Super smooth process. I am very thankful that I came across you on Google. I was stressed about the Exam. Thank you very very much! :).',
  },
];
