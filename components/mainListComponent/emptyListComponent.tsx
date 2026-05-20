import { PRIMARY_COLOR } from "@/services/constant";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import React from "react";
import { useTranslation } from "react-i18next";
import { Text, View } from "react-native";

const EmptyListComponent = ({ filterMonth }: { filterMonth: string }) => {
  const { t } = useTranslation();
  return (
    <View className="flex-1 bg-white rounded-2xl p-8 items-center justify-center mt-5 border border-gray-200">
      <MaterialCommunityIcons
        name="text-box-remove-outline"
        size={150}
        color={PRIMARY_COLOR}
        className="mb-5"
      />
      <Text className="text-base font-semibold text-gray-800 text-center mb-4">
        {t("empty_data_desc").replace("%month%", filterMonth)}
      </Text>
      <View className="bg-gray-100 px-4 py-2 rounded-full">
        <Text className="text-xs text-gray-600">
          {t("empty_data_text").replace("%month%", filterMonth)}
        </Text>
      </View>
    </View>
  );
};

export default EmptyListComponent;
