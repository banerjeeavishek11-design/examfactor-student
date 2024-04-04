import { StyleSheet, Text, View, Image, ActivityIndicator } from 'react-native';
import { TouchableOpacity } from 'react-native-gesture-handler';
import React, { useState, useEffect } from 'react';
import { Colors, Opacity } from '../../theme/Variables';
import { useTheme } from '../../hooks';
import { useNavigation } from '@react-navigation/native';
import { ScrollView } from 'react-native-gesture-handler';
import { Divider } from 'react-native-paper';
import {
  EditProfileDetailsBottomSheet,
  EditAcademicDetailsBottomSheet,
} from '../../components';
import { launchImageLibrary } from 'react-native-image-picker';
import { useRoute } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import moment from 'moment';
import {
  getMyProfile,
  uploadProfilePic,
} from '../../services/myProfileService';
import { showProfileDetails } from '../../store/profileDetails';
import { useDispatch } from 'react-redux';
import { userActivity } from '../../utils/userActivity';
import { notifyMessage } from '../../utils/error-toast-API';
import RNFS from 'react-native-fs';
import Toast from 'react-native-toast-message';
import { isPhoneNumber } from '../../utils/utility-methods';

const ProfileDetails = () => {
  const { Layout, Images, Fonts } = useTheme();
  const getImage = Images.profile.adduserImage;
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const route = useRoute();
  const phoneNumber = '931-356-2823';
  // const { profile } = route.params;

  const [editProfileDetailsBottomSheet, setEditProfileDetailsBottomSheet] =
    useState(false);
  const [editAcademicDetailsBottomSheet, setEditAcademicDetailsBottomSheet] =
    useState(false);

  const [loading, setLoading] = useState(false);
  const [profile, setprofile] = useState();
  const [isLoading, setIsLoading] = useState(false);
  const [studentId, setStudentId] = useState(null);

  const goToProfileScreen = () => {
    navigation.goBack();
  };

  useEffect(() => {
    // getMyProfileDetails();
    // const tabPath = `/post-login/HomeTab/ProfileDetails/`;
    // userActivity(tabPath);
  }, []);

  // useEffect(() => {
  //   const fetchData = async () => {
  //     const id = await AsyncStorage.getItem("studentId");
  //     setStudentId(id);
  //   };
  //   fetchData();
  // }, []);

  useEffect(() => {
    const fetchData = async () => {
      const id = await AsyncStorage.getItem('studentId');
      setStudentId(id);
    };

    // fetchData();
  }, []);

  const imagePicker = async () => {
    let options = {
      storageOptions: {
        path: 'image',
      },
    };
    const response = await launchImageLibrary(options);
    console.log('response', response);
    if (response && response.assets && response.assets.length > 0) {
      upload(
        response.assets[0].uri,
        response.assets[0].fileName,
        response.assets[0].type
      );
    }
  };
  const MAX_UPLOAD_SIZE = 2 * 1024 * 1024;
  const upload = async (imageUri, fileName, imageType) => {
    try {
      const accessToken = await AsyncStorage.getItem('accessToken');
      const doesExit = await RNFS.exists(imageUri);
      if (doesExit) {
        const response = await fetch(imageUri);
        const blob = await response.blob();
        if (blob.size > MAX_UPLOAD_SIZE) {
          Toast.show({
            type: 'error',
            text1: 'File Size Exceeded',
            text2: `The selected file exceeds the maximum allowed size of 2 MB`,
            position: 'bottom',
          });
          return;
        }
        const formData = new FormData();
        formData.append('file', {
          uri: imageUri,
          name: fileName,
          type: imageType,
        });
        const uploadResponse = await uploadProfilePic(accessToken, formData);
        getMyProfileDetails();
      } else {
        Toast.show({
          type: 'error',
          text1: 'File Does not exists',
          position: 'bottom',
        });
      }
    } catch (error) {
      console.error('server error', error);
    }
  };

  const getMyProfileDetails = async () => {
    setLoading(true);
    setIsLoading(true);
    const accessToken = await AsyncStorage.getItem('accessToken');
    getMyProfile(accessToken)
      .then((res) => {
        setprofile(res.data);
        console.log('profile detail', res.data);
        dispatch(showProfileDetails(res.data));
        AsyncStorage.setItem('userProfileData', JSON.stringify(res.data));
      })
      .catch((error) => {
        console.log('errorfromprofile', error);
        if (error.code === 'invalid_grant') {
          navigation.reset({
            index: 0,
            routes: [{ name: 'Login' }],
          });
          AsyncStorage.removeItem('accessToken');
          notifyMessage('Login required');
          e;
        } else {
          notifyMessage('Something went wrong while fetching profile details');
        }
      })
      .finally(() => {
        setLoading(false);
        setIsLoading(false);
      });
  };

  const formattedDate = profile?.dob
    ? moment(profile.dob).format('DD-MM-YYYY')
    : '--';

  const openEditModal = () => {
    setEditProfileDetailsBottomSheet(true);
  };

  const maskEmail = (email) => {
    // Split the email address into local and domain parts
    const [localPart, domainPart] = email.split('@');

    // Keep the first and last characters of the local part
    const maskedLocalPart =
      localPart.length > 2
        ? localPart[0] + '*'.repeat(localPart.length - 2) + localPart.slice(-1)
        : localPart;

    // Combine the masked local part and the domain part
    return `${maskedLocalPart}@${domainPart}`;
  };

  const handleCallPress = () => {
    const phoneNumberWithPrefix = `tel:${phoneNumber}`;
    Linking.openURL(phoneNumberWithPrefix)
      .then((result) => {
        console.log('Opened phone dialer successfully:', result);
      })
      .catch((error) => {
        console.log('Error opening phone dialer:', error);
      });
  };

  const encryptNumber = (phoneNumber) => {
    // Check if the phone number is valid and has more than one digit
    if (phoneNumber && phoneNumber.length > 2) {
      const firstDigit = phoneNumber.charAt(0);
      const encryptedDigits = '*'.repeat(phoneNumber.length - 3);
      const lastTwoDigits = phoneNumber.slice(-2);
      return `${firstDigit}${encryptedDigits}${lastTwoDigits}`;
    }
    return phoneNumber; // Return original number if it's not valid or has only one digit
  };

  return (
    <View style={[Layout.container]}>
      {/* {loading ? (
        <View style={styles.loader}>
          <ActivityIndicator size="large" color="green" />
        </View>
      ) : ( */}
      <ScrollView>
        <View style={[Layout.paddingForFullScreen]}>
          <View
            style={[
              Layout.row,
              Layout.justifyContentBetween,
              Layout.alignItemsCenter,
              { display: 'flex' },
            ]}
          >
            <TouchableOpacity onPress={goToProfileScreen}>
              <View
                style={[
                  Layout.row,
                  Layout.alignItemsCenter,
                  { display: 'flex' },
                ]}
              >
                <Image
                  style={{ width: 7, height: 11, top: -1 }}
                  source={Images.header.backArrow}
                  resizeMode={'contain'}
                />
                <Text
                  style={[
                    Fonts.fontSizeExtraSmall,
                    Fonts.fontWeightLarge,
                    { color: Colors.streakTextColor, marginLeft: '6%' },
                  ]}
                >
                  Profile Details
                </Text>
              </View>
            </TouchableOpacity>
          </View>

          {/* <View style={[Layout.alignItemsCenter]}>
              <View
                style={[
                  {
                    width: 80,
                    height: 80,
                    backgroundColor: Colors.CardBackgroundColor,
                    borderRadius: 100,
                    alignItems: "center",
                  },
                ]}
              >
                {profile?.fileUrl ? (
                  <Image
                    style={[{ width: 80, height: 80, borderRadius: 100 }]}
                    source={{ uri: profile?.fileUrl }}
                    resizeMode={"cover"}
                  />
                ) : (
                  <Image
                    style={[{ width: 80, height: 80, borderRadius: 100 }]}
                    source={getImage}
                    resizeMode={"cover"}
                  />
                )}
              </View>
            </View> */}

          <View style={[Layout.alignItemsCenter]}>
            <View
              style={[
                {
                  width: 80,
                  height: 80,
                  backgroundColor: Colors.CardBackgroundColor,
                  borderRadius: 100,
                  alignItems: 'center',
                },
              ]}
            >
              {isLoading ? (
                // <ActivityIndicator size="large" color={Colors.LoaderColor} style={{}}/>
                <View
                  style={{
                    // height: 300,
                    marginTop: '35%',
                    width: '92%',
                    justifyContent: 'center',
                    alignItems: 'center',
                  }}
                >
                  <ActivityIndicator color={Colors.buttonBackgroundColor} />
                </View>
              ) : (
                <View>
                  {profile?.fileUrl ? (
                    <Image
                      style={[{ width: 80, height: 80, borderRadius: 100 }]}
                      source={{ uri: profile?.fileUrl }}
                      resizeMode="cover"
                    />
                  ) : (
                    <Image
                      style={[{ width: 80, height: 80, borderRadius: 100 }]}
                      source={getImage}
                      resizeMode="cover"
                    />
                  )}
                </View>
              )}
            </View>
          </View>

          <View style={[Layout.alignItemsCenter]}>
            <TouchableOpacity
              style={[
                Layout.alignItemsCenter,
                { width: '60%', marginTop: '2%' },
              ]}
              onPress={imagePicker}
            >
              <Text
                style={[
                  Fonts.fontSizeSmall,
                  Fonts.fontWeightLarge,
                  Layout.textAlignCenter,
                  { color: Colors.buttonTextColor },
                ]}
              >
                Add Image
              </Text>
            </TouchableOpacity>
          </View>

          {/* <View style={[Layout.alignItemsCenter]}>
                        <TouchableOpacity style={[Layout.alignItemsCenter, { width: '60%', marginTop: '2%' }]} onPress={() => setModalVisible(true)}>
                            <Text style={[Fonts.fontSizeExtraSmall, Fonts.fontWeightLarge, Layout.textAlignCenter, { color: Colors.buttonTextColor }]}>Add Image</Text>
                        </TouchableOpacity>
                    </View> */}
          {/* <Modal
                        visible={modalVisible}
                        animationType="slide"
                        transparent={true}
                    >
                        <View style={styles.modalContainer}>
                            <View style={[styles.bottomSheetContent, Layout.paddingForCard, { backgroundColor: Colors.bottomTabBackgroundColor, }]}>
                                <TouchableOpacity onPress={() => setModalVisible(flase)} style={{ position: 'absolute', left: "98%" }}>
                                    <AntDesign name="close" size={24} color="white" />
                                </TouchableOpacity>
                                <View style={styles.center}>
                                    <TouchableOpacity style={styles.slideIndicator} onPress={handleSlideDown}>
                                        <AntDesign name="minus" size={24} color="#2F2B3A" />
                                    </TouchableOpacity>
                                </View>
                                <View style={[Layout.row, Layout.justifyContentBetween, { marginTop: '10%' }]}>
                                    <Button icon="camera" mode="contained" onPress={() => imagePicker('camera')} style={{ width: '45%' }}>
                                        CAMERA
                                    </Button>
                                    <Button icon="camera" mode="contained" onPress={() => imagePicker('gallery')} style={{ width: '45%' }}>
                                        GALLARY
                                    </Button>
                                </View>
                                <Button mode="contained" onPress={() => setModalVisible(false)} style={{ width: '100%', backgroundColor: 'red', marginTop: '30%' }}>
                                    CANCEL
                                </Button>
                            </View>
                        </View>
                    </Modal> */}

          <View>
            <Text
              style={[
                Fonts.fontSizeTiny,
                Fonts.fontWeightLarge,
                {
                  color: Colors.white,
                  marginTop: '5%',
                  opacity: Opacity.opacity,
                },
              ]}
            >
              REGISTERED PHONE NUMBER
            </Text>
            <View
              style={[
                Layout.fullWidth,
                Layout.autoHeight,
                Layout.paddingForCard,
                {
                  backgroundColor: Colors.CardBackgroundColor,
                  // backgroundColor:'red',
                  borderRadius: 14,
                  marginTop: '5%',
                  height:50
                },
              ]}
            >
              <View
                style={[
                  Layout.display,
                  Layout.row,
                  Layout.justifyContentBetween,
                  Layout.alignItemsCenter,
                ]}
              >
                <Text
                  style={[
                    Fonts.fontSizeTiny,
                    Fonts.fontWeightSmall,
                    { color: Colors.white, opacity: Opacity.opacity },
                  ]}
                >
                  Phone number
                </Text>
                <Text
                  style={[
                    Fonts.fontSizeTiny,
                    Fonts.fontWeightSmall,
                    { color: Colors.white },
                  ]}
                >
                  +91 9876543210
                </Text>
                {/* {isPhoneNumber(studentId) ? (
                  <Text
                    style={[
                      Fonts.fontSizeTiny,
                      Fonts.fontWeightSmall,
                      { color: Colors.white },
                    ]}
                  >
                    +91 {studentId}
                  </Text>
                ) : (
                  <Text style={{ color: Colors.white }}>{'-'}</Text>
                )} */}
              </View>
            </View>
          </View>

          <View style={[Layout.rowHCenter, { width: '90%', marginTop: '3%' }]}>
            <Text
              style={[
                Fonts.fontSizeSmall,
                Fonts.fontWeightSmall,
                {
                  color: Colors.white,
                  opacity: Opacity.opacity,
                },
              ]}
            >
              To update your mobile number, please give a missed call to our
              customer support at{' '}
              <Text style={{ color: Colors.buttonBorderColor }}>
                +91 931-356-2823
              </Text>
            </Text>

            {/* <TouchableOpacity style={[]} onPress={handleCallPress}>
                <Text
                  style={[
                    { color: Colors.white,},
                  ]}
                >
                  +91-{phoneNumber}
                </Text>
              </TouchableOpacity> */}
          </View>

          {loading ? (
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
          ) : (
            <View>
              {/* <Text
                style={[
                  Fonts.fontSizeTiny,
                  Fonts.fontWeightLarge,
                  {
                    color: Colors.white,
                    marginTop: "3%",
                    opacity: Opacity.opacity,
                  },
                ]}
              >
                {profile?.fullName || "--"}
              </Text> */}

              {/* <Text
                style={[
                  Fonts.fontSizeTiny,
                  Fonts.fontWeightLarge,
                  {
                    color: Colors.streakTextColor,
                    marginTop: "2%",
                  },
                ]}
              >
                {profile?.email || "--"}
              </Text> */}

              <View>
                <View
                  style={[
                    Layout.display,
                    Layout.row,
                    Layout.justifyContentBetween,
                    Layout.alignItemsCenter,
                    { marginTop: '5%' },
                  ]}
                >
                  <Text
                    style={[
                      Fonts.fontSizeTiny,
                      Fonts.fontWeightLarge,
                      { color: Colors.white, opacity: Opacity.opacity },
                    ]}
                  >
                    PERSONAL{' '}
                  </Text>
                  <TouchableOpacity onPress={openEditModal}>
                    <Text
                      style={[
                        Fonts.fontWeightTiny,
                        Fonts.fontWeightLarge,
                        { color: Colors.buttonTextColor },
                      ]}
                    >
                      EDIT
                    </Text>
                  </TouchableOpacity>
                </View>
                <View
                  style={[
                    Layout.fullWidth,
                    Layout.paddingForCard,
                    Layout.autoHeight,
                    {
                      backgroundColor: Colors.CardBackgroundColor,
                      borderRadius: 14,
                      marginTop: '3%',
                    },
                  ]}
                >
                  <View
                    style={[
                      Layout.display,
                      Layout.row,
                      Layout.justifyContentBetween,
                      Layout.alignItemsCenter,
                    ]}
                  >
                    <Text
                      style={[
                        Fonts.fontSizeTiny,
                        Fonts.fontWeightSmall,
                        { color: Colors.white, opacity: Opacity.opacity },
                      ]}
                    >
                      Full Name
                    </Text>
                    <Text
                      style={[
                        Fonts.fontSizeTiny,
                        Fonts.fontWeightSmall,
                        { color: Colors.white },
                      ]}
                    >
                      {/* {profile?.fullName || '--'} */}
                      Viney Dua
                    </Text>
                  </View>
                  <Divider style={{ marginTop: '4%' }} />
                  <View
                    style={[
                      Layout.display,
                      Layout.row,
                      Layout.justifyContentBetween,
                      Layout.alignItemsCenter,
                      { marginTop: '4%' },
                    ]}
                  >
                    <Text
                      style={[
                        Fonts.fontSizeTiny,
                        Fonts.fontWeightSmall,
                        { color: Colors.white, opacity: Opacity.opacity },
                      ]}
                    >
                      User ID
                    </Text>
                    <Text
                      style={[
                        Fonts.fontSizeTiny,
                        Fonts.fontWeightSmall,
                        { color: Colors.white },
                      ]}
                    >
                      {/* {profile?.fullName || '--'} */}
                      viney.dua@davcps.com
                    </Text>
                  </View>
                  <Divider style={{ marginTop: '4%' }} />
                  <View
                    style={[
                      Layout.display,
                      Layout.row,
                      Layout.justifyContentBetween,
                      Layout.alignItemsCenter,
                      { marginTop: '4%' },
                    ]}
                  >
                    <Text
                      style={[
                        Fonts.fontSizeTiny,
                        Fonts.fontWeightSmall,
                        { color: Colors.white, opacity: Opacity.opacity },
                      ]}
                    >
                      DOB
                    </Text>
                    <Text
                      style={[
                        Fonts.fontSizeTiny,
                        Fonts.fontWeightSmall,
                        { color: Colors.white },
                      ]}
                    >
                      {/* {formattedDate || '--'} */}
                      18
                    </Text>
                  </View>
                  <Divider style={{ marginTop: '4%' }} />
                  
                  <View
                    style={[
                      Layout.display,
                      Layout.row,
                      Layout.justifyContentBetween,
                      Layout.alignItemsCenter,
                      { marginTop: '4%' },
                    ]}
                  >
                    <Text
                      style={[
                        Fonts.fontSizeTiny,
                        Fonts.fontWeightSmall,
                        { color: Colors.white, opacity: Opacity.opacity },
                      ]}
                    >
                      Gender
                    </Text>
                    <Text
                      style={[
                        Fonts.fontSizeTiny,
                        Fonts.fontWeightSmall,
                        { color: Colors.white },
                      ]}
                    >
                      {/* {profile?.gender || '--'} */}
                      Male
                    </Text>
                  </View>
                  <Divider style={{ marginTop: '4%' }} />
                  <View
                    style={[
                      Layout.display,
                      Layout.row,
                      Layout.justifyContentBetween,
                      Layout.alignItemsCenter,
                      { marginTop: '4%' },
                    ]}
                  >
                    <Text
                      style={[
                        Fonts.fontSizeTiny,
                        Fonts.fontWeightSmall,
                        { color: Colors.white, opacity: Opacity.opacity },
                      ]}
                    >
                      City
                    </Text>
                    <Text
                      style={[
                        Fonts.fontSizeTiny,
                        Fonts.fontWeightSmall,
                        { color: Colors.white },
                      ]}
                    >
                      {/* {profile?.city || '--'} */}
                      New Delhi
                    </Text>
                  </View>
                  <Divider style={{ marginTop: '4%' }} />
                  {/* <View
                    style={[
                      Layout.display,
                      Layout.rowHCenter,
                      Layout.justifyContentBetween,
                      { marginTop: '4%' },
                    ]}
                  >
                    <View style={{ width: '30%' }}>
                      <Text
                        style={[
                          Fonts.fontSizeTiny,
                          Fonts.fontWeightSmall,
                          { color: Colors.white, opacity: Opacity.opacity },
                        ]}
                      >
                        Email address
                      </Text>
                    </View>
                    <View style={{ width: '60%' }}>
                      <Text
                        style={[
                          Fonts.fontSizeTiny,
                          Fonts.fontWeightSmall,
                          { color: Colors.white, textAlign: 'right' },
                        ]}
                      >
                        {profile?.email ? maskEmail(profile.email) : '--'}
                      </Text>
                    </View>
                  </View> */}
                  <View
                    style={[
                      Layout.display,
                      Layout.row,
                      Layout.justifyContentBetween,
                      Layout.alignItemsCenter,
                      { marginTop: '4%' },
                    ]}
                  >
                    <View style={{ width: '40%' }}>
                      <Text
                        style={[
                          Fonts.fontSizeTiny,
                          Fonts.fontWeightSmall,
                          { color: Colors.white, opacity: Opacity.opacity },
                        ]}
                      >
                        Email address
                      </Text>
                    </View>
                    <View style={{ width: '60%' }}>
                      <Text
                        numberOfLines={1}
                        style={[
                          Fonts.fontSizeTiny,
                          Fonts.fontWeightSmall,
                          { color: Colors.white, textAlign: 'right' },
                        ]}
                      >
                        {/* {profile?.email ? maskEmail(profile.email) : '--'} */}
                        vin****a@gmail.com
                      </Text>
                    </View>
                  </View>
                  <Divider style={{ marginTop: '4%' }} />
                  <View
                    style={[
                      Layout.display,
                      Layout.row,
                      Layout.justifyContentBetween,
                      Layout.alignItemsCenter,
                      { marginTop: '4%' },
                    ]}
                  >
                    <Text
                      style={[
                        Fonts.fontSizeTiny,
                        Fonts.fontWeightSmall,
                        { color: Colors.white, opacity: Opacity.opacity },
                      ]}
                    >
                      Parents/Guardian number
                    </Text>
                    <Text
                      style={[
                        Fonts.fontSizeTiny,
                        Fonts.fontWeightSmall,
                        { color: Colors.white },
                      ]}
                    >
                      {/* {encryptNumber(profile?.guardianNumber) || '--'} */}
                      9*****3210
                    </Text>
                  </View>
                  <Divider style={{ marginTop: '4%' }} />
                  <View
                    style={[
                      Layout.display,
                      Layout.row,
                      Layout.justifyContentBetween,
                      { marginTop: '4%' },
                    ]}
                  >
                    <View style={{ width: '35%' }}>
                      <Text
                        style={[
                          Fonts.fontSizeTiny,
                          Fonts.fontWeightSmall,
                          { color: Colors.white, opacity: Opacity.opacity },
                        ]}
                      >
                        Address
                      </Text>
                    </View>
                    <View style={{ width: '60%' }}>
                      <Text
                        style={[
                          Fonts.fontSizeTiny,
                          Fonts.fontWeightSmall,
                          { color: Colors.white, textAlign: 'right' },
                        ]}
                      >
                        {/* {profile?.address || '--'} */}
                        A22 DLF One, Golf Course Road, Gurgaon
                      </Text>
                    </View>
                  </View>
                </View>
              </View>

              <View
                style={[
                  Layout.display,
                  Layout.row,
                  Layout.justifyContentBetween,
                  Layout.alignItemsCenter,
                  { marginTop: '8%' },
                ]}
              >
                <Text
                  style={[
                    Fonts.fontSizeTiny,
                    Fonts.fontWeightLarge,
                    { color: Colors.white, opacity: Opacity.opacity },
                  ]}
                >
                  ACADEMIC
                </Text>
                <TouchableOpacity
                  onPress={() => setEditAcademicDetailsBottomSheet(true)}
                >
                  <Text
                    style={[
                      Fonts.fontWeightTiny,
                      Fonts.fontWeightLarge,
                      { color: Colors.buttonTextColor },
                    ]}
                  >
                    EDIT
                  </Text>
                </TouchableOpacity>
              </View>

              <View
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
                <View
                  style={[
                    Layout.display,
                    Layout.row,
                    Layout.justifyContentBetween,
                  ]}
                >
                  <View style={{ width: '55%' }}>
                    <Text
                      style={[
                        Fonts.fontSizeTiny,
                        Fonts.fontWeightSmall,
                        { color: Colors.white, opacity: Opacity.opacity },
                      ]}
                    >
                      School
                    </Text>
                  </View>
                  <View style={{ width: '45%' }}>
                    <Text
                      style={[
                        Fonts.fontSizeTiny,
                        Fonts.fontWeightSmall,
                        { color: Colors.white, textAlign: 'right' },
                      ]}
                    >
                      {/* {profile?.academic?.school || '--'} */}
                      DAV Centenary Public School, Rohtak
                    </Text>
                  </View>
                </View>
                <Divider style={{ marginTop: '4%' }} />
                <View
                  style={[
                    Layout.display,
                    Layout.row,
                    Layout.justifyContentBetween,
                    Layout.alignItemsCenter,
                    { marginTop: '4%' },
                  ]}
                >
                  <Text
                    style={[
                      Fonts.fontSizeTiny,
                      Fonts.fontWeightSmall,
                      { color: Colors.white, opacity: Opacity.opacity },
                    ]}
                  >
                    Coaching Class{' '}
                  </Text>
                  <Text
                    style={[
                      Fonts.fontSizeTiny,
                      Fonts.fontWeightSmall,
                      { color: Colors.white },
                    ]}
                  >
                    {/* {profile?.academic?.coachingClass || '--'} */}
                    Aakash Institute
                  </Text>
                </View>
                <Divider style={{ marginTop: '4%' }} />
                <View
                  style={[
                    Layout.display,
                    Layout.row,
                    Layout.justifyContentBetween,
                    Layout.alignItemsCenter,
                    { marginTop: '4%' },
                  ]}
                >
                  <Text
                    style={[
                      Fonts.fontSizeTiny,
                      Fonts.fontWeightSmall,
                      { color: Colors.white, opacity: Opacity.opacity },
                    ]}
                  >
                    Target Year
                  </Text>
                  <Text
                    style={[
                      Fonts.fontSizeTiny,
                      Fonts.fontWeightSmall,
                      { color: Colors.white },
                    ]}
                  >
                    {/* {profile?.academic?.targetYear || '--'} */}
                    2023
                  </Text>
                </View>
                <Divider style={{ marginTop: '4%' }} />
                <View
                  style={[
                    Layout.display,
                    Layout.row,
                    Layout.justifyContentBetween,
                    Layout.alignItemsCenter,
                    { marginTop: '4%',marginBottom:'3%' },
                  ]}
                >
                  <Text
                    style={[
                      Fonts.fontSizeTiny,
                      Fonts.fontWeightSmall,
                      { color: Colors.white, opacity: Opacity.opacity },
                    ]}
                  >
                    Current grade
                  </Text>
                  <Text
                    style={[
                      Fonts.fontSizeTiny,
                      Fonts.fontWeightSmall,
                      { color: Colors.white },
                    ]}
                  >
                    {/* {profile?.academic?.currentGrade || '--'} */}
                    12th
                  </Text>
                </View>
              </View>
            </View>
          )}
        </View>
      </ScrollView>

      <EditProfileDetailsBottomSheet
        setEditProfileDetailsBottomSheet={setEditProfileDetailsBottomSheet}
        editProfileDetailsBottomSheet={editProfileDetailsBottomSheet}
        profile={profile}
        getMyProfileDetails={getMyProfileDetails}
        formattedDate={formattedDate}
      />
      <EditAcademicDetailsBottomSheet
        setEditAcademicDetailsBottomSheet={setEditAcademicDetailsBottomSheet}
        editAcademicDetailsBottomSheet={editAcademicDetailsBottomSheet}
        profile={profile}
        getMyProfileDetails={getMyProfileDetails}
      />
    </View>
  );
};

export default ProfileDetails;

const styles = StyleSheet.create({
  container: {
    // flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0, 0, 0, 0.9)',
  },
  bottomSheetContent: {
    height: 300,
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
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

  button: {
    backgroundColor: Colors.buttonBackgroundColor,
    padding: 10,
    paddingTop: 11,
    borderRadius: 9,
    alignItems: 'center',
  },
  // loader: {
  //   minHeight: "100%",
  //   display: "flex",
  //   justifyContent: "center",
  //   alignItems: "center",
  // },
});

// 'https://cdn3.iconfinder.com/data/icons/3d-printing-icon-set/512/User.png'
