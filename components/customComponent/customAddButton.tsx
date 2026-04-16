import { PRIMARY_COLOR } from "@/services/constant";
import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { Pressable, View } from "react-native";

type customButtonType = {
  onPress: () => void;
};
const CustomAddButton = ({ onPress }: customButtonType) => {
  return (
    <Pressable
      className="justify-center items-center m-0 p-0"
      onPress={onPress}
    >
      <View className="w-[4rem] h-[4rem] rounded-full items-center justify-center shadow-lg bg-white m-0 p-0 opacity-90">
        <Ionicons name="add" size={28} color={PRIMARY_COLOR} />
      </View>
    </Pressable>
  );
};

export default CustomAddButton;
