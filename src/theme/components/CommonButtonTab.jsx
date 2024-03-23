import { StyleSheet, Text, View, TouchableOpacity, Image } from "react-native";
import React from "react";
import { useTheme } from "../../hooks";
import { Colors, FontSize } from "../Variables";
import { formatMinutes } from "../../utils/date-time-utility";
import moment from "moment";

import { CommonButton } from "./CommonButton";

const CommonButtonTab = ({
    title,
    time,
    Question,
    onPress,
    icon,
    live,
    text,
    titleColor,
    textItalic,
    subTitleColor,
    subTitle,
    subTitleOpacity,
    timeSubTitle,
    timeSubTitleColor,
    concepts,
    conceptsColor,
    subTitleFontFamily,
    hasBorder,
    formateDate,
    todo
}) => {
    const { Layout, Images, Fonts, Common } = useTheme();
    const borderColor = hasBorder
        ? { borderColor: "#27D4FA", borderWidth: 1 }
        : "";
    const originalDate = formateDate;
    const parsedDate = moment(originalDate);
    const formattedDate = parsedDate.format("MMM D, YYYY");

    console.log("todochilddata", todo)
    return (
        <TouchableOpacity
            style={[Common.button.commonButton, borderColor,
            { paddingBottom: 15 }]}
            onPress={onPress}
            activeOpacity={onPress ? 0.2 : 1}
        >
            
            {text ? (
                <View
                    style={{
                        flex: 4,
                        alignItems: "center",
                        justifyContent: "center",
                    }}
                >
                    {text}
                </View>
            ) : (
                <View
                    style={{
                        flex: 1,
                        alignItems: "center",
                        justifyContent: "center",
                    }}
                >
                    {icon}
                </View>
            )}
        </TouchableOpacity>
    );
};

export default CommonButtonTab;

const styles = StyleSheet.create({
    image: {
        width: 25,
        height: 12,
        marginLeft: "4%",
    },
});
