import React, { useState, useRef, useEffect } from 'react';
import { View, Button, Modal, StyleSheet, TouchableOpacity, Text, Image } from 'react-native';
import { Colors } from '../../theme/Variables';
import { useTheme } from '../../hooks';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Feather from 'react-native-vector-icons/Feather';
import { TextInput } from 'react-native-gesture-handler';
import { useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { removeBookmarksQuestions } from '../../services/bookmarkService';
import { notifyMessage } from '../../utils/error-toast-API';

const RemoveBookmarkQuestionBottomSheet = (props) => {
  const {
    setOpenRemoveBookmarkQuestionBottomSheet,
    openRemoveBookmarkQuestionBottomSheet,
    bookmarkQuestionId,
    getBookmarkQuestions,
    setIsLoading,
  } = props;
  const navigation = useNavigation();
  const { Layout, Images, Fonts } = useTheme();

  const handleSlideDown = () => {
    setOpenRemoveBookmarkQuestionBottomSheet(false);
  };

  const removeBookmarkQuestion = async () => {
    setIsLoading(true);
    const accessToken = await AsyncStorage.getItem('accessToken');
    await removeBookmarksQuestions(accessToken, bookmarkQuestionId)
      .then((res) => {
        getBookmarkQuestions();
        setIsLoading(false);
        setOpenRemoveBookmarkQuestionBottomSheet(false);
      })
      .catch((error) => {
        setIsLoading(false);
        if (error.code === 'invalid_grant') {
          console.log('Bookmark Questions Error', error, error.code);
          navigation.reset({
            index: 0,
            routes: [{ name: 'Login' }],
          });
          AsyncStorage.removeItem('accessToken');
          notifyMessage('Login required');
        } else {
          notifyMessage('Something went wrong while remove Bookmark Questions');
        }
        console.log('errorFromFetchDetails', error);
      });
  };

  return (
    <View style={styles.container}>
      <Modal
        visible={openRemoveBookmarkQuestionBottomSheet}
        animationType="slide"
        transparent={true}
      >
        <View style={styles.modalContainer}>
          <View
            style={[
              styles.bottomSheetContent,
              Layout.paddingForCard,
              { backgroundColor: Colors.bottomTabBackgroundColor },
            ]}
          >
            <TouchableOpacity
              onPress={handleSlideDown}
              style={{ position: 'absolute', top: -35, left: '98%' }}
            >
              <AntDesign name="close" size={24} color="white" />
            </TouchableOpacity>
            <View style={styles.center}>
              <TouchableOpacity style={styles.slideIndicator} onPress={handleSlideDown}>
                <AntDesign name="minus" size={24} color="#2F2B3A" />
              </TouchableOpacity>
            </View>

            <TouchableOpacity
              style={[
                Layout.display,
                Layout.rowHCenter,
                {
                  backgroundColor: Colors.CardBackgroundColor,
                  borderRadius: 12,
                  marginTop: '5%',
                  height: 52,
                },
              ]}
              onPress={removeBookmarkQuestion}
            >
              <Feather
                name="bookmark"
                size={24}
                color={Colors.white}
                style={{ marginLeft: '3%' }}
              />
              <Text
                style={[
                  Fonts.fontSizeTiny,
                  Fonts.fontWeightTiny,
                  { color: Colors.white, marginLeft: '2%' },
                ]}
              >
                Remove From Bookmark
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0, 0, 0, 0.9)',
  },
  bottomSheetContent: {
    height: 130,
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
    borderTopWidth: 2,
    borderColor: Colors.textGray,
  },
  center: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  slideIndicator: {
    width: 88,
    height: 8,
    backgroundColor: '#2F2B3A',
    borderRadius: 20,
    alignSelf: 'center',
  },
  line: {
    position: 'absolute',
    top: '70%',
    left: 18,
    right: 18,
    borderBottomWidth: 1,
    borderBottomColor: 'white',
  },
  button: {
    backgroundColor: Colors.buttonBackgroundColor,
    padding: 10,
    paddingTop: 11,
    borderRadius: 15,
    alignItems: 'center',
  },
  textInputView: {
    borderBottomWidth: 1,
    width: 50,
    borderColor: Colors.white,
  },
});

export default RemoveBookmarkQuestionBottomSheet;
