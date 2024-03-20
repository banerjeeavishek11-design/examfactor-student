import React, { useEffect, useState } from 'react';
import {
  View,
  Button,
  Modal,
  StyleSheet,
  TouchableOpacity,
  Text,
  Image,
} from 'react-native';
import { Colors } from '../../theme/Variables';
import { useTheme } from '../../hooks';
import AntDesign from 'react-native-vector-icons/AntDesign';
import { ScrollView } from 'react-native-gesture-handler';
import Ionicons from 'react-native-vector-icons/Ionicons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getbookMarkedQuestionsListAfterSearch } from '../../services/filterChapterService';
import { notifyMessage } from '../../utils/error-toast-API';

const BookmarkQuestionsFilterBottomsheet = (props) => {
  const {
    setBookmarkQuestionsFilterBottomsheetVisible,
    bookmarkQuestionsFilterBottomsheetVisible,
    allChapterWithTopics,
    getBookmarkQuestionsAfterFilter,
    setChapTopicList,
    setSelectedItem,
    selectedItem
  } = props;
  const { Layout, Images, Fonts } = useTheme();

  const chapters = [
    {
      id: 1,
      topic: "Introduction to Electric Feild",
      subtopics: [
        { id: 1, sub: "Lorem ipsum dolor sit amet." },
        { id: 2, sub: "Lorem ipsum dolor sit." },
        { id: 3, sub: "Lorem ipsum dolor sit amet." },
        { id: 4, sub: "Lorem, ipsum dolor." },
        { id: 5, sub: "Lorem ipsum dolor sit." },
      ],
    },
    {
      id: 2,
      topic: "T2: Electric Feild",
      subtopics: [
        { id: 1, sub: "Lorem ipsum dolor sit amet." },
        { id: 2, sub: "Lorem ipsum dolor sit." },
        { id: 3, sub: "Lorem ipsum dolor sit amet." },
        { id: 4, sub: "Lorem, ipsum dolor." },
        { id: 5, sub: "Lorem ipsum dolor sit." },
      ],
    },
    {
      id: 3,
      topic: "Magnetic feild",
      subtopics: [
        { id: 1, sub: "Lorem ipsum dolor sit amet." },
        { id: 2, sub: "Lorem ipsum dolor sit." },
        { id: 3, sub: "Lorem ipsum dolor sit amet." },
        { id: 4, sub: "Lorem, ipsum dolor." },
        { id: 5, sub: "Lorem ipsum dolor sit." },
      ],
    },
  ];



  const handleSlideDown = () => {
    setBookmarkQuestionsFilterBottomsheetVisible(false);
  };

  const handleToggle = (chapterCode, topicCode) => {
    if (selectedItem.includes(topicCode)) {
      setSelectedItem((prev) => prev.filter((e) => e !== topicCode));
      setChapTopicList((prev) =>
        prev.filter((e) => e !== `${chapterCode}:${topicCode}`)
      );
    } else {
      setSelectedItem((prev) => [...prev, topicCode]);
      setChapTopicList((prev) => [...prev, `${chapterCode}:${topicCode}`]);
    }
  };


  const handleSearch = async () => {
    getBookmarkQuestionsAfterFilter();
  };

  return (
    <View style={styles.container}>
      <Modal
        visible={bookmarkQuestionsFilterBottomsheetVisible}
        animationType='slide'
        transparent={true}
      >
        <View style={styles.modalContainer}>
          <View
            style={[
              styles.bottomSheetContent,
              Layout.paddingForCard,
              {
                backgroundColor: Colors.bottomTabBackgroundColor,
                paddingBottom: '10%',
              },
            ]}
          >
            <TouchableOpacity
              onPress={handleSlideDown}
              style={{ position: 'absolute', top: -35, left: '98%' }}
            >
              <AntDesign name='close' size={24} color='gray' />
            </TouchableOpacity>
            <View style={styles.center}>
              <TouchableOpacity
                style={styles.slideIndicator}
                onPress={handleSlideDown}
              >
                <AntDesign name='minus' size={24} color='#2F2B3A' />
              </TouchableOpacity>
            </View>
            <View style={{ marginTop: '5%' }}>
              <Text
                style={[
                  Fonts.fontSizeRegular,
                  Fonts.fontWeightLarge,
                  { color: Colors.white },
                ]}
              >
                Filter by Chapter / Topic
              </Text>
            </View>
            <ScrollView showsVerticalScrollIndicator={false}>
              <View>
                {chapters?.map((item) => {
                  return (
                    <View
                      key={item.chapterCode}
                      style={[
                        Layout.fullWidth,
                        Layout.paddingForCard,
                        Layout.autoHeight,
                        {
                          backgroundColor: Colors.CardBackgroundColor,
                          borderRadius: 14,
                          marginTop: '5%',
                        },
                      ]}
                    >
                      <Text
                        style={[
                          Fonts.fontSizeTiny,
                          Fonts.fontWeightLarge,
                          { color: Colors.white },
                        ]}
                      >
                        {item?.topic}
                      </Text>
                      {item.subtopics.map((topic) => (
                        <View
                          key={topic.topicCode}
                          style={[
                            Layout.row,
                            Layout.alignItemsCenter,
                            Layout.justifyContentBetween,
                            { width: '100%' },
                          ]}
                        >
                          <View style={{ width: '90%' }}>
                            <Text
                              style={[
                                Fonts.fontSizeSmall,
                                Fonts.fontWeightSmall,
                                { color: Colors.streakTextColor },
                              ]}
                            >
                              {topic?.sub}
                            </Text>
                          </View>

                          <TouchableOpacity
                            onPress={() =>
                              handleToggle(item.chapterCode, topic.topicCode)
                            }
                            activeOpacity={0.8}
                          >
                            <View
                              style={[
                                styles.checkbox,
                                selectedItem.includes(topic.topicCode) &&
                                  styles.checked,
                              ]}
                            >
                              {selectedItem.includes(topic.topicCode) && (
                                <Ionicons
                                  name='checkmark-outline'
                                  size={18}
                                  color='white'
                                />
                              )}
                            </View>
                          </TouchableOpacity>
                        </View>
                      ))}
                    </View>
                  );
                })}
              </View>
            </ScrollView>
            <View style={[styles.buttonContainer]}>
              <TouchableOpacity
                style={[styles.button]}
                onPress={() =>
                  setBookmarkQuestionsFilterBottomsheetVisible(false)
                }
              >
                <Text
                  style={[
                    Fonts.fontSizeTiny,
                    Fonts.fontWeightLarge,
                    { color: Colors.buttonBackgroundColor },
                  ]}
                >
                  Cancel
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.searchButton}
                onPress={handleSearch}
              >
                <Text
                  style={[
                    Fonts.fontSizeTiny,
                    Fonts.fontWeightLarge,
                    { color: Colors.CardBackgroundColor },
                  ]}
                >
                  Search
                </Text>
              </TouchableOpacity>
            </View>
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
    alignItems: 'flex-end',
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0, 0, 0, 0.9)',
  },
  bottomSheetContent: {
    height: 500,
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
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 4,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.white,
    marginTop: 10,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 15,
  },
  button: {
    flex: 1,
    padding: 15,
    alignItems: 'center',
    borderRadius: 10,
    backgroundColor: Colors.CardBackgroundColor,
    marginRight: 3,
  },
  searchButton: {
    flex: 1,
    padding: 15,
    alignItems: 'center',
    borderRadius: 10,
    backgroundColor: Colors.buttonBackgroundColor,
    marginLeft: 3,
  },
});

export default BookmarkQuestionsFilterBottomsheet;
