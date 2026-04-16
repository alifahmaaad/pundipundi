import React from "react";
import { useTranslation } from "react-i18next";
import { Text, View } from "react-native";

const EmptyListComponent = ({ filterMonth }: { filterMonth: string }) => {
  const { t } = useTranslation();
  return (
    <View className="flex-1 items-center justify-center mx-10">
      <Text className="text-primary font-bold text-xl text-center">
        {t("empty_data_text").replace("%month%", filterMonth)}
      </Text>
    </View>
  );
};

export default EmptyListComponent;
