import {
  PRIMARY_COLOR,
  SECONDARY_COLOR,
  TAB_BAR_ICON_SIZE,
} from "@/services/constant";
import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { Pressable, Text, View } from "react-native";

const CustomTabsButton = (props: any) => {
  const focused = props["aria-selected"];
  return (
    <Pressable {...props}>
      {focused && (
        <View
          className="absolute w-[1px] h-[1px] bg-transparent rounded-full top-1/2 right-1/2 translate-x-2"
          style={{
            boxShadow: "0 0 25px 15px rgba(43, 147, 109, 0.4)",
          }}
        />
      )}
      <View
        className={`flex-1 justify-center items-center w-full h-full rounded-full `}
      >
        <Ionicons
          name={props.icon}
          size={TAB_BAR_ICON_SIZE}
          color={focused ? PRIMARY_COLOR : SECONDARY_COLOR}
        />
        <Text
          className={`text-[0.75rem] font-medium ${focused ? "text-primary" : "text-secondary"}`}
        >
          {props.accessibilityLargeContentTitle}
        </Text>
      </View>
    </Pressable>
  );
};

export default CustomTabsButton;
