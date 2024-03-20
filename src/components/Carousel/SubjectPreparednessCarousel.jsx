import {
  View,
  Dimensions,
  ActivityIndicator,
  StyleSheet,
  FlatList,
} from 'react-native';
import React from 'react';
import SubjectPreparednessCard from '../Card/SubjectPreparednessCard';
import Carousel, { Pagination } from 'react-native-snap-carousel';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { subjectPreparednessList } from '../../services/subjectPreparednessService';
import { useSelector } from 'react-redux';
import { useTheme } from '../../hooks';
import { useIsFocused } from '@react-navigation/native';
import { notifyMessage } from '../../utils/error-toast-API';

// const SLIDER_WIDTH = Dimensions.get("window").width;
// const ITEM_WIDTH = Math.round(SLIDER_WIDTH);
const { width } = Dimensions.get('window');
const ITEM_LENGTH = width * 0.92;



const SubjectPreparednessCarousel = ({ refresh, setSelectedSubjectCode }) => {
  // const isFocused = useIsFocused();
  const [subjectData, setSubjectData] = React.useState([]);
  const [loader, setLoader] = React.useState(true);
  const [selectedIndex, setSelectedIndex] = React.useState(0);
  const isCarousel = React.useRef(null);
  const selectedGoals = useSelector(
    (state) => state.myGoalData.chooseMyGoalDataContainer
  );

  const { Layout } = useTheme();

  React.useEffect(() => {
    getSubjectPreparednessList();
  }, []);

  React.useEffect(() => {
    if (refresh) getSubjectPreparednessList();
  }, [refresh]);

  React.useEffect(() => {
    // setSelectedSubjectCode(selectedGoals[0]?.exams[0]?.subjects[selectedIndex]?.subjectId)
  }, [selectedIndex]);

  const getSubjectPreparednessList = async () => {
    setLoader(true);
    const accessToken = await AsyncStorage.getItem('accessToken');
    try {
      const res = await subjectPreparednessList(accessToken);
      const modData = addDisplaySeq(res.data);
      modData.sort((a, b) => a.displaySequence - b.displaySequence);
      setSubjectData(modData);
      setLoader(false);
    } catch (error) {
      console.log('Subject prepare list error', error);
      if (error?.response?.status === 401 || error.code === 'invalid_grant') {
        navigation.reset({
          index: 0,
          routes: [{ name: 'Login' }],
        });
        AsyncStorage.removeItem('accessToken');
        setLoader(false);
        notifyMessage('Login required');
      } else {
        notifyMessage('Something went wrong while fetching subject progress');
      }
    }
  };

  const addDisplaySeq = (data) => {
    const temp = [...data];
    const subjects = selectedGoals[0].exams[0].subjects;
    for (let i = 0; i < subjects.length; i++) {
      for (let j = 0; j < temp.length; j++) {
        if (temp[j].subjectCode === subjects[i].subjectId) {
          temp[j].displaySequence = subjects[i].displaySequence;
        }
      }
    }
    return temp;
  };

  


  return (
    <View>
      {/* {loader ? (
        <View
          style={{
            height: 300,
            width: '92%',
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <ActivityIndicator />
        </View>
      ) : ( */}
        <View style={styles.container}>
          <FlatList
            data={subjectData}
            renderItem={({ item, index }) => {
              return (
                <View
                  key={index}
                  style={{
                    width: ITEM_LENGTH,
                    justifyContent: 'center',
                    alignItems: 'center',
                  }}
                >
                  <SubjectPreparednessCard />
                </View>
              );
            }}
            horizontal
            showsHorizontalScrollIndicator={false}
            keyExtractor={(item, i) => `${i}-${Math.random()}`}
            pagingEnabled
            onMomentumScrollEnd={(event) => {
              const newIndex = Math.round(
                event.nativeEvent.contentOffset.x / ITEM_LENGTH
              );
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
            {subjectData.map((item, index) => {
              return (
                <View
                  key={index}
                  style={{
                    marginTop: 10,
                    width: selectedIndex == index ? 20 : 8,
                    height: selectedIndex == index ? 10 : 8,
                    borderRadius: selectedIndex == index ? 5 : 4,
                    backgroundColor:
                      selectedIndex == index ? '#FFFFFF' : 'gray',
                    marginLeft: 5,
                  }}
                ></View>
              );
            })}
          </View>
        </View>
      {/* )} */}
    </View>
  );
};

export default SubjectPreparednessCarousel;

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  pagination: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: '5%',
    marginBottom: '10%',
  },
});
