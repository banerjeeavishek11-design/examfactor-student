import React, { useEffect, useState } from 'react';
import { View, StyleSheet, Dimensions, Image, Text, FlatList } from 'react-native';
import Carousel, { Pagination } from 'react-native-snap-carousel';
import { useTheme } from '../../hooks';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { TouchableOpacity } from 'react-native-gesture-handler';
import { Linking } from 'react-native';
import { Colors, Opacity } from '../../theme/Variables';
import { Fonts } from 'mobile-app-rn/src/theme';

const { width } = Dimensions.get('window');
const SPACING = 3;
const ITEM_LENGTH = width * 0.92;
const BORDER_RADIUS = 16;

const CarouselCards = () => {
  const [selectedIndex, setSelectedIndex] = React.useState(0);
  const [subjectCarouselData, setSubjecCarouselData] = useState([...carouselData]);
  const isCarousel = React.useRef(null);
  const { Layout, Images, Fonts } = useTheme();

  return (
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

const CarouselCardItem = ({ item }) => {
  const { Layout, Images, Fonts } = useTheme();

  const handlePress = () => {
    Linking.openURL(item.url);
  };
  return (
    <TouchableOpacity style={styles.container} activeOpacity={1} onPress={handlePress}>
      <View style={[{ display: 'flex', flexDirection: 'row' }]}>
        <Image
          source={item.source}
          style={{
            height: 110,
            width: '100%',
            borderRadius: 14,
            borderBottomLeftRadius: 0,
            borderBottomRightRadius: 0,
          }}
        />
      </View>
      <View
        style={[
          {
            width: '100%',
            padding: '4%',
            backgroundColor: Colors.CardBackgroundColor,
            borderBottomLeftRadius: 14,
            borderBottomRightRadius: 14,
          },
        ]}
      >
        <Text style={[{ color: '#96A7AF', fontSize: 12, fontWeight: '400' }]}>{item.duration}</Text>
        <View style={{ width: '80%', marginTop: '3%', minHeight: 50 }}>
          <Text
            style={[Fonts.fontSizeTiny, Fonts.fontWeightLarge, { color: Colors.white }]}
            numberOfLines={3}
            ellipsizeMode="tail"
          >
            {item.text}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#22222D',
    borderRadius: 16,
    width: '100%',
    shadowOpacity: 0.29,
    shadowRadius: 4.65,
    elevation: 7,
    height: 231,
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
    source: require('../../theme/assets/images/blog1.jpg'),
    type: 'image',
    url: 'https://www.examfactor.com/blog/Unlocking-the-Potential.html',
    duration: '3 day to go',
    text: 'Unlocking the Potential: The Importance of Olympiads and NTSE Exams for Class 10th Students',
  },
  {
    id: 2,
    source: require('../../theme/assets/images/blog2.jpg'),
    type: 'image',
    url: 'https://www.examfactor.com/blog/A-Roadmap-to-Crack-the-CUET-2024-with-ExamFactor.html',
    duration: '3 day to go',
    text: 'A Roadmap to Crack the CUET 2024 with ExamFactor',
  },
  {
    id: 3,
    source: require('../../theme/assets/images/blog3.jpg'),
    type: 'image',
    url: 'https://www.examfactor.com/blog/Bouncing-Back-A-Guide-for-Class-12-Students-Reappearing-in-the-CUET-Examination-2024.html',
    duration: '3 day to go',
    text: 'Bouncing Back: A Guide for Class 12 Students Reappearing in the CUET Examination 2024',
  },
];
