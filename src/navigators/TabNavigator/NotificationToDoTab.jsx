import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import React from "react";
import { useTheme } from "../../hooks";
import AntDesign from "react-native-vector-icons/AntDesign";
import { Colors } from "../../theme/Variables";

const NotificationToDoTab = () => {
  const { Layout, Images, Fonts, Common } = useTheme();
  return (
    <View style={[Layout.paddingForFullScreen, { paddingTop: "0%" }]}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View>
          <View>
            <Text
              style={[
                Fonts.fontSizeTiny,
                Fonts.fontWeightLarge,
                { color: Colors.streakTextColor },
              ]}
            >
              TODAY
            </Text>

            <View
              style={[
                Layout.fullWidth,
                Layout.paddingForCard,
                {
                  borderRadius: 4,
                  backgroundColor: Colors.CardBackgroundColor,
                  // backgroundColor:'cyan',
                  marginTop: "5%",
                },
              ]}
            >
              <View
                style={[
                  Layout.rowHCenter,
                  Layout.justifyContentBetween,
                  { width: "100%", paddingRight: 12, paddingBottom: 8, },
                ]}
              >

                <View style={{ width: "80%" }}>
                  <Text
                    style={[
                      Fonts.fontSizeTiny,
                      Fonts.fontWeightSmall,
                      { color: Colors.white },
                    ]}
                  >
                    Topic: Introduction to Motion
                  </Text>
                  <Text
                    style={[
                      Fonts.fontSizeTooSmall,
                      Fonts.fontWeightSmall,
                      { color: Colors.streakTextColor },
                    ]}
                  >
                    Activated on Aug 28, 2023
                  </Text>
                </View>

                <TouchableOpacity>
                  <AntDesign name="arrowright" color={"#27D4FA"} size={20} />
                </TouchableOpacity>
              </View>

              <View style={styles.divider} />
              {/* <View>
                <Text style={{color:'white'}}>Divider</Text>
              </View> */}

              <View
                style={[
                  {
                    width: "100%",
                    // borderTopWidth: 2,
                    // borderTopColor: "black",
                    marginTop: 4,
                    paddingRight: 12,
                    paddingVertical:'1%'
                    // backgroundColor:'red'
                  },
                ]}
              >
                <Text
                  style={[
                    Fonts.fontSizeTiny,
                    Fonts.fontWeightLarge,
                    { color: Colors.streakTextColor },
                  ]}
                >
                  C2: Force & Laws of Motion
                </Text>
              </View>

              <Text
                style={[
                  Fonts.fontSizeSmall,
                  Fonts.fontWeightRegular,
                  {
                    marginBottom: 4,
                    paddingHorizontal: 5,
                    borderRadius: 4,
                    backgroundColor: "#3DD598",
                    color: "#09070E",
                    position: "absolute",
                    top: -10,
                    left: 10,
                  },
                ]}
              >
                Recently Activated
              </Text>
            </View>

            <View
              style={[
                Layout.fullWidth,
                Layout.paddingForCard,
                {
                  borderRadius: 4,
                  backgroundColor: Colors.CardBackgroundColor,
                  marginTop: "5%",
                },
              ]}
            >
              <View
                style={[
                  Layout.rowHCenter,
                  Layout.justifyContentBetween,
                  { width: "100%", paddingRight: 12, paddingBottom: 8 },
                ]}
              >
                <View style={{ width: "80%" }}>
                  <Text
                    style={[
                      Fonts.fontSizeTiny,
                      Fonts.fontWeightTiny,
                      { color: Colors.white },
                    ]}
                  >
                    Topic: Rate of Motion
                  </Text>
                  <Text
                    style={[
                      Fonts.fontSizeTooSmall,
                      Fonts.fontWeightSmall,
                      { color: Colors.streakTextColor },
                    ]}
                  >
                    Reminded on Aug25, 2023
                  </Text>
                </View>

                <TouchableOpacity>
                  <AntDesign name="arrowright" color={"#27D4FA"} size={20} />
                </TouchableOpacity>
              </View>
              <View style={styles.divider} />

              <View
                style={[
                  {
                    width: "100%",
                    // borderTopWidth: 2,
                    // borderTopColor: "black",
                    paddingTop: 8,
                    paddingRight: 12,
                    paddingVertical:'1%'

                  },
                ]}
              >
                <Text
                  style={[
                    Fonts.fontSizeTiny,
                    Fonts.fontWeightLarge,
                    { color: Colors.streakTextColor },
                  ]}
                >
                  C1: Motion
                </Text>
              </View>
              <Text
                style={[
                  Fonts.fontSizeSmall,
                  Fonts.fontWeightRegular,
                  {
                    marginBottom: 4,
                    paddingHorizontal: 5,
                    borderRadius: 4,
                    backgroundColor: "#D6872A",
                    color: "#FFFFFF",
                    position: "absolute",
                    top: -10,
                    left: 10,
                  },
                ]}
              >
                Reminded
              </Text>
            </View>
          </View>

          <View>
            <Text
              style={[
                Fonts.fontSizeTiny,
                Fonts.fontWeightLarge,
                { paddingTop: 12, color: Colors.streakTextColor },
              ]}
            >
              YESTERDAY
            </Text>

            <View
              style={[
                Layout.fullWidth,
                Layout.paddingForCard,
                {
                  borderRadius: 4,
                  backgroundColor: Colors.CardBackgroundColor,
                  marginTop: "5%",
                },
              ]}
            >
              <View
                style={[
                  Layout.rowHCenter,
                  Layout.justifyContentBetween,
                  { width: "100%", paddingRight: 12, paddingBottom: 8 },
                ]}
              >
                <View style={{ width: "80%" }}>
                  <Text
                    style={[
                      Fonts.fontSizeTiny,
                      Fonts.fontWeightTiny,
                      { color: Colors.white },
                    ]}
                  >
                    Topic: Introduction to Real Numbers
                  </Text>
                  <Text
                    style={[
                      Fonts.fontSizeTooSmall,
                      Fonts.fontWeightSmall,
                      { color: Colors.streakTextColor },
                    ]}
                  >
                    Reminded on Aug 24, 2023
                  </Text>
                </View>

                <TouchableOpacity>
                  <AntDesign name="arrowright" color={"#27D4FA"} size={20} />
                </TouchableOpacity>
              </View>
              <View style={styles.divider} />

              <View
                style={[
                  {
                    width: "100%",
                    // borderTopWidth: 2,
                    // borderTopColor: "black",
                    paddingTop: 8,
                    paddingRight: 12,
                    paddingVertical:'1%'

                  },
                ]}
              >
                <Text
                  style={[
                    Fonts.fontSizeTiny,
                    Fonts.fontWeightLarge,
                    { color: Colors.streakTextColor },
                  ]}
                >
                  C2: Number Systems
                </Text>
              </View>
              <Text
                style={[
                  Fonts.fontSizeSmall,
                  Fonts.fontWeightRegular,
                  {
                    marginBottom: 4,
                    paddingHorizontal: 5,
                    borderRadius: 4,
                    backgroundColor: "#D6872A",
                    color: "#FFFFFF",
                    position: "absolute",
                    top: -10,
                    left: 10,
                  },
                ]}
              >
                Reminded
              </Text>
            </View>

            <View
              style={[
                Layout.fullWidth,
                Layout.paddingForCard,
                {
                  borderRadius: 4,
                  backgroundColor: Colors.CardBackgroundColor,
                  marginTop: "5%",
                },
              ]}
            >
              <View
                style={[
                  Layout.rowHCenter,
                  Layout.justifyContentBetween,
                  { width: "100%", paddingRight: 12, paddingBottom: 8 },
                ]}
              >
                <View style={{ width: "80%" }}>
                  <Text
                    style={[
                      Fonts.fontSizeTiny,
                      Fonts.fontWeightTiny,
                      { color: Colors.white },
                    ]}
                  >
                    Topic: Operations on Irrational Numbers
                  </Text>
                  <Text
                    style={[
                      Fonts.fontSizeTooSmall,
                      Fonts.fontWeightSmall,
                      { color: Colors.streakTextColor },
                    ]}
                  >
                    Activated on Aug 24, 2023
                  </Text>
                </View>

                <TouchableOpacity>
                  <AntDesign name="arrowright" color={"#27D4FA"} size={20} />
                </TouchableOpacity>
              </View>
              <View style={styles.divider} />

              <View
                style={[
                  {
                    width: "100%",
                    // borderTopWidth: 2,
                    // borderTopColor: "black",
                    paddingTop: 8,
                    paddingRight: 12,
                    paddingVertical:'1%'

                  },
                ]}
              >
                <Text
                  style={[
                    Fonts.fontSizeTiny,
                    Fonts.fontWeightLarge,
                    { color: Colors.streakTextColor },
                  ]}
                >
                  C1: Number Systems
                </Text>
              </View>
              <Text
                style={[
                  Fonts.fontSizeSmall,
                  Fonts.fontWeightRegular,
                  {
                    marginBottom: 4,
                    paddingHorizontal: 5,
                    borderRadius: 4,
                    backgroundColor: "#3DD598",
                    color: "#09070E",
                    position: "absolute",
                    top: -10,
                    left: 10,
                  },
                ]}
              >
                Recently Activated
              </Text>
            </View>

            <View
              style={[
                Layout.fullWidth,
                Layout.paddingForCard,
                {
                  borderRadius: 4,
                  backgroundColor: Colors.CardBackgroundColor,
                  marginTop: "5%",
                },
              ]}
            >
              <View
                style={[
                  Layout.rowHCenter,
                  Layout.justifyContentBetween,
                  { width: "100%", paddingRight: 12, paddingBottom: 8 },
                ]}
              >
                <View style={{ width: "80%" }}>
                  <Text
                    style={[
                      Fonts.fontSizeTiny,
                      Fonts.fontWeightTiny,
                      { color: Colors.white },
                    ]}
                  >
                    Topic: Operations on Irrational Numbers
                  </Text>
                  <Text
                    style={[
                      Fonts.fontSizeTooSmall,
                      Fonts.fontWeightSmall,
                      { color: Colors.streakTextColor },
                    ]}
                  >
                    Activated on Aug 24, 2023
                  </Text>
                </View>

                <TouchableOpacity>
                  <AntDesign name="arrowright" color={"#27D4FA"} size={20} />
                </TouchableOpacity>
              </View>
              <View style={styles.divider} />

              <Text
                style={[
                  Fonts.fontSizeSmall,
                  Fonts.fontWeightRegular,
                  {
                    marginBottom: 4,
                    paddingHorizontal: 5,
                    borderRadius: 4,
                    backgroundColor: "#EB5E21",
                    color: "#09070E",
                    position: "absolute",
                    top: -10,
                    left: 10,
                  },
                ]}
              >
                Pending
              </Text>
            </View>
          </View>

          <View>
            <Text
              style={[
                Fonts.fontSizeTiny,
                Fonts.fontWeightLarge,
                { paddingTop: 12, color: Colors.streakTextColor },
              ]}
            >
              EARLIER
            </Text>

            <View
              style={[
                Layout.fullWidth,
                Layout.paddingForCard,
                {
                  borderRadius: 4,
                  backgroundColor: Colors.CardBackgroundColor,
                  marginTop: "5%",
                },
              ]}
            >
              <View
                style={[
                  Layout.rowHCenter,
                  Layout.justifyContentBetween,
                  { width: "100%", paddingRight: 12, paddingBottom: 8 },
                ]}
              >
                <View style={{ width: "80%" }}>
                  <Text
                    style={[
                      Fonts.fontSizeTiny,
                      Fonts.fontWeightTiny,
                      { color: Colors.white },
                    ]}
                  >
                    Topic: Introduction to Real Numbers
                  </Text>
                  <Text
                    style={[
                      Fonts.fontSizeTooSmall,
                      Fonts.fontWeightSmall,
                      { color: Colors.streakTextColor },
                    ]}
                  >
                    Reminded on Aug 24, 2023
                  </Text>
                </View>

                <TouchableOpacity>
                  <AntDesign name="arrowright" color={"#27D4FA"} size={20} />
                </TouchableOpacity>
              </View>
              <View style={styles.divider} />

              <View
                style={[
                  {
                    width: "100%",
                    // borderTopWidth: 2,
                    // borderTopColor: "black",
                    paddingTop: 8,
                    paddingRight: 12,
                    paddingVertical:'1%'
                  },
                ]}
              >
                <Text
                  style={[
                    Fonts.fontSizeTiny,
                    Fonts.fontWeightLarge,
                    { color: Colors.streakTextColor },
                  ]}
                >
                  C2: Number Systems
                </Text>
              </View>
              <Text
                style={[
                  Fonts.fontSizeSmall,
                  Fonts.fontWeightRegular,
                  {
                    marginBottom: 4,
                    paddingHorizontal: 5,
                    borderRadius: 4,
                    backgroundColor: "#3DD598",
                    color: "#09070E",
                    position: "absolute",
                    top: -10,
                    left: 10,
                  },
                ]}
              >
                Recently Activated
              </Text>
            </View>

            <View
              style={[
                Layout.fullWidth,
                Layout.paddingForCard,
                {
                  borderRadius: 4,
                  backgroundColor: Colors.CardBackgroundColor,
                  marginTop: "5%",
                },
              ]}
            >
              <View
                style={[
                  Layout.rowHCenter,
                  Layout.justifyContentBetween,
                  { width: "100%", paddingRight: 12, paddingBottom: 8 },
                ]}
              >
                <View style={{ width: "80%" }}>
                  <Text
                    style={[
                      Fonts.fontSizeTiny,
                      Fonts.fontWeightTiny,
                      { color: Colors.white },
                    ]}
                  >
                    Topic: Operations on Irrational Numbers
                  </Text>
                  <Text
                    style={[
                      Fonts.fontSizeTooSmall,
                      Fonts.fontWeightSmall,
                      { color: Colors.streakTextColor },
                    ]}
                  >
                    Activated on Aug 24, 2023
                  </Text>
                </View>

                <TouchableOpacity>
                  <AntDesign name="arrowright" color={"#27D4FA"} size={20} />
                </TouchableOpacity>
              </View>
              <View style={styles.divider} />

              <View
                style={[
                  {
                    width: "100%",
                    // borderTopWidth: 2,
                    // borderTopColor: "black",
                    paddingTop: 8,
                    paddingRight: 12,
                    // paddingBottom: 0,
                    paddingVertical:'1%'

                  },
                ]}
              >
                <Text
                  style={[
                    Fonts.fontSizeTiny,
                    Fonts.fontWeightLarge,
                    { color: Colors.streakTextColor },
                  ]}
                >
                  C1: Number Systems
                </Text>
              </View>
              <Text
                style={[
                  Fonts.fontSizeSmall,
                  Fonts.fontWeightRegular,
                  {
                    marginBottom: 4,
                    paddingHorizontal: 5,
                    borderRadius: 4,
                    backgroundColor: "#D6872A",
                    color: "#FFFFFF",
                    position: "absolute",
                    top: -10,
                    left: 10,
                  },
                ]}
              >
                Reminded
              </Text>
            </View>

            <View
              style={[
                Layout.fullWidth,
                Layout.paddingForCard,
                {
                  borderRadius: 4,
                  backgroundColor: Colors.CardBackgroundColor,
                  marginTop: "5%",
                },
              ]}
            >
              <View
                style={[
                  Layout.rowHCenter,
                  Layout.justifyContentBetween,
                  { width: "100%", paddingRight: 12, paddingBottom: 8 },
                ]}
              >
                <View style={{ width: "80%" }}>
                  <Text
                    style={[
                      Fonts.fontSizeTiny,
                      Fonts.fontWeightTiny,
                      { color: Colors.white },
                    ]}
                  >
                    Topic: Operations on Irrational Numbers
                  </Text>
                  <Text
                    style={[
                      Fonts.fontSizeTooSmall,
                      Fonts.fontWeightSmall,
                      { color: Colors.streakTextColor },
                    ]}
                  >
                    Activated on Aug 24, 2023
                  </Text>
                </View>

                <TouchableOpacity>
                  <AntDesign name="arrowright" color={"#27D4FA"} size={20} />
                </TouchableOpacity>
              </View>
              <View style={styles.divider} />

              <Text
                style={[
                  Fonts.fontSizeSmall,
                  Fonts.fontWeightRegular,
                  {
                    marginBottom: 4,
                    paddingHorizontal: 5,
                    borderRadius: 4,
                    backgroundColor: "#3DD598",
                    color: "#09070E",
                    position: "absolute",
                    top: -10,
                    left: 10,
                  },
                ]}
              >
                Recently Activated
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

export default NotificationToDoTab;

const styles = StyleSheet.create({
  divider: {
    height:0.5,
    width:'130%',
    left:-50,
    right:50,
    backgroundColor: '#232330',
    borderWidth: 1,
    
  },
});
