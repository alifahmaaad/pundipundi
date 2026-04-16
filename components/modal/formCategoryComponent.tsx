import { useStorageContext } from "@/context/storageContextComponent";
import {
  KEY_MY_CATEGORY,
  PRIMARY_COLOR,
  TAB_BAR_ICON_SIZE,
} from "@/services/constant";
import { dataSetCategory } from "@/services/helper/categoryHelper";
import { Ionicons } from "@expo/vector-icons";
import React, { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import {
  Alert,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from "react-native";
import Animated, { useSharedValue, withSpring } from "react-native-reanimated";
import colors from "tailwindcss/colors";
import ButtonComponent from "../customComponent/buttonComponent";
import ModalComponent from "../modalComponent";

type FormCategoryType = {
  title: string;
  icon: string;
};

const FormCategoryComponent = ({
  visible,
  setVisible,
  dataEdit,
  setDataEdit,
}: {
  visible: boolean;
  setVisible: React.Dispatch<React.SetStateAction<boolean>>;
  dataEdit: FormCategoryType | null;
  setDataEdit: React.Dispatch<React.SetStateAction<FormCategoryType | null>>;
}) => {
  const { t } = useTranslation();
  const { setDataStorageContext } = useStorageContext();
  const [isIncome, setIsIncome] = useState<boolean>(false);
  const [isAdd, setIsAdd] = useState<boolean>(true);
  const translateXType = useSharedValue(isIncome ? 0 : 120);
  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormCategoryType>({
    defaultValues: {
      title: "",
      icon: "",
    },
  });

  useEffect(() => {
    if (dataEdit) {
      setIsAdd(false);
      reset(dataEdit);
    } else {
      setIsAdd(true);
    }
  }, [dataEdit]);

  const handleType = () => {
    setIsIncome((prev) => {
      translateXType.value = withSpring(prev ? 120 : 0);
      return !prev;
    });
  };

  const alertSubmit = ({
    isSuccessSet,
    isUpdate,
  }: {
    isSuccessSet: boolean;
    isUpdate: boolean;
  }) => {
    let textCondition = isSuccessSet ? "success_to" : "failed_to";
    textCondition = isUpdate
      ? `${textCondition}_update_data`
      : `${textCondition}_add_data`;
    textCondition =
      isAdd && isUpdate ? `${textCondition}_whenadd` : textCondition;
    Alert.alert(t(`${textCondition}_title`), t(`${textCondition}_message`));
  };

  const onSubmit = async (data: FormCategoryType) => {
    const { data: listToSave, isUpdate } = await dataSetCategory(
      { ...data, titleBeforeEdit: dataEdit?.title || null },
      isIncome ? "income" : "outcome"
    );
    const isSuccessSet = await setDataStorageContext(
      KEY_MY_CATEGORY,
      listToSave
    );

    alertSubmit({ isSuccessSet, isUpdate });
    handleClose();
  };

  const handleClose = () => {
    if (!isAdd) setDataEdit(null);
    setVisible(false);
    reset({
      title: "",
      icon: "",
    });
  };

  return (
    <ModalComponent visible={visible} closeModal={handleClose}>
      <Text className="text-lg font-bold text-primary">
        {isAdd ? t("add_modal_text_title") : t("edit_button_text")}
      </Text>
      <Pressable
        className="w-[240px] h-[40px] flex flex-row items-center justify-around rounded-full shadow-sm m-2 mt-5"
        onPress={handleType}
      >
        <Animated.View
          style={[
            {
              position: "absolute",
              backgroundColor: PRIMARY_COLOR,
              borderRadius: 24,
              transform: [{ translateX: translateXType }],
              width: 120,
              height: 40,
              top: 0,
              left: 0,
            },
          ]}
        />
        <Text
          className={`text-md w-[7.5rem] font-bold rounded-full text-center ${
            isIncome ? "text-white" : "text-primary"
          }`}
          style={{ color: isIncome ? "white" : PRIMARY_COLOR }}
        >
          {t("income_text")}
        </Text>
        <Text
          className={`text-md w-[7.5rem] font-bold rounded-full text-center ${
            isIncome ? "text-primary" : "text-white"
          }`}
        >
          {t("outcome_text")}
        </Text>
      </Pressable>
      <View className="p-5 w-full gap-3">
        <Controller
          name="title"
          control={control}
          rules={{ required: t("required_text_title") }}
          render={({ field: { onChange, value } }) => (
            <>
              <TextInput
                placeholderTextColor={colors.gray[400]}
                className="w-full px-5 py-2 rounded-full shadow-sm"
                placeholder={t("category_text_placeholder")}
                value={t(value)}
                onChange={onChange}
              />
              {errors.title && (
                <Text style={{ color: "red" }}>{errors.title.message}</Text>
              )}
            </>
          )}
        />
        <Controller
          name="icon"
          control={control}
          rules={{ required: t("required_text_icon") }}
          render={({ field: { onChange, value } }) => (
            <>
              <View className="flex flex-row justify-between items-center px-5 py-2 rounded-full shadow-sm">
                <Text
                  className={value in Ionicons.glyphMap ? "" : "text-gray-400"}
                >
                  {t("selected_icon_text")}
                </Text>
                {value in Ionicons.glyphMap && (
                  <Ionicons
                    name={value as keyof typeof Ionicons.glyphMap}
                    size={TAB_BAR_ICON_SIZE}
                    color="black"
                  />
                )}
              </View>
              <ScrollView
                style={{ maxHeight: 300 }} // biar modal tidak meledak
                contentContainerStyle={{
                  flexDirection: "row",
                  flexWrap: "wrap",
                  justifyContent: "center",
                  marginHorizontal: 5,
                }}
              >
                {Object.keys(Ionicons.glyphMap)
                  .filter(
                    (icon) =>
                      icon.includes("outline") &&
                      !icon.includes("circle") &&
                      icon !== value
                  )
                  .map((item) => (
                    <Pressable
                      key={item}
                      className="p-3 items-center justify-center"
                      onPress={() => onChange(item)}
                    >
                      <Ionicons
                        name={item as keyof typeof Ionicons.glyphMap}
                        size={TAB_BAR_ICON_SIZE}
                        color={PRIMARY_COLOR}
                      />
                    </Pressable>
                  ))}
              </ScrollView>
              {errors.icon && (
                <Text style={{ color: "red" }}>{errors.icon.message}</Text>
              )}
            </>
          )}
        />
      </View>
      <View className="flex flex-row justify-between gap-3">
        <ButtonComponent
          action={handleClose}
          text={t("cancel_button_text")}
          isPrimary={false}
        />
        <ButtonComponent
          action={handleSubmit(onSubmit)}
          text={isAdd ? t("add_button_text") : t("edit_button_text")}
          isPrimary={true}
        />
      </View>
    </ModalComponent>
  );
};

export default FormCategoryComponent;
