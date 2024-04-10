import { StyleSheet, Text, View, TouchableOpacity, Image } from 'react-native';
import React from 'react';
import { Colors, Opacity } from '../../theme/Variables';
import { useTheme } from '../../hooks';
import { useNavigation } from '@react-navigation/native';
import { ScrollView } from 'react-native-gesture-handler';

const BlogsScreen = () => {
  const { Layout, Images, Fonts } = useTheme();
  const navigation = useNavigation();

  const carouselData = [
    {
      id: 1,
      image:
        'https://imgd.aeplcdn.com/1056x594/n/cw/ec/44686/activa-6g-right-front-three-quarter.jpeg?q=75',
      type: 'image',
    },
    {
      id: 2,
      image:
        'https://www.shutterstock.com/image-photo/head-shot-portrait-close-smiling-260nw-1714666150.jpg',
      type: 'image',
    },
    {
      id: 3,
      image:
        'https://www.shutterstock.com/image-photo/head-shot-portrait-close-smiling-260nw-1714666150.jpg',
      type: 'image',
    },
    {
      id: 4,
      image:
        'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      type: 'image',
    },
    {
      id: 5,
      image:
        'https://www.shutterstock.com/image-illustration/atomic-structure-scientific-breakthrough-modern-260nw-1140894395.jpg',
      type: 'image',
    },
    {
      id: 6,
      image:
        'https://www.shutterstock.com/image-illustration/atomic-structure-scientific-breakthrough-modern-260nw-1140894395.jpg',
      type: 'image',
    },
    {
      id: 7,
      image:
        'https://d2r55xnwy6nx47.cloudfront.net/uploads/2021/12/Physics_Galaxy_Lede_2560-1720x968.jpg',
      type: 'image',
    },
    {
      id: 8,
      image:
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRJsc2BLdyDrpUrsADeSVBLEDlmnTBsvqyQoKYpxJom0w&usqp=CAU&ec=48665701',
      type: 'image',
    },
    {
      id: 9,
      image:
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQBcZlK9qmlIi6qoxci7wxxFA5FXxKpEY3-yfE1LC4y8g&usqp=CAU&ec=48665701',
      type: 'image',
    },
    {
      id: 10,
      image:
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQBcZlK9qmlIi6qoxci7wxxFA5FXxKpEY3-yfE1LC4y8g&usqp=CAU&ec=48665701',
      type: 'image',
    },
  ];

  return (
    <View style={[Layout.container]}>
      <View style={[Layout.paddingForFullScreen, { paddingBottom: '2%' }]}>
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
                  { color: Colors.streakTextColor, marginLeft: '10%' },
                ]}
              >
                Blogs
              </Text>
            </View>
          </TouchableOpacity>
        </View>
      </View>
      <ScrollView contentContainerStyle={[Layout.paddingForFullScreen, { paddingTop: '0%' }]}>
        {carouselData.map((ele, i) => (
          <TouchableOpacity key={i}>
            <View style={[styles.item, Layout.autoHeight]}>
              <View style={[Layout.display, Layout.row]}>
                <Image
                  source={{ uri: ele.image }}
                  style={{
                    height: 120,
                    width: '100%',
                    borderRadius: 14,
                    borderBottomLeftRadius: 0,
                    borderBottomRightRadius: 0,
                  }}
                />
              </View>
              <View style={[Layout.paddingForCard, { width: '100%' }]}>
                <Text
                  style={[
                    Fonts.fontSizeSmall,
                    Fonts.fontWeightSmall,
                    { color: Colors.streakTextColor },
                  ]}
                >
                  3 day ago
                </Text>
                <View style={{ width: '60%' }}>
                  <Text
                    style={[Fonts.fontSizeTiny, Fonts.fontWeightLarge, { color: Colors.white }]}
                  >
                    Everything you need to know about CUET 2023
                  </Text>
                </View>
              </View>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
};

export default BlogsScreen;

const styles = StyleSheet.create({
  item: {
    width: '100%',
    backgroundColor: Colors.CardBackgroundColor,
    borderRadius: 16,
    marginTop: '5%',
  },
});
