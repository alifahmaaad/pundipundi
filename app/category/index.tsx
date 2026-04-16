import ButtonComponent from "@/components/customComponent/buttonComponent";
import CustomAddButton from "@/components/customComponent/customAddButton";
import FormCategoryComponent from "@/components/modal/formCategoryComponent";
import { useStorageContext } from "@/context/storageContextComponent";
import {
  KEY_MY_CATEGORY,
  LIST_ITEM_ICON_SIZE,
  PRIMARY_COLOR,
  TAB_BAR_ICON_SIZE,
} from "@/services/constant";
import {
  dataDeleteCategory,
  getDataCategory,
  resetCategory,
} from "@/services/helper/categoryHelper";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Alert, Pressable, SectionList, Text, View } from "react-native";
import colors from "tailwindcss/colors";

type CategoryType = {
  title: string;
  icon: string;
};

type CategoryMap = {
  income: CategoryType[];
  outcome: CategoryType[];
};

const CategoryPage = () => {
  const { setDataStorageContext, triggerData } = useStorageContext();

  const [visible, setVisible] = useState<boolean>(false);
  const router = useRouter();
  const { t } = useTranslation();
  const [dataCategory, setDataCategory] = useState<CategoryMap>({
    income: [],
    outcome: [],
  });

  const [dataEdit, setDataEdit] = useState<CategoryType | null>(null);

  useEffect(() => {
    const fecthData = async () => {
      setDataCategory(await getDataCategory());
    };
    fecthData();
  }, [triggerData]);

  const handleDeleteCategory = async (
    transactionType: string,
    dataToDelete: CategoryType
  ) => {
    const data = await dataDeleteCategory(transactionType, dataToDelete);
    setDataStorageContext(KEY_MY_CATEGORY, data);
  };

  const handleResetCategory = async () => {
    const isSuccessClear = await resetCategory(setDataStorageContext);
    if (isSuccessClear)
      Alert.alert(
        t("success_to_reset_data_title"),
        t("success_to_reset_data_message")
      );
    else
      Alert.alert(
        t("failed_to_reset_data_title"),
        t("failed_to_reset_data_message")
      );
  };

  return (
    <View className="flex-1 bg-white">
      <View className="flex flex-row justify-between items-center p-3">
        <Pressable onPress={() => router.back()}>
          <Ionicons
            name="arrow-back"
            color={PRIMARY_COLOR}
            size={TAB_BAR_ICON_SIZE}
          />
        </Pressable>
        <Text className="text-primary font-bold text-xl self-center py-2">
          {t("category_page_text")}
        </Text>
      </View>
      <View className="flex flex-row gap-2 mx-2 items-center justify-end">
        <View>
          <ButtonComponent
            action={handleResetCategory}
            text={t("reset_category_button_text")}
            isPrimary={true}
          />
        </View>
        <View style={{ transform: [{ scale: 0.75 }] }}>
          <CustomAddButton onPress={() => setVisible(true)} />
        </View>
      </View>
      <View className="flex-1 pt-1 p-5">
        <SectionList
          showsVerticalScrollIndicator={false}
          sections={[
            { title: "income", data: dataCategory.income },
            { title: "outcome", data: dataCategory.outcome },
          ]}
          keyExtractor={(item, index) => item.title + index}
          renderSectionHeader={({ section }) => (
            <>
              <Text className="font-bold italic text-lg">
                {section.title === "income"
                  ? t("income_text")
                  : t("outcome_text")}{" "}
              </Text>
              {section.data.length === 0 && (
                <Text className="text-gray-400">
                  {t("category_not_found_text")}
                </Text>
              )}
            </>
          )}
          renderItem={({ item, section }) => (
            <View className="flex flex-row justify-between items-center mx-2 p-2 shadow-sm bg-white rounded-lg">
              <View className="flex flex-row gap-3">
                <Ionicons
                  name={
                    (item.icon in Ionicons.glyphMap
                      ? item.icon
                      : "shuffle-outline") as keyof typeof Ionicons.glyphMap
                  }
                  size={TAB_BAR_ICON_SIZE}
                  color={section.title === "income" ? PRIMARY_COLOR : "red"}
                />
                <Text className="text-md text-secondary font-semibold">
                  {t(item.title)}
                </Text>
              </View>
              <View className="flex flex-row gap-3">
                <Pressable
                  onPress={() => {
                    setDataEdit(item);
                    setVisible(true);
                  }}
                  className="p-2"
                >
                  <Ionicons
                    name="create-outline"
                    color={colors.gray[400]}
                    size={LIST_ITEM_ICON_SIZE}
                  />
                </Pressable>
                <Pressable
                  onPress={() => handleDeleteCategory(section.title, item)}
                  className="p-2"
                >
                  <Ionicons
                    name="trash"
                    color="red"
                    size={LIST_ITEM_ICON_SIZE}
                  />
                </Pressable>
              </View>
            </View>
          )}
          contentContainerStyle={{ gap: 10 }}
        />
      </View>
      <FormCategoryComponent
        visible={visible}
        setVisible={setVisible}
        dataEdit={dataEdit}
        setDataEdit={setDataEdit}
      />
    </View>
  );
};

export default CategoryPage;
