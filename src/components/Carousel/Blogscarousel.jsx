import React, { useState } from 'react';
import { View, StyleSheet, Dimensions, Image, Text, FlatList, ImageBackground } from 'react-native';
import { useTheme } from '../../hooks';
import { TouchableOpacity } from 'react-native-gesture-handler';
import { Colors } from '../../theme/Variables';
import { AirbnbRating } from 'react-native-ratings';

const { width } = Dimensions.get('window');
// const SPACING = 3;
const ITEM_LENGTH = width * 0.92;
const TAB_ITEM_LENGTH = width * 0.37;

// const BORDER_RADIUS = 16;

const CarouselCards = () => {
  const [selectedIndex, setSelectedIndex] = React.useState(0);
  const [subjectCarouselData /* , setSubjecCarouselData */] = useState([...carouselData]);
  // const isCarousel = React.useRef(null);
  const { Layout /* , Images, Fonts */ } = useTheme();
  const isTablet = Dimensions.get('window').width >= 600;

  return (
    <View>
      <FlatList
        data={subjectCarouselData}
        renderItem={({ item, index }) => {
          return (
            <View
              key={index}
              style={{
                width: isTablet ? TAB_ITEM_LENGTH : ITEM_LENGTH,
              }}
            >
              {isTablet ? <CarouselCardItemForTab item={item} /> : <CarouselCardItem item={item} />}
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
    width: 400,
    shadowOpacity: 0.29,
    shadowRadius: 4.65,
    elevation: 7,
    height: 199,
  },
  containerTab: {
    backgroundColor: '#22222D',
    borderRadius: 16,
    width: 455,
    shadowOpacity: 0.29,
    shadowRadius: 4.65,
    elevation: 7,
    height: 199,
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
    name: 'Sarthak Chadha',
    occupation: 'Student',
    rating: 5,
    profilePhoto: require('../../theme/assets/images/testimonial1.png'),
    text: 'Super smooth process. I am very thankful that I came across you on Google. I was stressed about the Exam. Thank you very very much! :).',
  },
  {
    id: 3,
    name: 'Sarthak Chadha',
    occupation: 'Student',
    rating: 5,
    profilePhoto: require('../../theme/assets/images/testimonial1.png'),
    text: 'Super smooth process. I am very thankful that I came across you on Google. I was stressed about the Exam. Thank you very very much! :).',
  },
];

// const carouselData = [
//   {
//     id: 1,
//     source: require('../../theme/assets/images/blog1.jpg'),
//     type: 'image',
//     url: 'https://www.examfactor.com/blog/Unlocking-the-Potential.html',
//     duration: '3 day to go',
//     text: 'Unlocking the Potential: The Importance of Olympiads and NTSE Exams for Class 10th Students',
//   },
//   {
//     id: 2,
//     source: require('../../theme/assets/images/blog2.jpg'),
//     type: 'image',
//     url: 'https://www.examfactor.com/blog/A-Roadmap-to-Crack-the-CUET-2024-with-ExamFactor.html',
//     duration: '3 day to go',
//     text: 'A Roadmap to Crack the CUET 2024 with ExamFactor',
//   },
//   {
//     id: 3,
//     source: require('../../theme/assets/images/blog3.jpg'),
//     type: 'image',
//     url: 'https://www.examfactor.com/blog/Bouncing-Back-A-Guide-for-Class-12-Students-Reappearing-in-the-CUET-Examination-2024.html',
//     duration: '3 day to go',
//     text: 'Bouncing Back: A Guide for Class 12 Students Reappearing in the CUET Examination 2024',
//   },
// ];
