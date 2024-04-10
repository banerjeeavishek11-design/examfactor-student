import { StyleSheet, Text, View, Image, ScrollView } from 'react-native';
import { TouchableOpacity } from 'react-native-gesture-handler';
import React, { useState } from 'react';
import { Colors } from '../../theme/Variables';
import { useTheme } from '../../hooks';
import { useRoute, useNavigation } from '@react-navigation/native';
import AntDesign from 'react-native-vector-icons/AntDesign';
import { CommonButton } from '../../theme';
import { TermsAndConditions } from '../../components';

const NEOInsights = () => {
  const { Layout, Images, Fonts } = useTheme();
  const navigation = useNavigation();
  const [modalVisible, setModalVisible] = React.useState(false);
  const [buttons, setButtons] = useState([
    { id: 1, text: 'Unit 1', active: true },
    { id: 2, text: 'Unit 2', active: false },
    { id: 3, text: 'Unit 3', active: false },
    { id: 4, text: 'Unit 4', active: false },
    { id: 5, text: 'Unit 5', active: false },
  ]);

  const commonButtons = {
    MOCKS: {
      name: 'MOCKS',
      buttonDetails: [
        {
          id: 1,
          title: 'C1: Electric Current',
          subTitle: '4 strong & 5 weak areas identified with NEO',
        },
        {
          id: 2,
          title: 'C2: Electric Field',
          subTitle: '4 strong & 5 weak areas identified with NEO',
        },
        {
          id: 3,
          title: 'C2: Electric Current',
          subTitle: '4 strong & 5 weak areas identified with NEO',
        },
        {
          id: 4,
          title: 'C2: Electric Field',
          subTitle: '4 strong & 5 weak areas identified with NEO',
        },
        {
          id: 5,
          title: 'C2: Electric Current',
          subTitle: '4 strong & 5 weak areas identified with NEO',
        },
        {
          id: 6,
          title: 'C2: Electric Field',
          subTitle: '4 strong & 5 weak areas identified with NEO',
        },
        {
          id: 7,
          title: 'C2: Electric Current',
          subTitle: '4 strong & 5 weak areas identified with NEO',
        },
        {
          id: 8,
          title: 'C2: Electric Field',
          subTitle: '4 strong & 5 weak areas identified with NEO',
        },
      ],
    },
  };

  const backToHomeScreen = () => {
    navigation.goBack();
  };

  const handleButtonPress = (id) => {
    setButtons((prevButtons) =>
      prevButtons.map((button) => ({
        ...button,
        active: button.id === id,
      }))
    );
  };

  return (
    <View style={[Layout.container]}>
      <View style={[Layout.paddingForFullScreen, { paddingBottom: '0%' }]}>
        <View
          style={[
            Layout.row,
            Layout.justifyContentBetween,
            Layout.alignItemsCenter,
            { display: 'flex' },
          ]}
        >
          <TouchableOpacity onPress={backToHomeScreen}>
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
                  { color: Colors.streakTextColor, marginLeft: '5%' },
                ]}
              >
                NEO Insights
              </Text>
            </View>
          </TouchableOpacity>
        </View>
      </View>

      <View style={[Layout.paddingForFullScreen, { paddingBottom: '0%' }]}>
        <ScrollView horizontal={true} showsHorizontalScrollIndicator={false}>
          <View style={[Layout.row]}>
            {buttons.map((button) => (
              <TouchableOpacity
                key={button.id}
                style={[styles.button, button.active && styles.activeButton]}
                onPress={() => {
                  handleButtonPress(button.id);
                  // handleAnotherFunction(button.id);
                }}
              >
                <Text style={[styles.buttonText, button.active && styles.activeButtonText]}>
                  {button.text}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>
      </View>

      <ScrollView>
        <View style={[Layout.paddingForFullScreen, { paddingTop: '0%' }]}>
          {commonButtons.MOCKS.buttonDetails.map((ele) => (
            <View key={ele.id}>
              <CommonButton
                title={ele.title}
                subTitle={ele.subTitle}
                icon={<AntDesign name="arrowright" color={'#27D4FA'} size={20} />}
                titleColor={Colors.white}
                subTitleColor={Colors.mocksSubTitleColor}
                onPress={() => setModalVisible(true)}
              />
            </View>
          ))}
        </View>
      </ScrollView>

      <TermsAndConditions setModalVisible={setModalVisible} modalVisible={modalVisible} />
    </View>
  );
};

export default NEOInsights;

const styles = StyleSheet.create({
  button: {
    height: 42,
    borderRadius: 12,
    backgroundColor: Colors.CardBackgroundColor,
    paddingLeft: 22,
    paddingRight: 22,
    alignItems: 'center',
    justifyContent: 'center',
    margin: 10,
    marginTop: 0,
    marginLeft: 0,
    borderWidth: 1,
    borderColor: Colors.CardBackgroundColor,
  },
  activeButton: {
    borderColor: Colors.buttonTextColor,
  },
  buttonText: {
    color: Colors.streakTextColor,
  },
  activeButtonText: {
    color: Colors.buttonTextColor,
  },
});
