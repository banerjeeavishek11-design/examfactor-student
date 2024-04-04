import {
  StyleSheet,
  Text,
  View,
  Image,
  StatusBar,
  ActivityIndicator,
  Platform,
} from "react-native";
import { TouchableOpacity } from "react-native-gesture-handler";
import React, { useEffect, useState } from "react";
import { Colors, Opacity } from "../../theme/Variables";
import { useTheme } from "../../hooks";
import { useRoute } from "@react-navigation/native";
import Downarrow from "react-native-vector-icons/FontAwesome";
import Entypo from "react-native-vector-icons/Entypo";
import { ScrollView } from "react-native-gesture-handler";
import { CommonButton } from "../../theme";
import Lock from "react-native-vector-icons/MaterialIcons";
import Star from "react-native-vector-icons/FontAwesome";
import FontAwesome from "react-native-vector-icons/FontAwesome";
import { getProductsByProductId } from "../../services/productService";
import AsyncStorage from "@react-native-async-storage/async-storage";
import moment from "moment";
import HTMLView from "react-native-htmlview";
import {
  PrimaryGradient,
  AllSubjectBottomSheet,
  HeaderCoin,
} from "../../components";
import { useDispatch, useSelector } from "react-redux";
import { setSelectedCoupon } from "../../store/coupons";
import { userActivity } from "../../utils/userActivity";
import RNFetchBlob from "rn-fetch-blob";
import { host, productService } from "../../environment/Environment";
import Toast from "react-native-toast-message";
import { notifyMessage } from "../../utils/error-toast-API";
import { generateUniqueFilename } from "../../utils/utility-methods";
import Share from "react-native-share";

const htmlstyle = {
  h2: { color: "white", fontSize: 26 },
  p: { color: "white" },
  div: { color: "white" },
};

var buttonId;

const ProductInfositeBeforeEnrolling = ({ navigation }) => {
  const { Layout, Images, Fonts, Common } = useTheme();
  const route = useRoute();
  const [expanded, setExpanded] = useState(false);
  const [productInfo, setProductInfo] = useState([]);
  const [faqHtml, setFaqHtml] = useState("");
  const [tableofContentsHtml, setTableofContentsHtml] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [tabButtons, setTabButtons] = useState([
    { id: 1, text: "To do", active: true },
    { id: 2, text: "Completed", active: false },
    // { id: 3, text: "In evaluation", active: false },
  ]);

  const FAQ_CONSTANT = [
    {
      Id: 1,

      TAG: "ALL",

      DisplaySEQ: "1",

      QS: "What sets your ExamFactor CUET Mock Test Series apart?",

      ANS: "Our series provides a realistic exam experience, accurately replicating the CUET's test environment to boost confidence and performance. Furthermore, we offer an insider advantage in mocks as no one understands the paper setter mentality better than we do.",
    },

    {
      Id: 2,

      TAG: "ALL",

      DisplaySEQ: "2",

      QS: "How do you ensure the relevance of your mock tests?",

      ANS: "Our tests strictly adhere to National Testing Agency (NTA) standards, ensuring alignment with official CUET questions and patterns. We firmly believe that meticulously going through each question and working on every solution will pave the way to your dream college.",
    },

    {
      Id: 3,

      TAG: "ALL",

      DisplaySEQ: "3",

      QS: "What is the benefit of the phased learning approach?",

      ANS: "With a structured series of 10 mock tests per subject, we facilitate gradual skill and confidence building, providing a comprehensive and effective preparation strategy.",
    },

    {
      Id: 4,

      TAG: "ALL",

      DisplaySEQ: "4",

      QS: "How does your platform support personalised improvement?",

      ANS: "Our platform facilitates personalised improvement through in-depth performance analytics that unveils, both strengths and weaknesses. Using these insights, we offer tailored recommendations and strategies designed to enhance your CUET scores.",
    },
  ];

  const [filteredAssessmentType, setFilteredAssessmentType] = useState([]);
  const [filterUniqueAssessmentType, setFilterUniqueAssessmentType] = useState(
    []
  );
  const [allSubjectBottomSheetVisible, setAllSubjectBottomSheetVisible] =
    useState(false);
  const [selectedSubject, setSelectedSubject] = useState(null);
  const [allSubjectLinkedAssessmentData, setAllSubjectLinkedAssessmentData] =
    useState();
  const [allSubject, setAllSubject] = useState();

  const { productId } = route.params || "";
  const launchDate = moment(productInfo?.launchDate).format("LL");

  const dispatch = useDispatch();

  const getCoinFromRedux = useSelector(
    (state) => state.coinStore.coinContainer
  );

  const selectedGoals = useSelector(
    (state) => state.myGoalData.chooseMyGoalDataContainer
  );
  // console.log('selectedGoals',selectedGoals[0].exams[0].subjects)
  const examName = selectedGoals[0].exams[0].exam;
  const subjectNames = selectedGoals[0].exams[0].subjects;

  useEffect(() => {}, [allSubjectLinkedAssessmentData]);

  useEffect(() => {
    getProductById();
    const tabPath = `/post-login/AssessmentTab/ProductInfositeBeforeEnroll/${productId}`;
    userActivity(tabPath);
  }, []);

  useEffect(() => {
    if (productInfo?.faqs) {
      const faq = productInfo?.faqs.replace(/\n|&nbsp;/g, "");
      setFaqHtml(faq);
    }
  }, [productInfo]);

  useEffect(() => {
    if (productInfo?.tableofContents) {
      const tableofContents = productInfo?.tableofContents.replace(
        /\n|&nbsp;/g,
        ""
      );
      setTableofContentsHtml(tableofContents);
    }
  }, [productInfo]);

  useEffect(() => {
    if (productInfo?.linkedAssessment) {
      const assessmentType = productInfo?.linkedAssessment.map(
        (ele) => ele.assessmentType
      );
      setFilteredAssessmentType(assessmentType);
    }
  }, [productInfo?.linkedAssessment]);

  useEffect(() => {
    if (filteredAssessmentType) {
      const uniqueAssessmentType = Array.from(new Set(filteredAssessmentType));
      setFilterUniqueAssessmentType(uniqueAssessmentType);
    }
  }, [filteredAssessmentType]);

  const toggleExpanded = (id) => {
    setExpanded(!expanded);
    buttonId = id;
  };

  const getProductById = async () => {
    try {
      let getProductData = await getProductsByProductId(productId);
      setProductInfo(getProductData.data);
      setAllSubject(
        getProductData?.data?.linkedAssessment?.map((ele) => ele.subjects[0])
      );
      setIsLoading(false);
    } catch (error) {
      if (error?.response?.status === 401 || error.code === "invalid_grant") {
        navigation.reset({
          index: 0,
          routes: [{ name: "Login" }],
        });
        AsyncStorage.removeItem("accessToken");
        notifyMessage("Login required");
      } else {
        notifyMessage("Something went wrong while fetching purchased product");
      }
      console.log("productError", error);
    }
  };

  const goToProductInfositeAfterEnrollScreen = () => {
    dispatch(setSelectedCoupon(null));
    navigation.navigate("PaynowAfterEnroll", { productId });
  };

  const downloadSyllabus = async () => {
    const accessToken = await AsyncStorage.getItem("accessToken");
    const { dirs } = RNFetchBlob.fs;
    const dirToSave =
      Platform.OS == "ios" ? dirs.DocumentDir : dirs.DownloadDir;
    const filename = productInfo.syllabusFileName
      ? productInfo.syllabusFileName
      : "file.pdf";
    const uniqueFilename = generateUniqueFilename(filename);
    try {
      const pdfData = await RNFetchBlob.config({
        fileCache: true,
        ios: {
          fileCache: true,
          title: uniqueFilename,
          path: `${dirToSave}/${uniqueFilename}`,
          appendExt: "pdf",
        },
        addAndroidDownloads: {
          useDownloadManager: true,
          notification: true,
          title: uniqueFilename,
          mediaScannable: true,
          mime: "application/pdf",
          path: `${dirToSave}/${uniqueFilename}`,
          appendExt: "pdf",
        },
      }).fetch("GET", `${productService}/v1/products/${productId}/syllabus`, {
        "Content-Type": "application/octet-stream",
        Authorization: `Bearer ${accessToken}`,
        Host: host,
      });
      const filePath = `${dirToSave}/${uniqueFilename}`;
      if (Platform.OS === "ios") {
        await RNFetchBlob.fs.mv(pdfData.path(), filePath);
        await RNFetchBlob.fs.writeFile(filePath, pdfData.data, "base64");
        RNFetchBlob.ios.previewDocument(filePath);
      }
      Toast.show({
        type: "success",
        text1: "Syllabus downloaded",
        position: "bottom",
      });
    } catch (error) {
      console.log("Error from downloadSyllabus", error);
      Toast.show({
        type: "error",
        text1: "There is some issue while downloading the syllabus",
        position: "bottom",
      });
    }
  };

  const linkedAssessmentData = filterUniqueAssessmentType.map((val) => {
    const productDetails = productInfo?.linkedAssessment
      .filter((ele) => ele?.assessmentType === val)
      .map((res) => {
        return {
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
    if (selectedSubject != "All Subjects") {
      selectedSubject =
        selectedSubject == "GENERAL TEST" ? "GT" : selectedSubject;
      let subjectWiseFilterAssessment = linkedAssessmentData?.map((ele) => {
        let assessmentType = ele.assessmentType;
        let productDetails = ele.productDetails.filter((item) => {
          let length = item.subjects[0].split("_").length;
          let subject = item.subjects[0].split("_")[length - 1];
          if (subject == selectedSubject) {
            return item;
          }
        });
        return { assessmentType, productDetails };
      });
      setAllSubjectLinkedAssessmentData(subjectWiseFilterAssessment);
    } else {
      setAllSubjectLinkedAssessmentData(linkedAssessmentData);
    }
    setAllSubjectBottomSheetVisible(false);
  };

  const socialShare = async () => {
    try {
      const shareOptions = {
        title: "Examfactor",
        message: `Hey, check out the most realistic ${selectedGoals[0].categoryName} ${examName} test series from ExamFactor.Sign up now and get free 50 coins to purchase it.`,
        url: "https://www.examfactor.com/share/product",
      };
      await Share.open(shareOptions);
    } catch (error) {
      //   console.error(error);
    }
  };

  const allCapsChanger = (item) => {
    return item.charAt(0).toUpperCase() + item.slice(1).toLowerCase();
  };

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor="#0D0D1B" barStyle="light-content" />
      {isLoading ? (
        <View style={styles.loader}>
          <ActivityIndicator
            size="large"
            color={Colors.buttonBackgroundColor}
          />
        </View>
      ) : (
        <View style={{ flex: 1 }}>
          <View style={[Layout.paddingForFullScreen]}>
            <View
              style={[
                Layout.rowHCenter,
                Layout.justifyContentBetween,
                Layout.display,
              ]}
            >
              <TouchableOpacity onPress={() => navigation.goBack(productId)}>
                <View
                  style={[
                    Layout.row,
                    Layout.alignItemsCenter,
                    { display: "flex" },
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
                    resizeMode={"contain"}
                  />
                  <Text
                    style={[
                      Fonts.fontSizeExtraSmall,
                      Fonts.fontWeightLarge,
                      { color: Colors.streakTextColor, marginLeft: "7%" },
                    ]}
                  >
                    Back
                  </Text>
                </View>
              </TouchableOpacity>
            </View>
          </View>

          <ScrollView showsVerticalScrollIndicator={false}>
            <View style={[Layout.paddingForFullScreen, { paddingTop: "0%" }]}>
              <View
                style={[
                  Layout.fullWidth,
                  {
                    backgroundColor: Colors.CardBackgroundColor,
                    height: "auto",
                    borderRadius: 16,
                    paddingBottom: "3%",
                  },
                ]}
              >
                {productInfo?.imageUrl ? (
                  <Image
                    style={{
                      width: "100%",  
                      height: 190,
                      borderTopLeftRadius: 16,
                      borderTopRightRadius: 16,
                      marginTop: "0%",
                    }}
                    source={{ uri: productInfo?.imageUrl }}
                    resizeMode={"stretch"}
                  />
                ) : null}

                <View
                  style={{
                    paddingLeft: "4%",
                    paddingRight: "4%",
                  }}
                >
                  <Text
                    style={[
                      Fonts.fontSizeRegular,
                      Fonts.fontWeightLarge,
                      {
                        color: Colors.white,
                        marginVertical: "4%",
                        opacity: Opacity.opacity,
                      },
                    ]}
                  >
                    Subjects
                  </Text>
                  {productInfo?.productLineItems[0].subjects.length > 1 ? (
                    <View style={{ flexDirection: "row", flexWrap: "wrap" }}>
                      {subjectNames.map((item, index) => {
                        return (
                          <View key={item.subject}>
                            <View
                              style={[
                                Layout.rowHCenter,
                                {
                                  justifyContent: "space-around",
                                },
                              ]}
                            >
                              {index != 0 ? (
                                <View
                                  style={[
                                    Layout.justifyContentBetween,
                                    Layout.alignItemsCenter,
                                    {
                                      alignSelf: "center",
                                      width: 8,
                                      height: 8,
                                      borderRadius: 8,
                                      backgroundColor: Colors.streakTextColor,
                                      marginHorizontal: "2%",
                                    },
                                  ]}
                                />
                              ) : null}
                              <Text
                                style={[
                                  Fonts.fontSizeSmall,
                                  Fonts.fontWeightSmall,
                                  { color: Colors.white },
                                ]}
                              >
                                {allCapsChanger(item.subject)}
                              </Text>
                            </View>
                          </View>
                        );
                      })}
                    </View>
                  ) : (
                    <View style={[Layout.rowHCenter, { flexWrap: "wrap" }]}>
                      <View>
                        <View
                          style={[
                            Layout.rowHCenter,
                            {
                              justifyContent: "space-around",
                            },
                          ]}
                        >
                          <Text
                            style={[
                              Fonts.fontSizeExtraSmall,
                              { color: Colors.white },
                            ]}
                          >
                            {allCapsChanger(
                              subjectNames.find(
                                (obj) =>
                                  productInfo.productLineItems[0].subjects[0]
                                    ?.id === obj.subjectId
                              )?.subject
                            )}
                          </Text>
                        </View>
                      </View>
                    </View>
                  )}
                  <View style={styles.horizontalLine} />
                </View>

                <View style={[Layout.paddingForCard]}>
                  <View style={{}}>
                    {/<[a-z][\s\S]*>/i.test(productInfo?.summary) ? (
                      <HTMLView
                        value={productInfo?.summary.replace(/\n|&nbsp;/g, "")}
                        stylesheet={htmlstyle}
                      />
                    ) : (
                      <Text
                        style={[
                          Fonts.fontSizeSmall,
                          Fonts.fontWeightSmall,
                          { color: Colors.white, marginTop: "2%" },
                        ]}
                      >
                        {productInfo?.summary}
                      </Text>
                    )}
                  </View>
                  <View style={[Layout.rowHCenter, { marginTop: "5%" }]}>
                    <TouchableOpacity
                      style={[
                        {
                          width: 166,
                          height: 40,
                          borderColor: Colors.buttonBorderColor,
                          borderWidth: 1,
                          borderRadius: 8,
                          justifyContent: "center",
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
                            textAlign: "center",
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
                          justifyContent: "center",
                          paddingHorizontal: 10,
                          left: 10,
                        },
                      ]}
                      onPress={socialShare}
                    >
                      <Entypo
                        name="share"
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
                </View>
              </View>

              {/* <View style={{ marginTop: 10 }}>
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
                      marginTop: "1%",
                      opacity: Opacity.opacity,
                    },
                  ]}
                >
                  {productInfo?.studentTenure} months Course • English
                </Text>

                <View style={[Layout.row, Layout.alignItemsCenter]}>
                  <Star name="star" color={"#FFAB48"} size={10} />
                  <Text
                    style={[
                      Fonts.fontSizeTiny,
                      Fonts.fontWeightSmall,
                      { color: Colors.white, marginTop: "1%" },
                    ]}
                  >
                    {" "}
                    {productInfo.prodctRating} •
                  </Text>
                  <Text
                    style={[
                      Fonts.fontSizeTiny,
                      Fonts.fontWeightSmall,
                      { color: "#FFAB48", marginTop: "1%" },
                    ]}
                  >
                    {" "}
                    {productInfo?.noOfReview} students{" "}
                  </Text>
                  <Text
                    style={[
                      Fonts.fontSizeTiny,
                      Fonts.fontWeightSmall,
                      { color: Colors.white, marginTop: "1%" },
                    ]}
                  >
                    {productInfo?.reviewComment || "bought this pack"}
                  </Text>
                </View> 

                <Text
                  style={[
                    Fonts.fontSizeTiny,
                    Fonts.fontWeightTiny,
                    Fonts.poppinsItalic,
                    {
                      color: Colors.white,
                      marginTop: "1%",
                      opacity: Opacity.opacity,
                    },
                  ]}
                >
                  Launching on {launchDate}
                </Text>

              </View> */}

              {/* <View style={{ marginTop: "3%" }}>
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
                    value={productInfo?.productDescription}
                    stylesheet={htmlstyle}
                  />
                ) : (
                  <Text
                    style={[
                      Fonts.fontSizeSmall,
                      Fonts.fontWeightSmall,
                      { color: Colors.white, marginTop: "2%" },
                    ]}
                  >
                    {productInfo?.productDescription}
                  </Text>
                )}
              </View> */}

              <View
                style={[
                  styles.card,
                  Layout.fullWidth,
                  Layout.autoHeight,
                  {
                    backgroundColor: Colors.categoryScreenbuttonBackgroundColor,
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
                        { color: Colors.white, marginTop: "2%" },
                      ]}
                    >
                      {productInfo?.tableofContents}
                    </Text>
                  )}
                </View>
              </View>
              <View
                style={[
                  Layout.row,
                  Layout.justifyContentBetween,
                  Layout.alignItemsCenter,
                  { display: "flex", marginTop: "5%" },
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
                    <View style={{ marginLeft: "2%" }}>
                      <Text
                        style={[
                          Fonts.fontSizeExtraSmall,
                          Fonts.fontWeightSmall,
                          { color: Colors.white },
                        ]}
                      >
                        {selectedSubject || "All Subjects"}
                      </Text>
                    </View>
                    <View>
                      <Downarrow
                        name="angle-down"
                        color={Colors.downArrowColor}
                        size={20}
                        style={{ top: -3 }}
                      />
                    </View>
                  </TouchableOpacity>
                ) : null}
              </View>
              <View style={{ marginTop: "2%" }}>
                {productInfo?.serviceMapping?.map((ele, i) =>
                  ele.serviceItems.map((item) => (
                    <View
                      key={item.itemCode}
                      style={[Layout.row, { width: "92%" }]}
                    >
                      <View style={[Layout.rowCenter, { width: "92%" }]}>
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
                            {
                              color: Colors.streakTextColor,
                              marginLeft: "2%",
                            },
                          ]}
                        >
                          {item.itemCode.replace(/_/g, " ")} •
                        </Text>
                      </View>
                    </View>
                  ))
                )}
              </View>

              {/* {linkedAssessmentData?.length ? (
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
                      {ele.productDetails.map((sub) => (
                        <View key={sub.assessmentName} style={{ top: -10 }}>
                          <CommonButton
                            title={sub.assessmentName}
                            subTitle={sub.totalNoOfQuestions}
                            Question={<Text>Questions • </Text>}
                            time={sub.totalTime}
                            icon={
                              <Lock
                                name='lock-outline'
                                color={'#27D4FA'}
                                size={18}
                              />
                            }
                            titleColor={Colors.white}
                            subTitleColor={Colors.white}
                            subTitleOpacity={Opacity.opacity}
                          />
                        </View>
                      ))}
                    </View>
                  ))}
                </View>
              ) : (
                <View style={{ flex: 1, justifyContent: 'center' }}>
                  <Text
                    style={[
                      Fonts.fontSizeTiny,
                      Fonts.fontWeightLarge,
                      { color: Colors.white, textAlign: 'center' },
                    ]}
                  >
                    No Data Available
                  </Text>
                </View>
              )} */}

              <View>
                {allSubjectLinkedAssessmentData?.map((ele) => (
                  <View key={ele.assessmentType}>
                    <Text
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
                      {ele?.assessmentType.replace(/_/g, " ")}
                    </Text>
                    {ele?.assessmentType != "LIVE_MOCK_FULL_SYLLABUS" && (
                      <View>
                        {ele.productDetails.map((sub) => (
                          <View key={sub.assessmentName} style={{ top: -10 }}>
                            <CommonButton
                              title={sub.assessmentName}
                              subTitle={sub.totalNoOfQuestions}
                              Question={<Text>Questions • </Text>}
                              time={sub.totalTime}
                              icon={
                                <Lock
                                  name="lock-outline"
                                  color={"#27D4FA"}
                                  size={18}
                                />
                              }
                              titleColor={Colors.white}
                              subTitleColor={Colors.white}
                              subTitleOpacity={Opacity.opacity}
                            />
                          </View>
                        ))}
                      </View>
                    )}
                    {ele?.assessmentType === "LIVE_MOCK_FULL_SYLLABUS" && (
                      <View>
                        {ele.productDetails.map((sub) => (
                          <View key={sub.assessmentName} style={{ top: -10 }}>
                            <CommonButton
                              title={sub.assessmentName}
                              subTitle={<Text>Test will be</Text>}
                              // Question={<Text>Questions • </Text>}
                              // time={sub.totalTime}
                              formateDate={sub?.assessmentTimeLineStartDate}
                              live={
                                <View
                                  style={[
                                    {
                                      backgroundColor: "#FF575F",
                                      height: 18,
                                      width: 41,
                                      borderRadius: 2,
                                      justifyContent: "center",
                                      alignItems: "center",
                                      bottom: 1,
                                      marginLeft: "2%",
                                      marginRight: "3%",
                                    },
                                  ]}
                                >
                                  <Text
                                    style={[
                                      Fonts.fontSizeSmall,
                                      Fonts.fontWeightSmall,
                                      {
                                        color: Colors.white,
                                        textAlign: "center",
                                      },
                                    ]}
                                  >
                                    • Live
                                  </Text>
                                </View>
                              }
                              icon={
                                <Lock
                                  name="lock-outline"
                                  color={"#27D4FA"}
                                  size={18}
                                />
                              }
                              titleColor={Colors.white}
                              subTitleColor={Colors.white}
                              subTitleOpacity={Opacity.opacity}
                              // onPress={() => goToInstructionsScreen(ele)}
                            />
                          </View>
                        ))}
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
                        textAlign: "center",
                        marginTop: "10%",
                      },
                    ]}
                  >
                    No Data Found
                  </Text>
                )}
              </View>
              <View style={{ marginTop: "5%" }}>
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
                <View style={[{ paddingTop: "0%" }]}>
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
                          <View style={{ width: "95%" }}>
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
                              name="angle-up"
                              color={"#27D4FA"}
                              size={20}
                              style={{
                                bottom: 3,
                                color: Colors.buttonTextColor,
                              }}
                            />
                          ) : (
                            <FontAwesome
                              name="angle-down"
                              color={"#27D4FA"}
                              size={20}
                              style={{ color: Colors.buttonTextColor }}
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
            </View>
          </ScrollView>

          <View
            style={[
              styles.buttomView,
              Layout.row,
              Layout.alignItemsCenter,
              Layout.justifyContentBetween,
              { backgroundColor: Colors.bottomTabBackgroundColor },
            ]}
          >
            <View style={[Layout.rowHCenter, { marginTop: "4%" }]}>
              {productInfo?.totalPriceAfterDiscount !=
              productInfo?.totalPrice ? (
                <View style={[Layout.rowHCenter]}>
                  <Image
                    style={{
                      width: 18,
                      height: 18,
                      marginRight: "0%",
                      marginLeft: "4%",
                    }}
                    source={Images.header.coin}
                    resizeMode="contain"
                  />
                  <View style={styles.overlay} />
                  <Text style={[styles.text, { left: 2, color: "#FEE98D" }]}>
                    {Math.floor(productInfo?.totalPrice)}
                  </Text>
                </View>
              ) : null}

              <View style={[Layout.rowHCenter]}>
                <Image
                  style={{
                    width: 20,
                    height: 20,
                    // left: 10,
                  }}
                  source={Images.header.coin}
                  resizeMode="contain"
                />
                <Text
                  style={[
                    Fonts.fontSizeTiny,
                    Fonts.fontWeightLarge,
                    { left: 5, color: Colors.white },
                  ]}
                >
                  {Math.floor(productInfo?.totalPriceAfterDiscount)}
                </Text>
              </View>

              <View style={[Layout.rowHCenter]}>
                <Text
                  style={[
                    Fonts.fontSizeSmall,
                    Fonts.fontWeightSmall,
                    {
                      color: Colors.white,
                      opacity: Opacity.opacity,
                      top: 2,
                      left: 10,
                    },
                  ]}
                >
                  or
                </Text>
                <Text
                  style={[
                    Fonts.fontSizeTiny,
                    Fonts.fontWeightLarge,
                    { left: 15, color: Colors.white },
                  ]}
                >
                  ₹{Math.floor(productInfo?.totalPriceAfterDiscount)}
                </Text>
              </View>
            </View>

            <TouchableOpacity
              onPress={() => goToProductInfositeAfterEnrollScreen()}
            >
              <PrimaryGradient
                styleProp={[
                  styles.enrollBtn,
                  Layout.alignItemsCenter,
                  Layout.justifyContentCenter,
                ]}
              >
                <Text style={[Fonts.fontSizeRegular, Fonts.fontWeightLarge]}>
                  ENROL NOW
                </Text>
              </PrimaryGradient>
            </TouchableOpacity>
          </View>

          <AllSubjectBottomSheet
            setAllSubjectBottomSheetVisible={setAllSubjectBottomSheetVisible}
            allSubjectBottomSheetVisible={allSubjectBottomSheetVisible}
            productInfo={productInfo}
            getAssessmentsAsPerSubject={getAssessmentsAsPerSubject}
          />
        </View>
      )}
    </View>
  );
};

export default ProductInfositeBeforeEnrolling;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.screenBackgroundColor,
    width: "100%",
  },
  loader: {
    minHeight: "100%",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  card: {
    borderRadius: 6,
    borderWidth: 1,
    elevation: 2,
    marginTop: "3%",
  },
  arrowView: {
    borderRadius: 16,
    overflow: "hidden",
    width: "100%",
    height: "auto",
    borderWidth: 1,
    padding: "4%",
    marginTop: "3%",
  },
  TabButton: {
    height: 42,
    borderRadius: 12,
    paddingLeft: 22,
    paddingRight: 22,
    margin: 10,
    marginTop: 0,
    marginLeft: 0,
    marginBottom: 0,
    borderWidth: 1,
  },
  buttomView: {
    height: 90,
    borderTopRightRadius: 14,
    borderTopLeftRadius: 14,
    borderTopWidth: 1,
    padding: "5%",
    borderTopWidth: 2,
    borderColor: Colors.textGray,
  },
  enrollBtn: {
    height: 42,
    borderRadius: 7,
    backgroundColor: Colors.buttonBackgroundColor,
    paddingLeft: 20,
    paddingRight: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  overlay: {
    position: "absolute",
    backgroundColor: "white",
    height: 1,
    width: "100%",
  },
  horizontalLine: {
    width: "100%",
    height: 1,
    backgroundColor: "#373746",
    marginTop: "3%",
  },
});
