import { useStorageContext } from "@/context/storageContextComponent";
import {
  KEY_MY_CATEGORY,
  KEY_MY_EXPENSE,
  TAB_BAR_ICON_SIZE,
} from "@/services/constant";
import { deleteData } from "@/services/getData";
import {
  exportBase64Storage,
  importBase64Storage,
} from "@/services/helper/backupDataHelper";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import { useTranslation } from "react-i18next";
import { Alert, FlatList, Pressable, Text, View } from "react-native";
import colors from "tailwindcss/colors";

const Pengaturan = () => {
  const { setTriggerData } = useStorageContext();
  const { t } = useTranslation();
  const router = useRouter();

  const handleResetAllData = async () => {
    await Promise.all([
      deleteData(KEY_MY_EXPENSE),
      deleteData(KEY_MY_CATEGORY),
    ]);
    setTriggerData((prev) => !prev);
    Alert.alert(t("remove_setting_text"), t("reset_data_success_text"));
  };

  const settingList = [
    {
      title: "category_setting_text",
      action: () => router.push("/category"),
      icon: "grid",
      description: "category_setting_description",
    },
    {
      title: "remove_setting_text",
      action: handleResetAllData,
      icon: "refresh",
      description: "remove_setting_description",
    },
    {
      title: "backup_setting_text",
      action: () => exportBase64Storage(),
      icon: "cloud-upload",
      description: "backup_setting_description",
    },
    {
      title: "import_setting_text",
      action: async () => {
        const result = await importBase64Storage();
        if (result) setTriggerData((prev) => !prev);
        Alert.alert(
          t("import_data_text"),
          t(`${result ? "success" : "failed"}_import_data_text`),
        );
      },
      icon: "download-outline",
      description: "import_setting_description",
    },
    {
      title: "darkmode_setting_text",
      action: () => router.push("/comingsoon"),
      icon: "moon-outline",
      description: "",
    },
  ];

  return (
    <View className="flex-1 bg-background p-5">
      <Text className="text-primary font-bold text-xl self-center py-5">
        {t("setting_page_text")}
      </Text>
      <FlatList
        data={settingList}
        renderItem={({ item }) => (
          <Pressable
            onPress={item.action}
            className="flex flex-row p-5 shadow-sm rounded-md bg-white items-center gap-5"
          >
            <Ionicons
              name={
                (item.icon in Ionicons.glyphMap
                  ? item.icon
                  : "settings-outline") as keyof typeof Ionicons.glyphMap
              }
              color={colors.gray[500]}
              size={TAB_BAR_ICON_SIZE}
            />
            <View className="flex-1">
              <Text className="text-gray-500 text-md font-semibold">
                {t(item.title)}
              </Text>
              <Text className="text-secondary text-md font-semibold">
                {t(item.description)}
              </Text>
            </View>
          </Pressable>
        )}
        contentContainerStyle={{
          gap: 5,
          marginBottom: 20,
        }}
      />
    </View>
  );
};

export default Pengaturan;
