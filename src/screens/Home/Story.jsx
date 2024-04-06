import React, { useState, useEffect, useRef } from 'react';
import { View, Image, Text, Animated, StyleSheet } from 'react-native';
import { TouchableOpacity } from 'react-native-gesture-handler';
import { useRoute, useNavigation } from '@react-navigation/native';
import { Colors } from '../../theme/Variables';
import AntDesign from 'react-native-vector-icons/AntDesign';
import { useTheme } from '../../hooks';

const StoryScreen = () => {
  const { Layout, Images, Fonts } = useTheme();
  const navigation = useNavigation();
  const route = useRoute();
  const { selectedImage } = route.params;
  const progressAnimation = useRef(new Animated.Value(0)).current;

  // const [currentStoryIndex, setCurrentStoryIndex] = useState(0);
  // const currentStory = stories[currentStoryIndex];

  const goBack = () => {
    navigation.goBack();
  };

  useEffect(() => {
    startProgressBarAnimation();
  }, []);

  const startProgressBarAnimation = () => {
    Animated.timing(progressAnimation, {
      toValue: 100,
      duration: 5000,
      useNativeDriver: false,
    }).start(() => {
      setTimeout(() => {
        navigation.goBack();
      }, 100);
    });
  };

  // const startProgressBarAnimation = () => {
  //     Animated.timing(progressAnimation, {
  //         toValue: 100,
  //         duration: 5000,
  //         useNativeDriver: false,
  //     }).start();
  // };

  // const onNextStory = () => {
  //     if (currentStoryIndex < stories.length - 1) {
  //         setCurrentStoryIndex(currentStoryIndex + 1);
  //     } else {
  //         navigation.goBack();
  //     }
  // };

  // const renderProgressBar = () => {
  //     const spacing = 2;
  //     const progressBarWidth = (100 - (stories.length - 1) * spacing) / stories.length;

  //     return (
  //         <View style={{ width: '100%', height: 4, backgroundColor: '#FFF', marginTop: 8 }}>
  //             {stories.map((story, index) => {
  //                 const progress = new Animated.Value(0);

  //                 useEffect(() => {
  //                     const progressAnimation = Animated.timing(progress, {
  //                         toValue: 1,
  //                         duration: 5000,
  //                         useNativeDriver: true,
  //                     });

  //                     const startProgressAnimation = () => {
  //                         progress.setValue(0);
  //                         progressAnimation.start(({ finished }) => {
  //                             if (finished && index === currentStoryIndex) {
  //                                 onNextStory();
  //                             }
  //                         });
  //                     };

  //                     if (index === currentStoryIndex) {
  //                         startProgressAnimation();
  //                     }

  //                     return () => {
  //                         progressAnimation.stop();
  //                     };
  //                 }, [currentStoryIndex]);

  //                 const progressWidth = progress.interpolate({
  //                     inputRange: [0, 1],
  //                     outputRange: [0, 1],
  //                     extrapolate: 'clamp',
  //                 });

  //                 const transformStyle = {
  //                     transform: [{ scaleX: progressWidth }],
  //                 };

  //                 const leftPosition = index * (progressBarWidth + spacing);

  //                 return (
  //                     <Animated.View
  //                         key={story.id}
  //                         style={{
  //                             position: 'absolute',
  //                             left: `${leftPosition}%`,
  //                             width: `${progressBarWidth}%`,
  //                             height: '100%',
  //                             backgroundColor: '#FF575F',
  //                             ...transformStyle,
  //                         }}
  //                     />
  //                 );
  //             })}
  //         </View>
  //     );
  // };

  return (
    <View style={[Layout.container]}>
      <View style={{ padding: '4%' }}>
        <View style={[Layout.display, Layout.row, Layout.justifyContentBetween]}>
          <Text style={[Fonts.fontSizeRegular, Fonts.fontWeightSmall, { color: Colors.white }]}>
            Title of the story
          </Text>
          <TouchableOpacity onPress={goBack}>
            <AntDesign name="close" color={'gray'} size={28} />
          </TouchableOpacity>
        </View>
        {/* {renderProgressBar()} */}
        {/* <View style={styles.progressBarContainer}>
                    <Animated.View
                        style={[styles.progressBar, {
                            width: progressAnimation.interpolate({
                                inputRange: [0, 100],
                                outputRange: ['0%', '100%'],
                                extrapolate: 'clamp',
                            })
                        }]}
                    />
                </View> */}
      </View>
      <View
        style={{
          width: '100%',
          height: '85%',
          borderRadius: 15,
          backgroundColor: 'lightblue',
          marginTop: '3%',
        }}
      >
        <View style={styles.progressBarContainer}>
          <Animated.View
            style={[
              styles.progressBar,
              {
                width: progressAnimation.interpolate({
                  inputRange: [0, 100],
                  outputRange: ['0%', '100%'],
                  extrapolate: 'clamp',
                }),
              },
            ]}
          />
        </View>
        <Image source={{ uri: selectedImage }} style={styles.image} />
      </View>
    </View>
  );
};

export default StoryScreen;
const styles = StyleSheet.create({
  image: {
    width: '100%',
    height: '100%',
    borderRadius: 15,
  },
  progressBarContainer: {
    // position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 4,
    backgroundColor: 'black',
  },
  progressBar: {
    height: '100%',
    backgroundColor: '#FF575F',
  },
});
