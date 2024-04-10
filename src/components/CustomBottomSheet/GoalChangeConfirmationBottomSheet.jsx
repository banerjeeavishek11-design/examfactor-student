import {
  StyleSheet,
  Text,
  View,
  Modal,
  Pressable,
  ActivityIndicator,
  BackHandler,
} from 'react-native';
import React, { useState } from 'react';
import { Colors } from '../../theme/Variables';
import { useTheme } from '../../hooks';
import { useNavigation } from '@react-navigation/native';

const GoalChangeConfirmationBottomSheet = (props) => {
  const { Layout, Images, Fonts } = useTheme();
  const [isLoading, setIsLoading] = useState(false);
  const navigation = useNavigation();
  const {
    SetExitFromExamConfirmationBottomSheetVisible,
    exitFromExamConfirmationBottomSheetVisible,
    productId,
  } = props;

  const cancelExit = () => {
    SetExitFromExamConfirmationBottomSheetVisible(false);
  };

  const exitExam = () => {
    SetExitFromExamConfirmationBottomSheetVisible(false);
    navigation.goBack();
  };

  return (
    <View style={{}}>
      <Modal
        animationType="slide"
        transparent={true}
        visible={exitFromExamConfirmationBottomSheetVisible}
        style={{ zIndex: 5, backgroundColor: 'red' }}
        backdropOpacity={0.5}
      >
        <View style={styles.centeredView}>
          <View style={styles.modalView}>
            <Text style={styles.modalText}>Are you sure to exit the exam?</Text>
            <View style={[Layout.rowHCenter]}>
              <Pressable
                style={[
                  styles.button,
                  styles.buttonClose,
                  { backgroundColor: Colors.CardBackgroundColor },
                ]}
                onPress={cancelExit}
              >
                <Text style={[styles.textStyle, { color: Colors.buttonBorderColor }]}>NO</Text>
              </Pressable>
              <Pressable
                style={[
                  styles.button,
                  styles.buttonClose,
                  { backgroundColor: Colors.buttonBorderColor },
                ]}
                onPress={exitExam}
              >
                <Text style={[styles.textStyle, { color: 'black' }]}>YES</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default GoalChangeConfirmationBottomSheet;

const styles = StyleSheet.create({
  centeredView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 42,
  },
  modalView: {
    width: '92%',
    backgroundColor: 'rgba(0, 0, 0, 1)',
    borderRadius: 20,
    padding: 30,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
    borderWidth: 1,
    borderColor: Colors.buttonBorderColor,
  },
  button: {
    borderRadius: 10,
    height: 40,
    width: 70,
    justifyContent: 'center',
    elevation: 2,
    margin: 6,
  },
  buttonOpen: {
    backgroundColor: '#F194FF',
  },
  buttonClose: {
    backgroundColor: '#2196F3',
  },
  textStyle: {
    color: 'white',
    fontWeight: 'bold',
    textAlign: 'center',
  },
  modalText: {
    marginBottom: 15,
    textAlign: 'center',
    color: 'white',
    fontSize: 18,
    fontWeight: '700',
  },
});
