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
      <View
        className="w-[3.5rem] h-[3.5rem] rounded-full bg-primary justify-center items-center"
        style={{
          boxShadow: "0 0 10px 5px rgba(43, 147, 109, 0.4)",
        }}
      >
        <Ionicons name="add" size={28} color="white" />
      </View>
    </Pressable>
  );
};

export default CustomAddButton;
