import React from 'react';
import { View, Modal, StyleSheet, TouchableOpacity, Text, Dimensions } from 'react-native';
import { Colors } from '../../theme/Variables';
import { useTheme } from '../../hooks';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Feather from 'react-native-vector-icons/Feather';
import { useNavigation } from '@react-navigation/native';
import { removeBookmarksQuestions } from '../../services/bookmarkService';
import { notifyMessage } from '../../utils/error-toast-API';
import { MMKV } from 'react-native-mmkv';
import { moderateScale } from 'react-native-size-matters';

const storage = new MMKV();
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
  const isTablet = Dimensions.get('window').width >= 600;

  const handleSlideDown = () => {
    setOpenRemoveBookmarkQuestionBottomSheet(false);
  };

  const removeBookmarkQuestion = async () => {
    setIsLoading(true);
    const accessToken = storage.getString('access_token');
    await removeBookmarksQuestions(accessToken, bookmarkQuestionId)
      .then(() => {
        getBookmarkQuestions();
        setIsLoading(false);
        setOpenRemoveBookmarkQuestionBottomSheet(false);
      })
      .catch((error) => {
        setIsLoading(false);
        if (error.code === 'invalid_grant') {
          navigation.reset({
            index: 0,
            routes: [{ name: 'Login' }],
          });
          notifyMessage('Login required');
        } else {
          notifyMessage('Something went wrong while remove Bookmark Questions');
        }
      });
  };

  return (
    <View style={styles.container}>
      <Modal
        visible={openRemoveBookmarkQuestionBottomSheet}
        animationType="slide"
        transparent={true}
      >
        <View style={isTablet ? styles.modalTabContainer : styles.modalContainer}>
          <View
            style={[
              styles.bottomSheetContent,
              isTablet && {
                height: 'auto',
                width: '50%',
                alignSelf: 'center',
                justifyContent: 'center',
                borderBottomEndRadius: 10,
                borderBottomStartRadius: 10,
              },
              Layout.paddingForCard,
              { backgroundColor: Colors.bottomTabBackgroundColor },
            ]}
          >
            <TouchableOpacity
              onPress={handleSlideDown}
              style={{
                position: 'absolute',
                top: isTablet ? -30 : -35,
                left: isTablet ? '112%' : '98%',
              }}
            >
              <AntDesign name="close" size={24} color="white" />
            </TouchableOpacity>
            <View
              style={[
                styles.center,
                {
                  justifyContent: isTablet ? 'flex-start' : 'center',
                  top: isTablet ? -40 : 0,
                },
              ]}
            >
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
                  marginTop: isTablet ? moderateScale(1) : '5%',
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
  modalTabContainer: {
    flex: 1,
    justifyContent: 'center',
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
