import { PRIMARY_COLOR } from "@/services/constant";
import { i18n } from "@/services/language";
import { Ionicons } from "@expo/vector-icons";
import { getLocales } from "expo-localization";
import { useColorScheme } from "nativewind";
import React from "react";
import { Pressable, Text, View } from "react-native";
import Animated, { useSharedValue, withSpring } from "react-native-reanimated";

const MainHeader = () => {
  const { colorScheme } = useColorScheme();
  const translateXLanguage = useSharedValue(
    getLocales()?.[0]?.languageCode === "id" ? 0 : 32
  );

  const changeLanguage = async () => {
    const lang = i18n.language === "id" ? "en" : "id";
    translateXLanguage.value = withSpring(lang === "id" ? 0 : 32);
    await i18n.changeLanguage(lang);
  };

  return (
    <View
      className={`w-full flex flex-row items-center justify-between ${
        colorScheme === "dark" ? "dark" : ""
      }`}
      style={{ backgroundColor: "white" }}
    >
      <View className="m-4 flex flex-row items-center justify-center gap-[0.25rem]">
        <Ionicons name="wallet" color={PRIMARY_COLOR} size={32} />
        <Text className="text-primary font-bold text-xl">PundiPundi.</Text>
      </View>
      <Pressable
        className="flex flex-row m-4 w-[64px] h-[32px]"
        onPress={changeLanguage}
      >
        <Animated.View
          style={[
            {
              position: "absolute",
              width: 32,
              height: 32,
              backgroundColor: PRIMARY_COLOR,
              borderRadius: 16,
              transform: [{ translateX: translateXLanguage }],
            },
          ]}
        />
        <View className="flex flex-row w-[64px] h-[32px] items-center shadow-md rounded-full justify-around">
          <Text className="font-bold text-white rounded-full items-center">
            ID
          </Text>
          <Text className="font-bold text-white rounded-full items-center">
            EN
          </Text>
        </View>
      </Pressable>
    </View>
  );
};

export default MainHeader;
