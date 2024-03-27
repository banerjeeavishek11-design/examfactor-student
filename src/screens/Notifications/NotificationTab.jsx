import { StyleSheet, Text, View, Image, ActivityIndicator } from "react-native";
import { TouchableOpacity } from "react-native-gesture-handler";
import React, { useState, useEffect, useRef } from "react";
import { Colors, Opacity } from "../../theme/Variables";
import { useTheme } from "../../hooks";
import { useNavigation, useRoute } from "@react-navigation/native";
import { Searchbar } from "react-native-paper";
import { ScrollView } from "react-native-gesture-handler";
import { CommonButton } from "../../theme";
import AntDesign from "react-native-vector-icons/AntDesign";
import Fontisto from "react-native-vector-icons/Fontisto";
import { MakepaymentBottomSheet } from "../../components";
import { useSelector } from "react-redux";
import { chaptersList } from "../../services/practiceService";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { getMyPurchasedProducts } from "../../services/studentService";
import Toast from "react-native-toast-message";
import { notifyMessage } from "../../utils/error-toast-API";
import Cross from "react-native-vector-icons/AntDesign";
import { userActivity } from "../../utils/userActivity";
import WebEngage from "react-native-webengage";

import subjectlistwithAll from '../../data/subjectlistwithAll'
import todo from '../../data/todo'
import completed from '../../data/completed'
import { CommonButtonTab } from "../../theme";
import TopTabNavigator from "../../navigators/TabNavigator/TopTabNavigator";


var webengage = new WebEngage();

const ChapterWisePreparation = () => {
    const { Layout, Images, Fonts, Common } = useTheme();
    const navigation = useNavigation();
    const [makePaymentBottomSheetVisible, setmakePaymentBottomSheetVisible] =
        useState(false);
    const [mainChapList, setMainChapList] = useState([]);
    const [chapterList, setChapterList] = useState(todo);
    const [mainLockedChapList, setMainLockedChapList] = useState([]);
    const [lockedChapList, setLockedChapList] = useState([]);
    const [locked, setLocked] = useState(true);
    const [loading, setLoading] = useState(false);
    const [searchText, setSearchText] = useState("");
    const routeParams = useRoute().params;


    const selectedGoals = useSelector(
        (state) => state.myGoalData.chooseMyGoalDataContainer
    );
    const getCoinFromRedux = useSelector(
        (state) => state.coinStore.coinContainer
    );
    const [selectedSubject, setSelectedSubject] = useState();
    const scrollViewRef = useRef(null);
    let lockedIndex = 1;

    // console.log('mainChapListtt',mainChapList);
    // console.log('chapterListttt',chapterList);

    // useEffect(() => {
    //   getProductsList();
    //   const tabPath = `/post-login/ChapterWisePreparation`;
    //   userActivity(tabPath);
    // }, []);

    useEffect(() => {
        if (selectedSubject?.subjectId) {
            setChapterList([]);
            setMainChapList([]);
            setMainLockedChapList([]);
            setLockedChapList([]);
            getChapterList();
        }
    }, [selectedSubject]);

    useEffect(() => {
        console.log("chap list", chapterList);
    }, [chapterList]);
    useEffect(() => {
        console.log("locked chap list", lockedChapList);
    }, [lockedChapList]);

    const getProductsList = async () => {
        // setLoading(true);
        // const accessToken = await AsyncStorage.getItem("accessToken");
        // try {
        //   const res = await getMyPurchasedProducts(accessToken);
        //   console.log("product data", res.data);
        //   res.data.forEach((ele) => {
        //     if (ele.prop)
        //       ele.prop.product.serviceMapping.forEach((val) => {
        //         if (val.type === "PRACTICE") {
        //           setLocked(false);
        //         }
        //       });
        //   });
        //   manageSelectedSubject();
        // } catch (error) {
        //   console.log("product list error", error);
        //   if (error?.response?.status === 401 || error.code === "invalid_grant") {
        //     navigation.reset({
        //       index: 0,
        //       routes: [{ name: "Login" }],
        //     });
        //     AsyncStorage.removeItem("accessToken");
        //     setLoading(false);
        //     notifyMessage("Login required");
        //   } else {
        //     notifyMessage("Something went wrong while fetching chapters");
        //     navigation.goBack();
        //   }
        // }
    };

    const getChapterList = async () => {
        // setLoading(true);
        // const accessToken = await AsyncStorage.getItem("accessToken");
        // try {
        //   const chapterData = await chaptersList(
        //     accessToken,
        //     selectedSubject.subjectId
        //   );
        //   chapterData.data.chapters.sort((a, b) => a.displaySeq - b.displaySeq);
        //   console.log("locked", locked);
        //   if (locked) {
        //     setChapterList([chapterData.data.chapters[0]]);
        //     setMainChapList([chapterData.data.chapters[0]]);
        //     const slicedAr = chapterData.data.chapters.slice(1);
        //     setMainLockedChapList(slicedAr);
        //     setLockedChapList(slicedAr);
        //   } else {
        //     setChapterList(chapterData.data.chapters);
        //     setMainChapList(chapterData.data.chapters);
        //   }
        //   setLoading(false);
        // } catch (error) {
        //   console.log("chapter list error", error);
        //   if (error?.response?.status === 401 || error.code === "invalid_grant") {
        //     navigation.reset({
        //       index: 0,
        //       routes: [{ name: "Login" }],
        //     });
        //     AsyncStorage.removeItem("accessToken");
        //     setLoading(false);
        //     notifyMessage("Login required");
        //   } else {
        //     notifyMessage("Something went wrong while fetching chapters");
        //     navigation.goBack();
        //   }
        // }
    };

    const manageSelectedSubject = () => {
        if (routeParams?.subjectCode) {
            const subject = selectedGoals[0].exams[0].subjects.filter(
                (val) => val.subjectId === routeParams.subjectCode
            )[0];
            setSelectedSubject(subject);
        } else {
            setSelectedSubject(selectedGoals[0].exams[0].subjects[0]);
        }
    };

    const goToCoinScreen = () => {
        navigation.navigate("Coins");
    };

    const handleButtonPress = (subject, index) => {
        console.log("subject", subject);
        webengage.track("course_selected", {
            course_name: subject.subjectId,
            course_url: "",
        });
        setSelectedSubject(subject);
        const buttonWidth = 100; // Adjust this value as needed for your button width
        const scrollX = index * buttonWidth; // Calculate the position to scroll to
        if (scrollViewRef.current) {
            scrollViewRef.current.scrollTo({ x: scrollX, y: 0, animated: true });
        }
    };


    const onSearchChapters = (search) => {
        setSearchText(search);
        const searchItem = todo.filter((val) =>
            val.chapter.toLowerCase().includes(search.toLowerCase())
        );
        const searchItemLocked = todo.filter((val) =>
            val.chapter.toLowerCase().includes(search.toLowerCase())
        );
        setChapterList(searchItem);
        // setLockedChapList(searchItemLocked);
    };

    // const onSearchChapters = (search) => {
    //   setSearchText(search);
    //   const searchItem = mainChapList.filter((val) =>
    //     val.chapterDesc.toLowerCase().includes(search.toLowerCase())
    //   );
    //   const searchItemLocked = mainLockedChapList.filter((val) =>
    //     val.chapterDesc.toLowerCase().includes(search.toLowerCase())
    //   );
    //   setChapterList(searchItem);
    //   setLockedChapList(searchItemLocked);
    // };

    const handleChapterSelect = (chaperDetails, chapterName) => {
        // navigation.navigate("CurrentChapters");
        navigation.navigate("CurrentChapters", {
            // chapterId: chapter.chapterid,
            chaperDetails,
            chapterName,
            // Add any other data you want to pass
        });
        //   webengage.track("assessment_initiated", {
        //     chapter_name: chapterName,
        //     course_name: chapter.subjectId,
        //     course_url: "",
        //     time: new Date(),
        //   });
    };

    // const handleChapterSelect = (chapter, chapterName) => {
    //   navigation.navigate("CurrentChapters", {
    //     subjectId: chapter.subjectId,
    //     unitId: chapter.unitId,
    //     chapterId: chapter.chapterId,
    //     chapterName,
    //   });
    //   webengage.track("assessment_initiated", {
    //     chapter_name: chapterName,
    //     course_name: chapter.subjectId,
    //     course_url: "",
    //     time: new Date(),
    //   });



    //call this method to show the payment bottom sheet
    const showPaymentModal = () => {
        setmakePaymentBottomSheetVisible(true);
    };

    const openToast = () => {
        Toast.show({
            type: "error",
            text2: "Something went wrong while fetching product details",
            position: "bottom",
        });
    };

    return (
        <View style={[Layout.container]}>
            <View style={[Layout.paddingForFullScreen]}>
                <View
                    style={[
                        Layout.rowHCenter,
                        Layout.justifyContentBetween,
                        Layout.display,
                    ]}
                >
                    <TouchableOpacity
                    //   onPress={() => navigation.goBack()}
                    >
                        <View
                            style={[Layout.row, Layout.alignItemsCenter, { display: "flex" }]}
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
                                    { color: Colors.streakTextColor, marginLeft: "3%" },
                                ]}
                            >
                                Notifications
                            </Text>
                        </View>
                    </TouchableOpacity>

                    <Image
                        style={{
                            width: 20,
                            height: 20,
                            top: -1,
                            tintColor: Colors.streakTextColor,
                        }}
                        source={Images.header.calender}
                        resizeMode={"contain"}
                    />

                </View>
                {/* this is for testing the payment functionality in practice */}
                {/* <TouchableOpacity onPress={openToast}>
          <Text style={{ color: "white" }}>Open Payment</Text>
        </TouchableOpacity> */}
                <ScrollView
                    ref={scrollViewRef}
                    horizontal={true}
                    showsHorizontalScrollIndicator={false}
                >
                    {/* {!searchText && ( */}
                    <View
                        style={{
                            paddingBottom: "2%",
                            marginTop: 10,
                            marginBottom: 5,
                            flexDirection: "row",
                        }}
                    >

                        {subjectlistwithAll.map((ele, i) => (
                            <TouchableOpacity
                                key={ele.subjectId}
                                style={[
                                    styles.button,
                                    {
                                        borderColor: Colors.buttonBorderColor,
                                        borderWidth: i === 0 ? 1 : 0,
                                    },
                                ]}
                            // onPress={() => {
                            //   handleButtonPress(ele, i);
                            // }}
                            >
                                <Text
                                    style={[
                                        i === 0 ? styles.activeButton : styles.buttonText,
                                        Fonts.fontWeightLarge,
                                    ]}
                                >
                                    {ele.subject}
                                </Text>
                            </TouchableOpacity>
                        ))}


                        {/* {selectedSubject?.subjectId &&
              selectedGoals[0].exams[0].subjects.map((ele, i) => (
                <TouchableOpacity
                  key={ele.subject}
                  style={[
                    styles.button,
                    {
                      borderColor: Colors.buttonBorderColor,
                      borderWidth:
                        ele.subjectId === selectedSubject.subjectId ? 1 : 0,
                    },
                  ]}
                  onPress={() => {
                    handleButtonPress(ele, i);
                  }}
                >
                  <Text
                    style={[
                      ele.subjectId === selectedSubject.subjectId
                        ? styles.activeButton
                        : styles.buttonText,
                      Fonts.fontWeightLarge,
                    ]}
                  >
                    {ele.subject}
                  </Text>
                </TouchableOpacity>
              ))} */}
                    </View>
                    {/* // )} */}
                </ScrollView>
                <View
                    style={{
                        marginTop: "4%",
                        paddingBottom: "4%",
                    }}
                >

                    <Text style={{ color: 'white', fontSize: 20, textAlign: 'center' }}>Here Home Work and Class Work Tab</Text>
                    <Text style={{ color: 'white', fontSize: 20, textAlign: 'center' }}>Here ToDo and Completed Tab</Text>


                </View>
                {loading ? (
                    <View style={[styles.loader]}>
                        <ActivityIndicator
                            size="large"
                            color={Colors.buttonBackgroundColor}
                        />
                    </View>
                ) : (
                    <ScrollView showsVerticalScrollIndicator={false}>

                        <View
                            style={{
                                paddingBottom: "60%",
                            }}
                        >

                            <View>
                                <Text style={[Fonts.fontSizeLarge, Fonts.fontWeightLarge, { color: Colors.streakTextColor }]}>
                                    {/* {`C${i + 1}: ${ele.chapter}`} */}
                                    TODAY
                                </Text>

                                {/* {chapterList.map((ele, i) => ( */}
                                <View
                                    // key={ele.chapterid} 
                                    style={[Layout.fullWidth, Layout.paddingForCard, { borderRadius: 4, backgroundColor: Colors.CardBackgroundColor, marginTop: '2%' }]}>
                                    <View style={[Layout.rowHCenter, Layout.justifyContentBetween, { width: '100%', paddingRight: 12, paddingBottom: 8, }]}>
                                        <View style={{ width: '80%' }}>
                                            <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightTiny, { color: Colors.white }]}>
                                                {/* {`C${i + 1}: ${ele.chapter}`} */}
                                                Topic: Introduction to Motion
                                            </Text>
                                            <Text style={[Fonts.fontSizeTooSmall, Fonts.fontWeightSmall, { color: Colors.streakTextColor }]}>
                                                {/* {`Estimate time:${ele.time}`} */}
                                                Activated on Aug 28, 2023
                                            </Text>
                                        </View>

                                        <TouchableOpacity
                                        // onPress={() =>
                                        //     handleChapterSelect(
                                        //         ele.chapterchildren,
                                        //         `C${i + 1}: ${ele.chapter}`
                                        //     )
                                        // }

                                        // onPress={() =>
                                        //   handleChapterSelect(
                                        //     ele,
                                        //     `C${i + 1}: ${ele.chapter}`
                                        //   )
                                        // }
                                        >
                                            <AntDesign
                                                name="arrowright"
                                                color={"#27D4FA"}
                                                size={20}
                                            // style={{right:10 }}
                                            />
                                        </TouchableOpacity>
                                    </View>

                                    <View style={[{ width: '100%', borderTopWidth: 2, borderTopColor: 'black', paddingTop: 8, paddingRight: 12, }]} >
                                        <Text style={[Fonts.fontSizeRegular, Fonts.fontWeightRegular, { color: Colors.streakTextColor }]}>
                                            C2: Force & Laws of Motion
                                        </Text>
                                    </View>

                                    {/* {ele.chapterchildren &&
                                            ele.chapterchildren.map((el, i) => {
                                                return (
                                                    <View key={el.topicid} style={[Layout.fullWidth, Layout.paddingForCard, {
                                                        marginTop: '4%',
                                                        height: 55, borderRadius: 4, backgroundColor: '#09070E'
                                                    }]}>
                                                        <Text style={[Fonts.fontSizeSmall, Fonts.fontWeightSmall, { color: Colors.white }]}>{`Topic: ${el.topicname}`}</Text>
                                                        <Text style={[Fonts.fontSizeTooSmall, Fonts.fontWeightSmall, { color: Colors.streakTextColor }]}>{el.timestatus}</Text>
                                                    </View>
                                                )
                                            })} */}
                                </View>


                                <View
                                    // key={ele.chapterid} 
                                    style={[Layout.fullWidth, Layout.paddingForCard, { borderRadius: 4, backgroundColor: Colors.CardBackgroundColor, marginTop: '2%' }]}>
                                    <View style={[Layout.rowHCenter, Layout.justifyContentBetween, { width: '100%', paddingRight: 12, paddingBottom: 8, }]}>
                                        <View style={{ width: '80%' }}>
                                            <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightTiny, { color: Colors.white }]}>
                                                {/* {`C${i + 1}: ${ele.chapter}`} */}
                                                Topic: Rate of Motion
                                            </Text>
                                            <Text style={[Fonts.fontSizeTooSmall, Fonts.fontWeightSmall, { color: Colors.streakTextColor }]}>
                                                {/* {`Estimate time:${ele.time}`} */}
                                                Reminded on Aug25, 2023
                                            </Text>
                                        </View>

                                        <TouchableOpacity
                                        // onPress={() =>
                                        //     handleChapterSelect(
                                        //         ele.chapterchildren,
                                        //         `C${i + 1}: ${ele.chapter}`
                                        //     )
                                        // }

                                        // onPress={() =>
                                        //   handleChapterSelect(
                                        //     ele,
                                        //     `C${i + 1}: ${ele.chapter}`
                                        //   )
                                        // }
                                        >
                                            <AntDesign
                                                name="arrowright"
                                                color={"#27D4FA"}
                                                size={20}
                                            // style={{right:10 }}
                                            />
                                        </TouchableOpacity>
                                    </View>

                                    <View style={[{ width: '100%', borderTopWidth: 2, borderTopColor: 'black', paddingTop: 8, paddingRight: 12, }]} >
                                        <Text style={[Fonts.fontSizeRegular, Fonts.fontWeightRegular, { color: Colors.streakTextColor }]}>
                                            C1: Motion
                                        </Text>
                                    </View>




                                    {/* {ele.chapterchildren &&
                                            ele.chapterchildren.map((el, i) => {
                                                return (
                                                    <View key={el.topicid} style={[Layout.fullWidth, Layout.paddingForCard, {
                                                        marginTop: '4%',
                                                        height: 55, borderRadius: 4, backgroundColor: '#09070E'
                                                    }]}>
                                                        <Text style={[Fonts.fontSizeSmall, Fonts.fontWeightSmall, { color: Colors.white }]}>{`Topic: ${el.topicname}`}</Text>
                                                        <Text style={[Fonts.fontSizeTooSmall, Fonts.fontWeightSmall, { color: Colors.streakTextColor }]}>{el.timestatus}</Text>
                                                    </View>
                                                )
                                            })} */}
                                </View>

                                {/* ))} */}
                            </View>


                            <View>
                                <Text style={[Fonts.fontSizeLarge, Fonts.fontWeightLarge, { paddingTop: 12, color: Colors.streakTextColor }]}>
                                    {/* {`C${i + 1}: ${ele.chapter}`} */}
                                    YESTERDAY
                                </Text>

                                {/* {chapterList.map((ele, i) => ( */}
                                <View
                                    // key={ele.chapterid} 
                                    style={[Layout.fullWidth, Layout.paddingForCard, { borderRadius: 4, backgroundColor: Colors.CardBackgroundColor, marginTop: '2%' }]}>
                                    <View style={[Layout.rowHCenter, Layout.justifyContentBetween, { width: '100%', paddingRight: 12, paddingBottom: 8, }]}>
                                        <View style={{ width: '80%' }}>
                                            <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightTiny, { color: Colors.white }]}>
                                                {/* {`C${i + 1}: ${ele.chapter}`} */}
                                                Topic: Introduction to Real Numbers
                                            </Text>
                                            <Text style={[Fonts.fontSizeTooSmall, Fonts.fontWeightSmall, { color: Colors.streakTextColor }]}>
                                                {/* {`Estimate time:${ele.time}`} */}
                                                Reminded on Aug 24, 2023
                                            </Text>
                                        </View>

                                        <TouchableOpacity
                                        // onPress={() =>
                                        //     handleChapterSelect(
                                        //         ele.chapterchildren,
                                        //         `C${i + 1}: ${ele.chapter}`
                                        //     )
                                        // }

                                        // onPress={() =>
                                        //   handleChapterSelect(
                                        //     ele,
                                        //     `C${i + 1}: ${ele.chapter}`
                                        //   )
                                        // }
                                        >
                                            <AntDesign
                                                name="arrowright"
                                                color={"#27D4FA"}
                                                size={20}
                                            // style={{right:10 }}
                                            />
                                        </TouchableOpacity>
                                    </View>

                                    <View style={[{ width: '100%', borderTopWidth: 2, borderTopColor: 'black', paddingTop: 8, paddingRight: 12, }]} >
                                        <Text style={[Fonts.fontSizeRegular, Fonts.fontWeightRegular, { color: Colors.streakTextColor }]}>
                                            C2: Number Systems
                                        </Text>
                                    </View>

                                    {/* {ele.chapterchildren &&
                                            ele.chapterchildren.map((el, i) => {
                                                return (
                                                    <View key={el.topicid} style={[Layout.fullWidth, Layout.paddingForCard, {
                                                        marginTop: '4%',
                                                        height: 55, borderRadius: 4, backgroundColor: '#09070E'
                                                    }]}>
                                                        <Text style={[Fonts.fontSizeSmall, Fonts.fontWeightSmall, { color: Colors.white }]}>{`Topic: ${el.topicname}`}</Text>
                                                        <Text style={[Fonts.fontSizeTooSmall, Fonts.fontWeightSmall, { color: Colors.streakTextColor }]}>{el.timestatus}</Text>
                                                    </View>
                                                )
                                            })} */}
                                </View>


                                <View
                                    // key={ele.chapterid} 
                                    style={[Layout.fullWidth, Layout.paddingForCard, { borderRadius: 4, backgroundColor: Colors.CardBackgroundColor, marginTop: '2%' }]}>
                                    <View style={[Layout.rowHCenter, Layout.justifyContentBetween, { width: '100%', paddingRight: 12, paddingBottom: 8, }]}>
                                        <View style={{ width: '80%' }}>
                                            <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightTiny, { color: Colors.white }]}>
                                                {/* {`C${i + 1}: ${ele.chapter}`} */}
                                                Topic: Operations on Irrational Numbers
                                            </Text>
                                            <Text style={[Fonts.fontSizeTooSmall, Fonts.fontWeightSmall, { color: Colors.streakTextColor }]}>
                                                {/* {`Estimate time:${ele.time}`} */}
                                                Activated on Aug 24, 2023
                                            </Text>
                                        </View>

                                        <TouchableOpacity
                                        // onPress={() =>
                                        //     handleChapterSelect(
                                        //         ele.chapterchildren,
                                        //         `C${i + 1}: ${ele.chapter}`
                                        //     )
                                        // }

                                        // onPress={() =>
                                        //   handleChapterSelect(
                                        //     ele,
                                        //     `C${i + 1}: ${ele.chapter}`
                                        //   )
                                        // }
                                        >
                                            <AntDesign
                                                name="arrowright"
                                                color={"#27D4FA"}
                                                size={20}
                                            // style={{right:10 }}
                                            />
                                        </TouchableOpacity>
                                    </View>

                                    <View style={[{ width: '100%', borderTopWidth: 2, borderTopColor: 'black', paddingTop: 8, paddingRight: 12, }]} >
                                        <Text style={[Fonts.fontSizeRegular, Fonts.fontWeightRegular, { color: Colors.streakTextColor }]}>
                                            C1: Number Systems
                                        </Text>
                                    </View>




                                    {/* {ele.chapterchildren &&
                                            ele.chapterchildren.map((el, i) => {
                                                return (
                                                    <View key={el.topicid} style={[Layout.fullWidth, Layout.paddingForCard, {
                                                        marginTop: '4%',
                                                        height: 55, borderRadius: 4, backgroundColor: '#09070E'
                                                    }]}>
                                                        <Text style={[Fonts.fontSizeSmall, Fonts.fontWeightSmall, { color: Colors.white }]}>{`Topic: ${el.topicname}`}</Text>
                                                        <Text style={[Fonts.fontSizeTooSmall, Fonts.fontWeightSmall, { color: Colors.streakTextColor }]}>{el.timestatus}</Text>
                                                    </View>
                                                )
                                            })} */}
                                </View>

                                <View
                                    // key={ele.chapterid} 
                                    style={[Layout.fullWidth, Layout.paddingForCard, { borderRadius: 4, backgroundColor: Colors.CardBackgroundColor, marginTop: '2%' }]}>
                                    <View style={[Layout.rowHCenter, Layout.justifyContentBetween, { width: '100%', paddingRight: 12, paddingBottom: 8, }]}>
                                        <View style={{ width: '80%' }}>
                                            <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightTiny, { color: Colors.white }]}>
                                                {/* {`C${i + 1}: ${ele.chapter}`} */}
                                                Topic: Operations on Irrational Numbers
                                            </Text>
                                            <Text style={[Fonts.fontSizeTooSmall, Fonts.fontWeightSmall, { color: Colors.streakTextColor }]}>
                                                {/* {`Estimate time:${ele.time}`} */}
                                                Activated on Aug 24, 2023
                                            </Text>
                                        </View>

                                        <TouchableOpacity
                                        // onPress={() =>
                                        //     handleChapterSelect(
                                        //         ele.chapterchildren,
                                        //         `C${i + 1}: ${ele.chapter}`
                                        //     )
                                        // }

                                        // onPress={() =>
                                        //   handleChapterSelect(
                                        //     ele,
                                        //     `C${i + 1}: ${ele.chapter}`
                                        //   )
                                        // }
                                        >
                                            <AntDesign
                                                name="arrowright"
                                                color={"#27D4FA"}
                                                size={20}
                                            // style={{right:10 }}
                                            />
                                        </TouchableOpacity>
                                    </View>

                                   




                                    {/* {ele.chapterchildren &&
                                            ele.chapterchildren.map((el, i) => {
                                                return (
                                                    <View key={el.topicid} style={[Layout.fullWidth, Layout.paddingForCard, {
                                                        marginTop: '4%',
                                                        height: 55, borderRadius: 4, backgroundColor: '#09070E'
                                                    }]}>
                                                        <Text style={[Fonts.fontSizeSmall, Fonts.fontWeightSmall, { color: Colors.white }]}>{`Topic: ${el.topicname}`}</Text>
                                                        <Text style={[Fonts.fontSizeTooSmall, Fonts.fontWeightSmall, { color: Colors.streakTextColor }]}>{el.timestatus}</Text>
                                                    </View>
                                                )
                                            })} */}
                                </View>




                                {/* ))} */}
                            </View>


                            <View>
                                <Text style={[Fonts.fontSizeLarge, Fonts.fontWeightLarge, { paddingTop: 12, color: Colors.streakTextColor }]}>
                                    {/* {`C${i + 1}: ${ele.chapter}`} */}
                                    EARLIER
                                </Text>

                                {/* {chapterList.map((ele, i) => ( */}
                                <View
                                    // key={ele.chapterid} 
                                    style={[Layout.fullWidth, Layout.paddingForCard, { borderRadius: 4, backgroundColor: Colors.CardBackgroundColor, marginTop: '2%' }]}>
                                    <View style={[Layout.rowHCenter, Layout.justifyContentBetween, { width: '100%', paddingRight: 12, paddingBottom: 8, }]}>
                                        <View style={{ width: '80%' }}>
                                            <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightTiny, { color: Colors.white }]}>
                                                {/* {`C${i + 1}: ${ele.chapter}`} */}
                                                Topic: Introduction to Real Numbers
                                            </Text>
                                            <Text style={[Fonts.fontSizeTooSmall, Fonts.fontWeightSmall, { color: Colors.streakTextColor }]}>
                                                {/* {`Estimate time:${ele.time}`} */}
                                                Reminded on Aug 24, 2023
                                            </Text>
                                        </View>

                                        <TouchableOpacity
                                        // onPress={() =>
                                        //     handleChapterSelect(
                                        //         ele.chapterchildren,
                                        //         `C${i + 1}: ${ele.chapter}`
                                        //     )
                                        // }

                                        // onPress={() =>
                                        //   handleChapterSelect(
                                        //     ele,
                                        //     `C${i + 1}: ${ele.chapter}`
                                        //   )
                                        // }
                                        >
                                            <AntDesign
                                                name="arrowright"
                                                color={"#27D4FA"}
                                                size={20}
                                            // style={{right:10 }}
                                            />
                                        </TouchableOpacity>
                                    </View>

                                    <View style={[{ width: '100%', borderTopWidth: 2, borderTopColor: 'black', paddingTop: 8, paddingRight: 12, }]} >
                                        <Text style={[Fonts.fontSizeRegular, Fonts.fontWeightRegular, { color: Colors.streakTextColor }]}>
                                            C2: Number Systems
                                        </Text>
                                    </View>

                                    {/* {ele.chapterchildren &&
                                            ele.chapterchildren.map((el, i) => {
                                                return (
                                                    <View key={el.topicid} style={[Layout.fullWidth, Layout.paddingForCard, {
                                                        marginTop: '4%',
                                                        height: 55, borderRadius: 4, backgroundColor: '#09070E'
                                                    }]}>
                                                        <Text style={[Fonts.fontSizeSmall, Fonts.fontWeightSmall, { color: Colors.white }]}>{`Topic: ${el.topicname}`}</Text>
                                                        <Text style={[Fonts.fontSizeTooSmall, Fonts.fontWeightSmall, { color: Colors.streakTextColor }]}>{el.timestatus}</Text>
                                                    </View>
                                                )
                                            })} */}
                                </View>


                                <View
                                    // key={ele.chapterid} 
                                    style={[Layout.fullWidth, Layout.paddingForCard, { borderRadius: 4, backgroundColor: Colors.CardBackgroundColor, marginTop: '2%', }]}>
                                    <View style={[Layout.rowHCenter, Layout.justifyContentBetween, { width: '100%', paddingRight: 12, paddingBottom: 8, }]}>
                                        <View style={{ width: '80%' }}>
                                            <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightTiny, { color: Colors.white }]}>
                                                {/* {`C${i + 1}: ${ele.chapter}`} */}
                                                Topic: Operations on Irrational Numbers
                                            </Text>
                                            <Text style={[Fonts.fontSizeTooSmall, Fonts.fontWeightSmall, { color: Colors.streakTextColor }]}>
                                                {/* {`Estimate time:${ele.time}`} */}
                                                Activated on Aug 24, 2023
                                            </Text>
                                        </View>

                                        <TouchableOpacity
                                        // onPress={() =>
                                        //     handleChapterSelect(
                                        //         ele.chapterchildren,
                                        //         `C${i + 1}: ${ele.chapter}`
                                        //     )
                                        // }

                                        // onPress={() =>
                                        //   handleChapterSelect(
                                        //     ele,
                                        //     `C${i + 1}: ${ele.chapter}`
                                        //   )
                                        // }
                                        >
                                            <AntDesign
                                                name="arrowright"
                                                color={"#27D4FA"}
                                                size={20}
                                            // style={{right:10 }}
                                            />
                                        </TouchableOpacity>
                                    </View>

                                    <View style={[{ width: '100%', borderTopWidth: 2, borderTopColor: 'black', paddingTop: 8, paddingRight: 12,paddingBottom:0 }]} >
                                        <Text style={[Fonts.fontSizeRegular, Fonts.fontWeightRegular, { color: Colors.streakTextColor }]}>
                                            C1: Number Systems
                                        </Text>
                                    </View>




                                    {/* {ele.chapterchildren &&
                                            ele.chapterchildren.map((el, i) => {
                                                return (
                                                    <View key={el.topicid} style={[Layout.fullWidth, Layout.paddingForCard, {
                                                        marginTop: '4%',
                                                        height: 55, borderRadius: 4, backgroundColor: '#09070E'
                                                    }]}>
                                                        <Text style={[Fonts.fontSizeSmall, Fonts.fontWeightSmall, { color: Colors.white }]}>{`Topic: ${el.topicname}`}</Text>
                                                        <Text style={[Fonts.fontSizeTooSmall, Fonts.fontWeightSmall, { color: Colors.streakTextColor }]}>{el.timestatus}</Text>
                                                    </View>
                                                )
                                            })} */}
                                </View>

                                <View
                                    // key={ele.chapterid} 
                                    style={[Layout.fullWidth, Layout.paddingForCard, { borderRadius: 4, backgroundColor: Colors.CardBackgroundColor, marginTop: '2%' }]}>
                                    <View style={[Layout.rowHCenter, Layout.justifyContentBetween, { width: '100%', paddingRight: 12, paddingBottom: 8, }]}>
                                        <View style={{ width: '80%' }}>
                                            <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightTiny, { color: Colors.white }]}>
                                                {/* {`C${i + 1}: ${ele.chapter}`} */}
                                                Topic: Operations on Irrational Numbers
                                            </Text>
                                            <Text style={[Fonts.fontSizeTooSmall, Fonts.fontWeightSmall, { color: Colors.streakTextColor }]}>
                                                {/* {`Estimate time:${ele.time}`} */}
                                                Activated on Aug 24, 2023
                                            </Text>
                                        </View>

                                        <TouchableOpacity
                                        // onPress={() =>
                                        //     handleChapterSelect(
                                        //         ele.chapterchildren,
                                        //         `C${i + 1}: ${ele.chapter}`
                                        //     )
                                        // }

                                        // onPress={() =>
                                        //   handleChapterSelect(
                                        //     ele,
                                        //     `C${i + 1}: ${ele.chapter}`
                                        //   )
                                        // }
                                        >
                                            <AntDesign
                                                name="arrowright"
                                                color={"#27D4FA"}
                                                size={20}
                                            // style={{right:10 }}
                                            />
                                        </TouchableOpacity>
                                    </View>

                                   




                                    {/* {ele.chapterchildren &&
                                            ele.chapterchildren.map((el, i) => {
                                                return (
                                                    <View key={el.topicid} style={[Layout.fullWidth, Layout.paddingForCard, {
                                                        marginTop: '4%',
                                                        height: 55, borderRadius: 4, backgroundColor: '#09070E'
                                                    }]}>
                                                        <Text style={[Fonts.fontSizeSmall, Fonts.fontWeightSmall, { color: Colors.white }]}>{`Topic: ${el.topicname}`}</Text>
                                                        <Text style={[Fonts.fontSizeTooSmall, Fonts.fontWeightSmall, { color: Colors.streakTextColor }]}>{el.timestatus}</Text>
                                                    </View>
                                                )
                                            })} */}
                                </View>




                                {/* ))} */}
                            </View>

                            {/* <View>
                {todo.map(todo => (
                  <View key={todo.chapterid}>
                    <Text style={{fontSize:22, color:'white'}}>{todo.chapter}</Text>
                    <Text style={{fontSize:12, color:'white'}}>{todo.time}</Text>

                    {todo.children && todo.children.map(child => (
                      <View key={child.topicid}>
                        <Text style={{fontSize:16, color:'gray'}}>{child.topicname}</Text>
                        <Text style={{fontSize:16, color:'gray'}}>{child.status}</Text>
                        <Text style={{fontSize:16, color:'gray'}}>{child.timestatus}</Text>
                      </View>
                    ))}
                  </View>
                ))}
              </View> */}




                            {/* <View>
                {chapterList &&
                  chapterList.map((ele, i) => (
                    <View key={ele.chapterId}>
                      <CommonButton
                        title={`C${i + 1}: ${ele.chapterDesc}`}
                        timeSubTitle={`Estimated time: ${ele.estimatedDuration} mins `}
                        icon={
                          <AntDesign
                            name="arrowright"
                            color={"#27D4FA"}
                            size={20}
                          // style={{ top: -14 }}
                          />
                        }
                        titleColor={Colors.white}
                        timeSubTitleColor={Colors.streakTextColor}
                        onPress={() =>
                          handleChapterSelect(
                            ele,
                            `C${i + 1}: ${ele.chapterDesc}`
                          )
                        }
                      />
                    </View>
                  ))}
              </View>  */}
                            {lockedChapList?.length ? (
                                <View>
                                    <View
                                        style={[
                                            Layout.display,
                                            Layout.row,
                                            Layout.justifyContentBetween,
                                            Layout.alignItemsCenter,
                                            { marginTop: "5%" },
                                        ]}
                                    >
                                        <Text
                                            style={[
                                                Fonts.fontSizeExtraSmall,
                                                Fonts.fontWeightLarge,
                                                { color: Colors.white, opacity: Opacity.opacity },
                                            ]}
                                        >
                                            GET UNLIMITED ACCESS
                                        </Text>
                                        <TouchableOpacity onPress={showPaymentModal}>
                                            <Text
                                                style={[
                                                    Fonts.fontWeightTiny,
                                                    Fonts.fontWeightLarge,
                                                    { color: Colors.buttonTextColor, marginRight: 5 },
                                                ]}
                                            >
                                                UPGRADE NOW
                                            </Text>
                                        </TouchableOpacity>
                                    </View>
                                    {lockedChapList &&
                                        lockedChapList.map((ele) => {
                                            lockedIndex += 1;
                                            return (
                                                <View key={ele.chapterId}>
                                                    <CommonButton
                                                        title={`C${lockedIndex}: ${ele.chapterDesc}`}
                                                        timeSubTitle={`Estimated time: ${ele.estimatedDuration} mins `}
                                                        icon={
                                                            <Fontisto
                                                                name="locked"
                                                                color={"#27D4FA"}
                                                                size={15}
                                                            // style={{ top: -14 }}
                                                            />
                                                        }
                                                        titleColor={Colors.white}
                                                        timeSubTitleColor={Colors.streakTextColor}
                                                        onPress={showPaymentModal}
                                                    />
                                                </View>
                                            );
                                        })}
                                </View>
                            ) : null}
                        </View>
                    </ScrollView>
                )}
            </View>
            <MakepaymentBottomSheet
                setmakePaymentBottomSheetVisible={setmakePaymentBottomSheetVisible}
                makePaymentBottomSheetVisible={makePaymentBottomSheetVisible}
                keyFeature={"PRACTICE"}
            />
        </View>
    );

}

export default ChapterWisePreparation;

const styles = StyleSheet.create({
    loader: {
        marginTop: "50%",
        justifyContent: "center",
        alignItems: "center",
    },
    button: {
        height: 42,
        borderRadius: 12,
        backgroundColor: Colors.CardBackgroundColor,
        paddingLeft: 22,
        paddingRight: 22,
        alignItems: "center",
        justifyContent: "center",
        margin: 6,
        marginLeft: 0,
        marginTop: 0,
        borderWidth: 1,
        borderColor: Colors.CardBackgroundColor,
    },
    activeButton: {
        color: Colors.buttonBorderColor,
    },
    buttonText: {
        color: Colors.white,
        opacity: Opacity.opacity,
    },
    divider: {
        height: 1,
        backgroundColor: "#0B0B18",
    },
});
