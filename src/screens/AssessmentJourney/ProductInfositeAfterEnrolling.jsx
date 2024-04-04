import {
  StyleSheet,
  Text,
  View,
  Image,
  StatusBar,
  ActivityIndicator,
} from 'react-native';
import { TouchableOpacity } from 'react-native-gesture-handler';
import React, { useState, useEffect } from 'react';
import { Colors, Opacity } from '../../theme/Variables';
import { useTheme } from '../../hooks';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { useRoute } from '@react-navigation/native';
import Downarrow from 'react-native-vector-icons/FontAwesome';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Entypo from 'react-native-vector-icons/Entypo';
import Star from 'react-native-vector-icons/FontAwesome';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import { ScrollView } from 'react-native-gesture-handler';
import { CommonButton } from '../../theme';
import { getProductsByProductId } from '../../services/productService';
import moment from 'moment';
import HTMLView from 'react-native-htmlview';
import { useSelector } from 'react-redux';
import Toast from 'react-native-toast-message';
import { notifyMessage } from '../../utils/error-toast-API';
import { userActivity } from '../../utils/userActivity';
import { host, productService } from '../../environment/Environment';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { generateUniqueFilename } from '../../utils/utility-methods';
import RNFetchBlob from 'rn-fetch-blob';
import {
  AllSubjectBottomSheet,
  HeaderCoin,
  PrimaryGradient,
} from '../../components';
import Share from 'react-native-share';
import { getMyPurchasedProducts } from '../../services/studentService';

var buttonId;

const htmlstyle = {
  h2: { color: 'white', fontSize: 26 },
  p: { color: 'white' },
  div: { color: 'white' },
};

let toDoAssessmentsForSubjectWiseFilter = [];
let completedAssessmentsForSubjectWiseFilter = [];

const ProductInfositeAfterEnrolling = () => {
  const { Layout, Images, Fonts } = useTheme();
  const route = useRoute();
  const navigation = useNavigation();
  const [productInfo, setProductInfo] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [viewDetails, setViewDetails] = useState(false);
  const [filteredInprogressAssessments, setFilteredInprogressAssessments] =
    useState([]);
  const [filteredCompletedAssessments, setFilteredCompletedAssessments] =
    useState([]);
  const [allSubjectBottomSheetVisible, setAllSubjectBottomSheetVisible] =
    useState(false);
  const [selectedSubject, setSelectedSubject] = useState(null);
  const [allSubject, setAllSubject] = useState([]);
  const [tableofContentsHtml, setTableofContentsHtml] = useState('');
  const [expanded, setExpanded] = useState(false);
  const { productId } = route.params || '';
  const launchDate = moment(productInfo?.launchDate).format('LL');
  const [filteredAssessmentType, setFilteredAssessmentType] = useState([]);
  const [mockDetails, setMockDetails] = useState([]);
  const [filterUniqueAssessmentType, setFilterUniqueAssessmentType] = useState(
    []
  );
  const [allSubjectLinkedAssessmentData, setAllSubjectLinkedAssessmentData] =
    useState();

  const [tabButtons, setTabButtons] = useState([
    { id: 1, text: 'To do', active: true },
    { id: 2, text: 'Completed', active: false },
  ]);

  const FAQ_CONSTANT = [
    {
      Id: 1,

      TAG: 'ALL',

      DisplaySEQ: '1',

      QS: 'What sets your ExamFactor CUET Mock Test Series apart?',

      ANS: "Our series provides a realistic exam experience, accurately replicating the CUET's test environment to boost confidence and performance. Furthermore, we offer an insider advantage in mocks as no one understands the paper setter mentality better than we do.",
    },

    {
      Id: 2,

      TAG: 'ALL',

      DisplaySEQ: '2',

      QS: 'How do you ensure the relevance of your mock tests?',

      ANS: 'Our tests strictly adhere to National Testing Agency (NTA) standards, ensuring alignment with official CUET questions and patterns. We firmly believe that meticulously going through each question and working on every solution will pave the way to your dream college.',
    },

    {
      Id: 3,

      TAG: 'ALL',

      DisplaySEQ: '3',

      QS: 'What is the benefit of the phased learning approach?',

      ANS: 'With a structured series of 10 mock tests per subject, we facilitate gradual skill and confidence building, providing a comprehensive and effective preparation strategy.',
    },

    {
      Id: 4,

      TAG: 'ALL',

      DisplaySEQ: '4',

      QS: 'How does your platform support personalised improvement?',

      ANS: 'Our platform facilitates personalised improvement through in-depth performance analytics that unveils, both strengths and weaknesses. Using these insights, we offer tailored recommendations and strategies designed to enhance your CUET scores.',
    },
  ];

  const getCoinFromRedux = useSelector(
    (state) => state.coinStore.coinContainer
  );

  const selectedGoals = useSelector(
    (state) => state.myGoalData.chooseMyGoalDataContainer
  );
  // console.log('selectedGoals',selectedGoals)
  const examName = selectedGoals[0].exams[0].exam;
  useFocusEffect(
    React.useCallback(() => {
      getPurchasedProduct();
      const tabPath = `/post-login/AssessmentTab/ProductInfositeBeforeEnroll/${productId}`;
      userActivity(tabPath);
    }, [])
  );

  useEffect(() => {
    if (mockDetails.length) {
      getProductById();
    }
  }, [mockDetails]);

  const getPurchasedProduct = async () => {
    setIsLoading(true);
    const accessToken = await AsyncStorage.getItem('accessToken');
    try {
      const res = await getMyPurchasedProducts(accessToken);
      const purchasedProductAfterFilter = res.data.filter(
        (purchasedProduct) =>
          purchasedProduct?.prop?.product?.keyFeature === 'ASSESSMENT'
      );
      console.log(purchasedProductAfterFilter);
      setMockDetails(purchasedProductAfterFilter);
    } catch (error) {
      if (error?.response?.status === 401 || error.code === 'invalid_grant') {
        navigation.reset({
          index: 0,
          routes: [{ name: 'Login' }],
        });
        notifyMessage('Login required');
      } else {
        notifyMessage('Something went wrong while fetching purchased product');
      }
      console.log('productError', error);
      setIsLoading(false);
    }
  };

  const getProductById = async () => {
    console.log('getProductById called');
    getProductsByProductId(productId)
      .then((res) => {
        setProductInfo(res.data);
        console.log('product info', res.data);
        setAllSubject(
          res.data?.linkedAssessment?.map((ele) => ele.subjects[0])
        );
        setIsLoading(false);
        handleInprogress(res.data);
        handleCompleted(res.data);
      })
      .catch((error) => {
        if (error?.response?.status === 401 || error.code === 'invalid_grant') {
          navigation.reset({
            index: 0,
            routes: [{ name: 'Login' }],
          });
          notifyMessage('Login required');
        } else {
          notifyMessage('Something went wrong while fetching product details');
        }
        console.log('productError', error);
      });
  };

  const downloadSyllabus = async () => {
    const accessToken = await AsyncStorage.getItem('accessToken');
    const { dirs } = RNFetchBlob.fs;
    const dirToSave =
      Platform.OS == 'ios' ? dirs.DocumentDir : dirs.DownloadDir;
    const filename = productInfo.syllabusFileName
      ? productInfo.syllabusFileName
      : 'file.pdf';
    const uniqueFilename = generateUniqueFilename(filename);
    try {
      const pdfData = await RNFetchBlob.config({
        fileCache: true,
        ios: {
          fileCache: true,
          title: uniqueFilename,
          path: `${dirToSave}/${uniqueFilename}`,
          appendExt: 'pdf',
        },
        addAndroidDownloads: {
          useDownloadManager: true,
          notification: true,
          title: uniqueFilename,
          mediaScannable: true,
          mime: 'application/pdf',
          path: `${dirToSave}/${uniqueFilename}`,
          appendExt: 'pdf',
        },
      }).fetch('GET', `${productService}/v1/products/${productId}/syllabus`, {
        'Content-Type': 'application/octet-stream',
        Authorization: `Bearer ${accessToken}`,
        Host: host,
      });
      const filePath = `${dirToSave}/${uniqueFilename}`;
      if (Platform.OS === 'ios') {
        await RNFetchBlob.fs.mv(pdfData.path(), filePath);
        await RNFetchBlob.fs.writeFile(filePath, pdfData.data, 'base64');
        RNFetchBlob.ios.previewDocument(filePath);
      }
      Toast.show({
        type: 'success',
        text1: 'Syllabus downloaded',
        position: 'bottom',
      });
    } catch (error) {
      console.log('Error from downloadSyllabus', error);
      Toast.show({
        type: 'error',
        text1: 'There is some issue while downloading the syllabus',
        position: 'bottom',
      });
    }
  };

  const goToCoinScreen = () => {
    navigation.navigate('Coins');
  };

  const goToInstructionsScreen = (element) => {
    console.log('element', element);
    let assessmentId = element.assessmentId;
    let assessmentName = element.assessmentName;
    navigation.navigate('Instructions', {
      assessmentId,
      assessmentName,
      productId,
    });
  };

  const goToReportScreen = (sessionId, assessmentId, totalTime) => {
    if (sessionId) {
      navigation.navigate('ReportScreen', {
        sessionId,
        assessmentId,
        totalTime,
      });
    }
  };

  const handleClick = (buttonId) => {
    // Update the active state of buttons
    const updatedButtons = tabButtons.map((button) => {
      if (button.id === buttonId) {
        return { ...button, active: true };
      } else {
        return { ...button, active: false };
      }
    });
    setTabButtons(updatedButtons);
  };

  const toggleExpanded = (id) => {
    setExpanded(!expanded);
    buttonId = id;
  };

  const showDetails = () => {
    setViewDetails((viewDetails) => !viewDetails);
  };

  // const mockDetails = useSelector(
  //   (state) => state.purchasedProduct.purchasedProductContainer
  // );

  const handleInprogress = (product) => {
    const temp = product?.linkedAssessment?.filter((ele) => {
      let assessmentState;
      for (let i = 0; i < mockDetails.length; i++) {
        if (
          mockDetails[i]?.assessmentsState &&
          mockDetails[i]?.assessmentsState[ele.assessmentId]
        ) {
          assessmentState = mockDetails[i]?.assessmentsState[ele.assessmentId];
        }
      }
      return (
        (assessmentState && assessmentState?.state === 'INPROGRESS') ||
        assessmentState?.state === 'NOT_STARTED'
      );
    });
    setFilteredInprogressAssessments(temp);
    toDoAssessmentsForSubjectWiseFilter = temp;
  };

  useEffect(() => {
    if (filteredInprogressAssessments) {
      const assessmentType = filteredInprogressAssessments.map(
        (ele) => ele.assessmentType
      );
      setFilteredAssessmentType(assessmentType);
    }
  }, [filteredInprogressAssessments]);

  useEffect(() => {
    if (filteredAssessmentType) {
      const uniqueAssessmentType = Array.from(new Set(filteredAssessmentType));
      setFilterUniqueAssessmentType(uniqueAssessmentType);
    }
  }, [filteredAssessmentType]);

  const linkedAssessmentData = filterUniqueAssessmentType.map((val) => {
    const productDetails = filteredInprogressAssessments
      .filter((ele) => ele?.assessmentType === val)
      .map((res) => {
        return {
          assessmentId: res.assessmentId,
          assessmentName: res.assessmentName,
          totalNoOfQuestions: res.totalNoOfQuestions,
          totalTime: res.totalTime,
          subjects: res.subjects,
          assessmentTimeLineStartDate: res.assessmentTimeLineStartDate,
        };
      });
    return {
      assessmentType: val,
      productDetails,
    };
  });

  useEffect(() => {
    if (filterUniqueAssessmentType) {
      setAllSubjectLinkedAssessmentData(linkedAssessmentData);
    }
  }, [filterUniqueAssessmentType]);

  useEffect(() => {}, [allSubjectLinkedAssessmentData]);

  useEffect(() => {
    if (productInfo?.tableofContents) {
      const tableofContents = productInfo?.tableofContents.replace(
        /\n|&nbsp;/g,
        ''
      );
      setTableofContentsHtml(tableofContents);
    }
  }, [productInfo]);

  const handleCompleted = (product) => {
    const temp = product.linkedAssessment?.filter((ele) => {
      let assessmentState;
      for (let i = 0; i < mockDetails.length; i++) {
        if (
          mockDetails[i]?.assessmentsState &&
          mockDetails[i]?.assessmentsState[ele.assessmentId]?.sessionId
        ) {
          assessmentState = mockDetails[i]?.assessmentsState[ele.assessmentId];
        }
      }
      if (assessmentState && assessmentState.state === 'COMPLETED') {
        ele.sesessionId = assessmentState.sessionId;
      }
      return assessmentState && assessmentState.state === 'COMPLETED';
    });

    setFilteredCompletedAssessments(temp);
    completedAssessmentsForSubjectWiseFilter = temp;
  };

  const dupliCateSubjectCheker = (allSubject) => {
    if (allSubject?.length <= 1) {
      return true;
    }
    const firstElement = allSubject[0];
    for (let i = 1; i < allSubject.length; i++) {
      if (allSubject[i] !== firstElement) {
        return false;
      }
    }
    return true;
  };

  const getAssessmentsAsPerSubject = (selectedSubject) => {
    setSelectedSubject(selectedSubject);
    let toDoAssessments = [...toDoAssessmentsForSubjectWiseFilter];
    let completedAssessments = [...completedAssessmentsForSubjectWiseFilter];
    if (selectedSubject != 'All Subjects') {
      selectedSubject =
        selectedSubject == 'GENERAL TEST' ? 'GT' : selectedSubject;
      let subjectWiseToDoFilterAssessment = toDoAssessments.filter((item) => {
        let length = item.subjects[0].split('_').length;
        let subject = item.subjects[0].split('_')[length - 1];
        if (subject == selectedSubject) {
          return item;
        }
      });
      setFilteredInprogressAssessments(subjectWiseToDoFilterAssessment);
      let subjectWiseCompletedFilterAssessment = completedAssessments.filter(
        (item) => {
          let length = item.subjects[0].split('_').length;
          let subject = item.subjects[0].split('_')[length - 1];
          if (subject == selectedSubject) {
            return item;
          }
        }
      );
      setFilteredCompletedAssessments(subjectWiseCompletedFilterAssessment);
    } else {
      setFilteredInprogressAssessments(toDoAssessmentsForSubjectWiseFilter);
      setFilteredCompletedAssessments(completedAssessmentsForSubjectWiseFilter);
    }
    setAllSubjectBottomSheetVisible(false);
  };

  const socialShare = async () => {
    try {
      const shareOptions = {
        title: 'Examfactor',
        message: `Hey, check out the most realistic ${selectedGoals[0].categoryName} ${examName} test series from ExamFactor.Sign up now and get free 50 coins to purchase it.`,
        url: 'https://www.examfactor.com/share/product',
      };
      await Share.open(shareOptions);
    } catch (error) {
      //   console.error(error);
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor='#0D0D1B' barStyle='light-content' />
      <View style={[Layout.paddingForFullScreen, { paddingBottom: '15%' }]}>
        {isLoading ? (
          <View style={styles.loader}>
            <ActivityIndicator
              size='large'
              color={Colors.buttonBackgroundColor}
            />
          </View>
        ) : (
          <View>
            <View
              style={[
                Layout.rowHCenter,
                Layout.justifyContentBetween,
                Layout.display,
                { paddingBottom: '4%' },
              ]}
            >
              <TouchableOpacity onPress={() => navigation.goBack()}>
                <View
                  style={[
                    Layout.row,
                    Layout.alignItemsCenter,
                    { display: 'flex' },
                  ]}
                >
                  <Image
                    style={{
                      width: 7,
                      height: 11,
                      top: -1,
                      tintColor: Colors.streakTextColor,
                    }}
                    source={Images.header.backArrow}
                    resizeMode={'contain'}
                  />
                  <Text
                    style={[
                      Fonts.fontSizeExtraSmall,
                      Fonts.fontWeightLarge,
                      { color: Colors.streakTextColor, marginLeft: '7%' },
                    ]}
                  >
                    Back
                  </Text>
                </View>
              </TouchableOpacity>
            </View>

            <ScrollView
              showsVerticalScrollIndicator={false}
              contentContainerStyle={{ paddingBottom: '30%' }}
            >
              {productInfo?.imageUrl ? (
                <Image
                  style={{ width: '100%', height: 140, borderRadius: 6 }}
                  source={{ uri: productInfo?.infoSiteImageUrl }}
                  resizeMode={'contain'}
                />
              ) : null}
              <View style={{ marginTop: 12 }}>
                <Text
                  style={[
                    Fonts.fontSizeLarge,
                    Fonts.fontWeightLarge,
                    { color: Colors.white },
                  ]}
                >
                  {productInfo?.productName}
                </Text>
                <Text
                  style={[
                    Fonts.fontSizeTiny,
                    Fonts.fontWeightSmall,
                    {
                      color: Colors.white,
                      marginTop: '1%',
                      opacity: Opacity.opacity,
                    },
                  ]}
                >
                  {productInfo?.studentTenure} months Course • English
                </Text>
                <View style={[Layout.row, Layout.alignItemsCenter]}>
                  <Star name='star' color={'#FFAB48'} size={10} />
                  <Text
                    style={[
                      Fonts.fontSizeTiny,
                      Fonts.fontWeightSmall,
                      { color: Colors.white, marginTop: '1%' },
                    ]}
                  >
                    {' '}
                    {productInfo?.prodctRating} •
                  </Text>
                  <Text
                    style={[
                      Fonts.fontSizeTiny,
                      Fonts.fontWeightSmall,
                      { color: '#FFAB48', marginTop: '1%' },
                    ]}
                  >
                    {' '}
                    {productInfo?.noOfReview} students{' '}
                  </Text>
                  {productInfo?.reviewComment ? (
                    <Text
                      style={[
                        Fonts.fontSizeTiny,
                        Fonts.fontWeightSmall,
                        { color: Colors.white, marginTop: '1%' },
                      ]}
                    >
                      {' '}
                      {productInfo?.reviewComment} bought this pack
                    </Text>
                  ) : (
                    <Text
                      style={[
                        Fonts.fontSizeTiny,
                        Fonts.fontWeightSmall,
                        { color: Colors.white, marginTop: '1%' },
                      ]}
                    >
                      bought this pack
                    </Text>
                  )}
                </View>
                <Text
                  style={[
                    Fonts.fontSizeTiny,
                    Fonts.fontWeightTiny,
                    Fonts.poppinsItalic,
                    {
                      color: Colors.white,
                      marginTop: '1%',
                      opacity: Opacity.opacity,
                    },
                  ]}
                >
                  Launching on {launchDate}
                </Text>
              </View>

              <TouchableOpacity
                style={[
                  Layout.row,
                  Layout.alignItemsCenter,
                  { display: 'flex', marginTop: '3%' },
                ]}
                onPress={showDetails}
              >
                <Text
                  style={[
                    Fonts.fontSizeTiny,
                    Fonts.fontWeightRegular,
                    { color: '#27D4FA' },
                  ]}
                >
                  View Details
                </Text>
                <Downarrow
                  name={viewDetails ? 'angle-up' : 'angle-down'}
                  color={'#27D4FA'}
                  size={20}
                  style={{ marginLeft: '1%', top: -2 }}
                />
              </TouchableOpacity>
              {viewDetails && (
                <View>
                  <View style={{ marginTop: '3%' }}>
                    {/<[a-z][\s\S]*>/i.test(productInfo?.summary) ? (
                      <HTMLView
                        value={productInfo?.summary.replace(/\n|&nbsp;/g, '')}
                        stylesheet={htmlstyle}
                      />
                    ) : (
                      <Text
                        style={[
                          Fonts.fontSizeSmall,
                          Fonts.fontWeightSmall,
                          { color: Colors.white, marginTop: '2%' },
                        ]}
                      >
                        {productInfo?.summary}
                      </Text>
                    )}
                  </View>

                  <View style={{ marginTop: '3%' }}>
                    <Text
                      style={[
                        Fonts.fontSizeTiny,
                        Fonts.fontWeightLarge,
                        { color: Colors.white },
                      ]}
                    >
                      Description
                    </Text>
                    {/<[a-z][\s\S]*>/i.test(productInfo?.productDescription) ? (
                      <HTMLView
                        value={productInfo?.productDescription.replace(
                          /\n|&nbsp;/g,
                          ''
                        )}
                        stylesheet={htmlstyle}
                      />
                    ) : (
                      <Text
                        style={[
                          Fonts.fontSizeSmall,
                          Fonts.fontWeightSmall,
                          { color: Colors.white, marginTop: '2%' },
                        ]}
                      >
                        {productInfo?.productDescription}
                      </Text>
                    )}
                  </View>

                  <View style={[Layout.rowHCenter, { marginTop: '5%' }]}>
                    <TouchableOpacity
                      style={[
                        {
                          width: 166,
                          height: 40,
                          borderColor: Colors.buttonBorderColor,
                          borderWidth: 1,
                          borderRadius: 8,
                          justifyContent: 'center',
                        },
                      ]}
                      onPress={downloadSyllabus}
                    >
                      <Text
                        style={[
                          Fonts.fontSizeTiny,
                          Fonts.fontWeightLarge,
                          {
                            color: Colors.buttonBorderColor,
                            textAlign: 'center',
                          },
                        ]}
                      >
                        Download Syllabus
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      style={[
                        Layout.rowHCenter,
                        {
                          width: 103,
                          height: 40,
                          borderColor: Colors.buttonBorderColor,
                          borderWidth: 1,
                          borderRadius: 8,
                          justifyContent: 'center',
                          paddingHorizontal: 10,
                          left: 10,
                        },
                      ]}
                      onPress={socialShare}
                    >
                      <Entypo
                        name='share'
                        color={Colors.buttonBorderColor}
                        size={22}
                        style={{ marginRight: 5 }}
                      />
                      <Text
                        style={[
                          Fonts.fontSizeTiny,
                          Fonts.fontWeightLarge,
                          Layout.textAlignCenter,
                          {
                            color: Colors.buttonBorderColor,
                          },
                        ]}
                      >
                        Share
                      </Text>
                    </TouchableOpacity>
                  </View>

                  <View
                    style={[
                      styles.card,
                      Layout.fullWidth,
                      Layout.autoHeight,
                      {
                        backgroundColor:
                          Colors.categoryScreenbuttonBackgroundColor,
                        padding: 15,
                        borderRadius: 12,
                      },
                    ]}
                  >
                    <View>
                      {/<[a-z][\s\S]*>/i.test(productInfo?.tableofContents) ? (
                        <HTMLView
                          value={tableofContentsHtml}
                          stylesheet={htmlstyle}
                        />
                      ) : (
                        <Text
                          style={[
                            Fonts.fontSizeSmall,
                            Fonts.fontWeightSmall,
                            { color: Colors.white, marginTop: '2%' },
                          ]}
                        >
                          {productInfo?.tableofContents}
                        </Text>
                      )}
                    </View>
                  </View>
                </View>
              )}
              <View
                style={[
                  Layout.row,
                  Layout.justifyContentBetween,
                  Layout.alignItemsCenter,
                  { display: 'flex', marginTop: '5%' },
                ]}
              >
                <Text
                  style={[
                    Fonts.fontSizeExtraSmall,
                    Fonts.fontWeightLarge,
                    { color: Colors.white },
                  ]}
                >
                  Contents
                </Text>
                {allSubject && dupliCateSubjectCheker(allSubject) == false ? (
                  <TouchableOpacity
                    style={[Layout.rowHCenter, Layout.justifyContentBetween]}
                    onPress={() => setAllSubjectBottomSheetVisible(true)}
                  >
                    <View style={{ marginLeft: '2%' }}>
                      <Text
                        style={[
                          Fonts.fontSizeExtraSmall,
                          Fonts.fontWeightSmall,
                          { color: Colors.white },
                        ]}
                      >
                        {selectedSubject || 'All Subjects'}
                      </Text>
                    </View>
                    <View>
                      <Downarrow
                        name='angle-down'
                        color={Colors.downArrowColor}
                        size={20}
                        style={{ top: -3 }}
                      />
                    </View>
                  </TouchableOpacity>
                ) : null}
              </View>
              <View style={{ marginTop: '2%' }}>
                {productInfo?.serviceMapping?.map((ele) =>
                  ele.serviceItems?.map((item) => (
                    <View
                      key={item.itemCode}
                      style={[Layout.row, { width: '92%' }]}
                    >
                      <View style={[Layout.rowCenter, { width: '92%' }]}>
                        <Text
                          style={[
                            Fonts.fontSizeTiny,
                            Fonts.fontWeightSmall,
                            { color: Colors.streakTextColor },
                          ]}
                        >
                          {item.itemCount}
                        </Text>
                        <Text
                          style={[
                            Fonts.fontSizeTiny,
                            Fonts.fontWeightSmall,
                            { color: Colors.streakTextColor, marginLeft: '2%' },
                          ]}
                        >
                          {item.itemCode.replace(/_/g, ' ')} •
                        </Text>
                      </View>
                    </View>
                  ))
                )}
              </View>
              <View style={[Layout.row, { marginTop: '4%' }]}>
                {tabButtons.map((button) => (
                  <TouchableOpacity
                    key={button.id}
                    // onPress={() => handleButtonClick(button.id)}
                    onPress={() => {
                      handleClick(button.id);
                      // handleButtonClick(button.id);
                    }}
                    style={[
                      styles.TabButton,
                      Layout.alignItemsCenter,
                      Layout.justifyContentCenter,
                      {
                        borderWidth: 1,
                        borderColor: button.active
                          ? Colors.buttonTextColor
                          : '#22222F',
                        backgroundColor:
                          Colors.categoryScreenbuttonBackgroundColor,
                      },
                    ]}
                  >
                    <Text
                      style={[
                        Fonts.fontSizeTiny,
                        Fonts.fontWeightLarge,
                        {
                          color: button.active
                            ? Colors.buttonTextColor
                            : Colors.textGray,
                        },
                      ]}
                    >
                      {button.text}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>

              {/* <View style={{ marginTop: "2%" }}>
                {productInfo?.serviceMapping?.map((ele, i) =>
                  ele.serviceItems?.map((item) => (
                    <View key={i} style={[Layout.row, { width: "92%" }]}>
                      <View
                        style={[
                          Layout.rowCenter,
                          { width: "92%", marginTop: "4%" },
                        ]}
                      >
                        <Text
                          style={[
                            Fonts.fontSizeTiny,
                            Fonts.fontWeightLarge,
                            { color: Colors.textGray },
                          ]}
                        >
                          {item.itemCode.replace(/_/g, " ")}
                        </Text>
                      </View>
                    </View>
                  ))
                )}
              </View> */}
              {tabButtons[0].active ? (
                // <View>
                //   {filteredInprogressAssessments?.map((ele, i) => (
                //     <View key={i}>
                //       <CommonButton
                //         title={ele.assessmentName}
                //         subTitle={ele.totalNoOfQuestions}
                //         Question={<Text>Questions • </Text>}
                //         time={ele.totalTime}
                //         icon={
                //           <AntDesign
                //             name="arrowright"
                //             color={"#27D4FA"}
                //             size={25}
                //             style={{ marginTop: "2%" }}
                //           />
                //         }
                //         titleColor={Colors.white}
                //         subTitleColor={Colors.white}
                //         subTitleOpacity={Opacity.opacity}
                //         onPress={() => goToInstructionsScreen(ele)}
                //       />
                //     </View>
                //   ))}
                //   {!filteredInprogressAssessments.length && (
                //     <Text
                //       style={[
                //         Fonts.fontSizeRegular,
                //         Fonts.fontWeightSmall,
                //         {
                //           color: Colors.white,
                //           textAlign: "center",
                //           marginTop: "10%",
                //         },
                //       ]}
                //     >
                //       No Data Found
                //     </Text>
                //   )}
                // </View>
                <View>
                  {allSubjectLinkedAssessmentData?.map((ele) => (
                    <View key={ele.assessmentType}>
                      <Text
                        style={[
                          Fonts.fontSizeTiny,
                          Fonts.fontWeightLarge,
                          {
                            color: Colors.white,
                            marginTop: '3%',
                            opacity: Opacity.opacity,
                          },
                        ]}
                      >
                        {ele?.assessmentType.replace(/_/g, ' ')}
                      </Text>
                      {ele?.assessmentType != 'LIVE_MOCK_FULL_SYLLABUS' && (
                        <View>
                          {ele.productDetails.map((sub) => (
                            <View key={sub.assessmentName} style={{ top: -10 }}>
                              <CommonButton
                                title={sub.assessmentName}
                                subTitle={sub.totalNoOfQuestions}
                                Question={<Text>Questions • </Text>}
                                time={sub.totalTime}
                                icon={
                                  <AntDesign
                                    name='arrowright'
                                    color={'#27D4FA'}
                                    size={25}
                                    style={{ marginTop: '2%' }}
                                  />
                                }
                                titleColor={Colors.white}
                                subTitleColor={Colors.white}
                                subTitleOpacity={Opacity.opacity}
                                onPress={() => goToInstructionsScreen(sub)}
                              />
                            </View>
                          ))}
                        </View>
                      )}
                      {ele?.assessmentType === 'LIVE_MOCK_FULL_SYLLABUS' && (
                        <View>
                          {ele.productDetails.map((sub) => {
                            return (
                              <View
                                key={sub.assessmentName}
                                style={{ top: -10 }}
                              >
                                <CommonButton
                                  title={sub.assessmentName}
                                  subTitle={<Text>Test will be</Text>}
                                  // Question={<Text>Questions • </Text>}
                                  // time={sub.assessmentTimeLineStartDate}
                                  formateDate={sub?.assessmentTimeLineStartDate}
                                  live={
                                    <View
                                      style={[
                                        {
                                          backgroundColor: '#FF575F',
                                          height: 18,
                                          width: 41,
                                          borderRadius: 2,
                                          justifyContent: 'center',
                                          alignItems: 'center',
                                          bottom: 1,
                                          marginLeft: '2%',
                                          marginRight: '3%',
                                        },
                                      ]}
                                    >
                                      <Text
                                        style={[
                                          Fonts.fontSizeSmall,
                                          Fonts.fontWeightSmall,
                                          {
                                            color: Colors.white,
                                            textAlign: 'center',
                                          },
                                        ]}
                                      >
                                        • Live
                                      </Text>
                                    </View>
                                  }
                                  icon={
                                    <AntDesign
                                      name='arrowright'
                                      color={'#27D4FA'}
                                      size={25}
                                      style={{ marginTop: '2%' }}
                                    />
                                  }
                                  titleColor={Colors.white}
                                  subTitleColor={Colors.white}
                                  subTitleOpacity={Opacity.opacity}
                                  // onPress={() => goToInstructionsScreen(ele)}
                                />
                              </View>
                            );
                          })}
                        </View>
                      )}
                    </View>
                  ))}
                  {!allSubjectLinkedAssessmentData.length && (
                    <Text
                      style={[
                        Fonts.fontSizeRegular,
                        Fonts.fontWeightSmall,
                        {
                          color: Colors.white,
                          textAlign: 'center',
                          marginTop: '10%',
                        },
                      ]}
                    >
                      No Data Found
                    </Text>
                  )}
                </View>
              ) : tabButtons[1].active ? (
                <View>
                  {filteredCompletedAssessments?.map((ele, i) => {
                    return (
                      <View key={i}>
                        <CommonButton
                          title={ele.assessmentName}
                          subTitle={ele.totalNoOfQuestions}
                          Question={<Text>Questions • </Text>}
                          time={ele.totalTime}
                          text={
                            <Text
                              style={[
                                Fonts.fontSizeTiny,
                                Fonts.fontWeightSmall,
                                { color: Colors.buttonTextColor },
                              ]}
                            >
                              View Report
                            </Text>
                          }
                          titleColor={Colors.white}
                          subTitleColor={Colors.white}
                          subTitleOpacity={Opacity.opacity}
                          onPress={() =>
                            goToReportScreen(
                              ele?.sesessionId,
                              ele.assessmentId,
                              ele.totalTime
                            )
                          }
                        />
                      </View>
                    );
                  })}
                  {!filteredCompletedAssessments?.length && (
                    <View
                      style={[
                        Layout.paddingForCard,
                        {
                          height: 418,
                          width: '100%',
                          backgroundColor: Colors.CardBackgroundColor,
                          borderRadius: 8,
                          marginTop: '5%',
                        },
                      ]}
                    >
                      <View style={[Layout.alignItemsCenter]}>
                        <Image
                          style={{ width: 252, height: 268 }}
                          source={Images.assessment.completedMock}
                          resizeMode='contain'
                        />
                        <Text
                          style={[
                            Fonts.fontSizeRegular,
                            Fonts.fontWeightTiny,
                            { color: Colors.white },
                          ]}
                        >
                          Please complete the mock
                        </Text>
                        <Text
                          style={[
                            Fonts.fontSizeSmall,
                            Fonts.fontWeightSmall,
                            { color: Colors.white },
                          ]}
                        >
                          Nothing have been completed
                        </Text>
                        <TouchableOpacity
                          onPress={() => handleClick(tabButtons[0].id)}
                        >
                          <PrimaryGradient
                            styleProp={[
                              styles.enrollBtn,
                              Layout.alignItemsCenter,
                              Layout.justifyContentCenter,
                            ]}
                          >
                            <Text
                              style={[
                                Fonts.fontSizeRegular,
                                Fonts.fontWeightLarge,
                              ]}
                            >
                              Go to To do
                            </Text>
                          </PrimaryGradient>
                        </TouchableOpacity>
                      </View>
                    </View>
                  )}
                </View>
              ) : //  tabButtons[2].active ? (
              //   <Text
              //     style={{
              //       textAlign: "center",
              //       marginVertical: "20%",
              //       color: "white",
              //     }}
              //   >
              //     Blank Screen
              //   </Text>
              // ) :
              null}
              <View style={{ marginTop: '5%' }}>
                <Text
                  style={[
                    Fonts.fontSizeTiny,
                    Fonts.fontWeightLarge,
                    { color: Colors.textGray },
                  ]}
                >
                  Frequently asked questions
                </Text>
              </View>
              <ScrollView>
                <View style={[{ paddingTop: '0%' }]}>
                  {FAQ_CONSTANT.map((ele) => (
                    <View
                      style={[
                        styles.arrowView,
                        {
                          backgroundColor:
                            Colors.categoryScreenbuttonBackgroundColor,
                        },
                      ]}
                      key={ele.QS}
                    >
                      <TouchableOpacity onPress={() => toggleExpanded(ele.Id)}>
                        <View
                          style={[Layout.row, Layout.justifyContentBetween]}
                        >
                          <View style={{ width: '95%' }}>
                            <Text
                              style={[
                                Fonts.fontSizeSmall,
                                Fonts.fontWeightSmall,
                                { color: Colors.white },
                              ]}
                            >
                              {ele.QS}
                            </Text>
                          </View>
                          {expanded && buttonId === ele.Id ? (
                            <FontAwesome
                              name='angle-up'
                              color={'#27D4FA'}
                              size={20}
                              style={{
                                // bottom: 3,
                                top: -1,
                                color: Colors.buttonTextColor,
                              }}
                            />
                          ) : (
                            <FontAwesome
                              name='angle-down'
                              color={'#27D4FA'}
                              size={20}
                              style={{ color: Colors.buttonTextColor, top: -1 }}
                            />
                          )}
                        </View>
                        <View>
                          {expanded && buttonId === ele.Id ? (
                            <View>
                              <Text
                                style={[
                                  Fonts.fontSizeSmall,
                                  Fonts.fontWeightSmall,
                                  { color: Colors.textGray },
                                ]}
                              >
                                {ele.ANS}
                              </Text>
                            </View>
                          ) : null}
                        </View>
                      </TouchableOpacity>
                    </View>
                  ))}
                </View>
              </ScrollView>
            </ScrollView>
          </View>
        )}
        <AllSubjectBottomSheet
          setAllSubjectBottomSheetVisible={setAllSubjectBottomSheetVisible}
          allSubjectBottomSheetVisible={allSubjectBottomSheetVisible}
          productInfo={productInfo}
          getAssessmentsAsPerSubject={getAssessmentsAsPerSubject}
        />
      </View>
    </View>
  );
};

export default ProductInfositeAfterEnrolling;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.screenBackgroundColor,
  },
  loader: {
    minHeight: '100%',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  indicatorText: {
    fontSize: 18,
    marginTop: 12,
    color: 'white',
  },
  card: {
    borderRadius: 6,
    width: '100%',
    height: 'auto',
    borderWidth: 1,
    elevation: 2,
    marginTop: 15,
  },
  arrowView: {
    borderRadius: 16,
    overflow: 'hidden',
    width: '100%',
    height: 'auto',
    borderWidth: 1,
    padding: '4%',
    marginTop: '3%',
  },
  TabButton: {
    height: 42,
    borderRadius: 12,
    paddingLeft: 22,
    paddingRight: 22,
    margin: 15,
    marginTop: 0,
    marginLeft: 0,
    marginBottom: 0,
    borderWidth: 1,
  },
  progressBar: {
    position: 'absolute',
    bottom: 0,
    marginLeft: '5%',
    marginRight: '4%',
    height: 2,
    backgroundColor: Colors.progressbarBackgroundColor,
    width: '18.4%',
  },
  enrollBtn: {
    height: 42,
    width: 208,
    borderRadius: 7,
    backgroundColor: Colors.buttonBackgroundColor,
    paddingLeft: 20,
    paddingRight: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: '6%',
  },
});
