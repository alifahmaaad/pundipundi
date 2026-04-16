import {
  PRIMARY_COLOR,
  TAB_BAR_ICON_SIZE,
  TAB_BAR_ICON_SIZE_FOCUSED,
} from "@/services/constant";
import { Ionicons } from "@expo/vector-icons";
import React, { useEffect } from "react";
import { Pressable, Text, View } from "react-native";

const CustomTabsButton = (props: any) => {
  const focused = props["aria-selected"] ?? false;

  useEffect(() => {
    if (focused && props.focusedIndex !== props.index) {
      props.setFocusedIndex(props.index);
    }
  }, [focused, props.index]);

  return (
    <Pressable {...props}>
      <View className="flex-1 justify-center items-center w-full h-full rounded-full">
        <Ionicons
          name={props.icon}
          size={
            props["aria-selected"]
              ? TAB_BAR_ICON_SIZE_FOCUSED
              : TAB_BAR_ICON_SIZE
          }
          color={props["aria-selected"] ? PRIMARY_COLOR : "white"}
        />
        {!props["aria-selected"] && (
          <Text
            className={`text-[0.75rem] font-light ${
              props["aria-selected"] ? "" : "text-white"
            }`}
          >
            {props.accessibilityLargeContentTitle}
          </Text>
        )}
      </View>
    </Pressable>
  );
};

export default CustomTabsButton;
