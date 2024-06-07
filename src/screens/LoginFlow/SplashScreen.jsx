import { StyleSheet, Text, View, Image, Dimensions, FlatList } from 'react-native';
import React, { useState, useEffect, useRef } from 'react';
import { Colors, Opacity } from '../../theme/Variables';
import { useTheme } from '../../hooks';
import { useNavigation } from '@react-navigation/native';
import { TouchableOpacity } from 'react-native-gesture-handler';
import { moderateScale } from 'react-native-size-matters';

const { width } = Dimensions.get('window');
const ITEM_LENGTH = width * 1;

const CarouselCards = () => {
  const [selectedIndex, setSelectedIndex] = React.useState(0);
  const [subjectCarouselData, setSubjecCarouselData] = useState([...carouselData]);
  const [shouldNavigateToLogin, setShouldNavigateToLogin] = useState(false);
  const { Layout, Fonts } = useTheme();
  const navigation = useNavigation();
  const flatListRef = useRef(null);
  const isTablet = Dimensions.get('window').width >= 600;

  const handleEndReached = () => {
    if (!shouldNavigateToLogin) {
      setShouldNavigateToLogin(true);
      setTimeout(() => {
        // navigation.navigate("Login");
        navigation.reset({
          index: 0,
          routes: [{ name: 'Login' }],
        });
      }, 1000);
    }
  };

  const goToLoginScreen = () => {
    navigation.reset({
      index: 0,
      routes: [{ name: 'Login' }],
    });
  };

  const handleScrollToIndex = () => {
    const newIndex = (selectedIndex + 1) % carouselData.length;
    setSelectedIndex(newIndex);
    flatListRef.current.scrollToIndex({ index: newIndex, animated: true });
    if (newIndex === carouselData.length - 1) {
      setTimeout(() => {
        goToLoginScreen();
      }, 1000); // Navigate to Login after 1 second
    }
  };

  useEffect(() => {
    const interval = setInterval(() => {
      handleScrollToIndex();
    }, 2000); // Change interval as needed (in milliseconds)

    return () => clearInterval(interval);
  }, [selectedIndex]);

  return (
    <View>
      <View
        style={[
          Layout.display,
          Layout.rowReverse,
          Layout.justifyContentBetween,
          Layout.alignItemsCenter,
          Layout.paddingForFullScreen,
          { paddingBottom: '0%' },
        ]}
      >
        <TouchableOpacity onPress={goToLoginScreen}>
          <Text
            style={[
              Fonts.fontSizeExtraSmall,
              Fonts.fontWeightLarge,
              { color: Colors.buttonTextColor },
            ]}
          >
            SKIP
          </Text>
        </TouchableOpacity>
      </View>
      <FlatList
        ref={flatListRef}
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
        onEndReached={handleEndReached}
        onEndReachedThreshold={0.1}
      />
      <View
        style={[
          Layout.row,
          Layout.alignItemsCenter,
          Layout.justifyContentCenter,
          styles.pagination,
          {
            marginTop: isTablet ? '1.5%' : '5%',
          },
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
                marginTop: isTablet ? 0 : '5%',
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
  const { Fonts } = useTheme();
  const isTablet = Dimensions.get('window').width >= 600;

  return (
    <View>
      <View
        style={[
          {
            justifyContent: 'center',
            alignItems: 'center',
            marginTop: isTablet ? moderateScale(1) : '25%',
          },
        ]}
      >
        <Image
          source={item.source}
          style={{
            height: 355,
            width: '100%',
            borderRadius: 14,
            borderBottomLeftRadius: 0,
            borderBottomRightRadius: 0,
            resizeMode: 'contain',
          }}
        />
      </View>
      <View
        style={[
          {
            width: '100%',
            marginTop: isTablet ? '3%' : '10%',
          },
        ]}
      >
        <View
          style={{
            width: isTablet ? '27%' : '80%',
            marginTop: isTablet ? '1%' : '3%',
            minHeight: 50,
            alignSelf: 'center',
          }}
        >
          <Text
            style={[
              Fonts.fontSizeLarge,
              Fonts.fontWeightLarge,
              { color: Colors.white, textAlign: 'center' },
            ]}
            numberOfLines={3}
            ellipsizeMode="tail"
          >
            {item.text}
          </Text>
        </View>
        <View
          style={{
            width: isTablet ? '18%' : '70%',
            marginTop: isTablet ? moderateScale(5) : '3%',
            minHeight: 50,
            alignSelf: 'center',
          }}
        >
          <Text
            style={[
              Fonts.fontSizeTiny,
              Fonts.fontWeightSmall,
              {
                color: Colors.white,
                textAlign: 'center',
                opacity: Opacity.opacity,
              },
            ]}
            numberOfLines={3}
            ellipsizeMode="tail"
          >
            {item.subTitle}
          </Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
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
    source: require('../../theme/assets/images/splashimg1.png'),
    type: 'image',
    url: 'https://www.examfactor.com/blog/Unlocking-the-Potential.html',
    text: 'CUET Mastery – Your Goal, Our Commitment!',
    subTitle: 'Comprehensive CUET preparation for assured success.',
  },
  {
    id: 2,
    source: require('../../theme/assets/images/splashimg2.png'),
    type: 'image',
    url: 'https://www.examfactor.com/blog/A-Roadmap-to-Crack-the-CUET-2024-with-ExamFactor.html',
    text: 'In-Depth Performance Insights that Inspire Success',
    subTitle: 'In-depth feedback for strategic academic improvement.',
  },
  {
    id: 3,
    source: require('../../theme/assets/images/splashimg3.png'),
    type: 'image',
    url: 'https://www.examfactor.com/blog/Bouncing-Back-A-Guide-for-Class-12-Students-Reappearing-in-the-CUET-Examination-2024.html',
    text: '5000+ aspirants believe in ExamFactor.',
    subTitle: 'Unlock Your Potential through Self-Awareness Prepare for CUET/CBSE/ICSE',
  },
  {
    id: 4,
    source: require('../../theme/assets/images/splashimg4.png'),
    type: 'image',
    url: 'https://www.examfactor.com/blog/Bouncing-Back-A-Guide-for-Class-12-Students-Reappearing-in-the-CUET-Examination-2024.html',
    text: 'Your Personalised Learning Path, Our AI-Driven Approach',
    subTitle: 'Unlock Your Potential through Self-Awareness Prepare for CUET/CBSE/ICSE',
  },
];
