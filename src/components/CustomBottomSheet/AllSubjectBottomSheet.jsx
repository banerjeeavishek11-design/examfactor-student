import React from 'react';
import { View, Modal, StyleSheet, TouchableOpacity, Text, Dimensions } from 'react-native';
import { Colors } from '../../theme/Variables';
import { useTheme } from '../../hooks';
import AntDesign from 'react-native-vector-icons/AntDesign';
import { ScrollView } from 'react-native-gesture-handler';

const deviceHeight = Dimensions.get('window').height;
const bottomSheetHeight = deviceHeight * 0.5;

const AllSubjectBottomSheet = (props) => {
  const {
    setAllSubjectBottomSheetVisible,
    allSubjectBottomSheetVisible,
    productInfo,
    getAssessmentsAsPerSubject,
  } = props;
  const { Layout, Fonts } = useTheme();
  const isTablet = Dimensions.get('window').width >= 600;
  const handleSlideDown = () => {
    setAllSubjectBottomSheetVisible(false);
  };

  const subjectArray = productInfo?.linkedAssessment?.map((ele) => ele.subjects);
  const uniqueArrays = new Set(subjectArray?.map(JSON.stringify));
  const allUniqueArray = Array.from(uniqueArrays, JSON.parse);

  const subjectObjects = allUniqueArray?.map((subject, index) => ({
    id: index,
    name: subject[0],
  }));

  const allSubjectsObject = {
    id: subjectObjects.length,
    name: 'All Subjects',
  };
  const allSubjectObjects = [allSubjectsObject, ...subjectObjects];

  const subjectMapping = {
    GT: 'GENERAL TEST',
  };
  const simplifySubjectName = (fullName) => {
    if (fullName) {
      const words = fullName.split('_');
      const lastPart = words[words.length - 1];
      const simplifiedName = subjectMapping[lastPart] || lastPart;
      return simplifiedName.charAt(0).toUpperCase() + simplifiedName.slice(1);
    } else {
      return 'Unknown Subject';
    }
  };

  const simplifiedSubjectObjects = allSubjectObjects.map((subject) => ({
    id: subject.id,
    name: simplifySubjectName(subject.name),
  }));

  return (
    <View style={styles.container}>
      <Modal visible={allSubjectBottomSheetVisible} animationType="slide" transparent={true}>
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
            <View style={styles.center}>
              <TouchableOpacity style={styles.slideIndicator} onPress={handleSlideDown}>
                <AntDesign name="minus" size={24} color="#2F2B3A" />
              </TouchableOpacity>
            </View>
            <ScrollView
              contentContainerStyle={[
                styles.scrollContentContainer,
                { flexGrow: 1, paddingBottom: '10%' },
              ]}
              showsVerticalScrollIndicator={false}
            >
              {simplifiedSubjectObjects?.map((ele, i) => (
                <TouchableOpacity
                  key={i}
                  style={[
                    Layout.fullWidth,
                    Layout.autoHeight,
                    Layout.paddingForCard,
                    {
                      backgroundColor: Colors.coinScreenCardColor,
                      marginTop: '5%',
                      borderRadius: 14,
                    },
                  ]}
                  onPress={() => getAssessmentsAsPerSubject(ele.name)}
                >
                  <Text
                    style={[Fonts.fontSizeTiny, Fonts.fontWeightSmall, { color: Colors.white }]}
                  >
                    {ele.name}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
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
    backgroundColor: 'rgba(0, 0, 0, 0.9)',
  },
  bottomSheetContent: {
    height: bottomSheetHeight,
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
    borderBottomColor: Colors.textGray,
  },
  button: {
    backgroundColor: Colors.buttonBackgroundColor,
    padding: 10,
    paddingTop: 11,
    borderRadius: 9,
    alignItems: 'center',
  },
});

export default AllSubjectBottomSheet;
