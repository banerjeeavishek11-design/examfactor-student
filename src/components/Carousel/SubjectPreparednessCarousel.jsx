import { View, Dimensions, StyleSheet, FlatList } from 'react-native';
import React, { useState } from 'react';
import SubjectPreparednessCard from '../Card/SubjectPreparednessCard';
import { subjectPreparednessList } from '../../services/subjectPreparednessService';
import { useTheme } from '../../hooks';
import { notifyMessage } from '../../utils/error-toast-API';
import { MMKV } from 'react-native-mmkv';
import { ActivityIndicator } from 'react-native-paper';
import { moderateScale } from 'react-native-size-matters';

const storage = new MMKV();

// const SLIDER_WIDTH = Dimensions.get("window").width;
// const ITEM_WIDTH = Math.round(SLIDER_WIDTH);
const SEPARATOR_WIDTH = 3;
const { width } = Dimensions.get('window');
const ITEM_LENGTH = width * 0.92 - SEPARATOR_WIDTH;
const TAB_ITEM_LENGTH = width * 0.733;

const isTablet = Dimensions.get('window').width >= 600;

const SubjectPreparednessCarousel = ({ refresh, setSelectedSubjectCode }) => {
  const [subjectData, setSubjectData] = React.useState([]);
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [loader, setLoader] = React.useState(true);
  const [selectedIndex, setSelectedIndex] = React.useState(0);
  const [studentIdDetails, setSudentIdDetails] = useState(null);
  const { Layout } = useTheme();

  React.useEffect(() => {
    const showDetails = storage.getString('studentlogindetails');
    const subjectDetails = showDetails ? JSON.parse(showDetails) : null;
    setSudentIdDetails(subjectDetails);
    getSubjectPreparednessList(subjectDetails).catch(notifyMessage);
  }, []);

  React.useEffect(() => {
    if (refresh) getSubjectPreparednessList(studentIdDetails).catch(notifyMessage);
  }, [refresh]);

  const getSubjectPreparednessList = async (_subjectDetails) => {
    setLoader(true);
    try {
      const accessToken = storage.getString('access_token');
      const res = await subjectPreparednessList(accessToken, null, _subjectDetails?.gradeId);
      const modData = addDisplaySeq(res.data, _subjectDetails);
      modData.sort((a, b) => a.displaySeq - b.displaySeq);
      setSubjectData(modData);
      setLoader(false);
    } catch (error) {
      setLoader(false);
      notifyMessage('Something went wrong while fetching subject progress', error);
    }
  };

  const addDisplaySeq = (data, _subjectDetails) => {
    const temp = [...data];
    const subjects = _subjectDetails?.subjectList;
    if (!subjects) {
      return [];
    }
    for (let i = 0; i < subjects.length; i++) {
      for (let j = 0; j < temp.length; j++) {
        if (temp[j].subjectCode === subjects[i].subjectId) {
          temp[j].displaySeq = subjects[i].displaySeq;
          temp[j].subject = subjects[i].name;
          temp[j].subjectWiseSubTopicInfos = null; // junk data made garbage collected
          temp[j].chaptersStatusInfo = null; // junk data made garbage collected
        }
      }
    }
    return temp;
  };
  const renderSeparator = () => {
    return <View style={{ width: isTablet ? moderateScale(4) : SEPARATOR_WIDTH }} />;
  };
  return (
    <View>
      {loader ? (
        <View
          style={{
            height: 300,
            width: '90%',
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <ActivityIndicator />
        </View>
      ) : (
        <View style={styles.container}>
          <FlatList
            data={subjectData}
            renderItem={({ item, index }) => {
              return (
                <View
                  key={index}
                  style={{
                    width: isTablet ? TAB_ITEM_LENGTH : ITEM_LENGTH,
                    justifyContent: 'center',
                    alignItems: 'center',
                  }}
                >
                  <SubjectPreparednessCard item={item} />
                </View>
              );
            }}
            horizontal
            showsHorizontalScrollIndicator={false}
            keyExtractor={(item, i) => `${i}-${Math.random()}`}
            pagingEnabled
            ItemSeparatorComponent={renderSeparator}
            onMomentumScrollEnd={(event) => {
              const newIndex = isTablet
                ? Math.round(event.nativeEvent.contentOffset.x / TAB_ITEM_LENGTH)
                : Math.round(event.nativeEvent.contentOffset.x / ITEM_LENGTH);
              setSelectedIndex(newIndex);
              setSelectedSubjectCode(subjectData[newIndex]?.subjectCode);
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
      )}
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
    marginTop: isTablet ? moderateScale(8) : 8,
    marginBottom: isTablet ? '5%' : 0,
  },
});
