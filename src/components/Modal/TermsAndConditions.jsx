import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Animated, Dimensions } from 'react-native';
import Modal from 'react-native-modal';
import { Colors } from '../../theme/Variables';
import { useTheme } from '../../hooks';
import { ScrollView } from 'react-native-gesture-handler';
import AntDesign from 'react-native-vector-icons/AntDesign';

const TermsAndConditions = (props) => {
  const { Images, Layout, Fonts } = useTheme();
  const { setModalVisible, modalVisible } = props;
  const translateY = new Animated.Value(0);
  const { height: windowHeight } = Dimensions.get('window');

  const closeModal = () => {
    Animated.timing(translateY, {
      toValue: windowHeight,
      duration: 300,
      useNativeDriver: true,
    }).start(() => {
      setModalVisible(false);
      translateY.setValue(0);
    });
  };

  return (
    <Modal isVisible={modalVisible} onBackdropPress={closeModal} style={styles.modalContainer}>
      <Animated.View style={[styles.modalContent,]}>
        <View style={[Layout.display, Layout.row, Layout.justifyContentBetween, Layout.alignItemsCenter, Layout.paddingForFullScreen, { borderTopWidth: 1, borderTopColor: Colors.white, height: 56 }]}>
          <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightTiny, { color: Colors.white }]}>Terms & Conditions</Text>
          <TouchableOpacity onPress={() => setModalVisible(false)}>
            <AntDesign name="close" size={28} style={{ color: Colors.white }} />
          </TouchableOpacity>
        </View>
        <ScrollView contentContainerStyle={styles.scrollContentContainer} showsVerticalScrollIndicator={false}>
          <View style={Layout.paddingForFullScreen}>
            <Text style={[Fonts.fontSizeLarge, Fonts.fontWeightLarge, { color: Colors.textGray800 }]}>Terms and Conditions</Text>
            <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightLarge, { color: Colors.textGray800 }]}>Terms and Conditions
            >
              Terms and Conditions (“Terms and Conditions”) set out the terms and conditions for use
              of https://unacademy.com/ (the “Site”), the mobile application(s) (the “Application”)
              and any features, subdomains, content (except as specified hereunder), functionality,
              products, services (including the Services), media, applications, or solutions offered
              on or through the Site and/or the Application and/or through any modes, medium,
              platform or format, including through Secure Digital (‘SD’) cards, tablets or other
              storage/transmitting device (hereinafter collectively referred to as the “Platform”/
              “Unacademy Platform”). Content Provider Content (as defined under the ‘Intellectual
              Property’ section below) on the Platform (referred to as “Content Providers”) and
              users who access the Platform to learn a subject or a skill (referred to as
              “Learners”) or users who access the Platform otherwise (collectively referred to as
              “you”, “your”, or “User(s)”). These Terms and Conditions along with the Privacy
              Policy, Refund Policy, Cookies Policy, Accessibility Statement, the User Guidelines
              and any other terms and conditions, rules, policies or guidelines included in these
              Terms and Conditions or Privacy Policy by reference and/or as updated on the Platform
              or otherwise communicated to you from time to time (including terms and conditions of
              other third party platforms that may be used or accessed for gaining access to the
              Platform or using the Services on the Platform (collectively referred to as the
              “Platform Term(s)”), defines the relationship between you and Unacademy, and they
              shall govern your use of the Platform and the Services (defined below) offered
              therein. Your access to the Platform is subject to your acceptance of the Platform
              Terms and such acceptance of the Platform Terms forms a legally binding agreement
              between you and Unacademy (“Agreement”). Hence, please take your time to read the
              Platform Terms in their entirety.
            </Text>
            <Text style={[Fonts.fontSizeLarge, Fonts.fontWeightLarge, { color: Colors.textGray800, marginTop: '6%' }]}>Content Provider Content</Text>
            <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightLarge, { color: Colors.textGray800 }]}>It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters, as opposed to using 'Content here, content here', making it look like readable English. Many desktop publishing packages and web page editors now use Lorem Ipsum as their default model text, and a search for 'lorem ipsum' will uncover many web sites still in their infancy. Various versions have evolved over the years, sometimes by accident, sometimes on purpose (injected humour and the like).</Text>
          </View>
        </ScrollView>
      </Animated.View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalContainer: {
    margin: 0,
    justifyContent: 'flex-end',
  },
  modalContent: {
    flex: 1,
    backgroundColor: Colors.bottomTabBackgroundColor,
  },
  scrollContentContainer: {
    flexGrow: 1,
    paddingBottom: '10%',
    backgroundColor: Colors.white
  },
});

export default TermsAndConditions;
