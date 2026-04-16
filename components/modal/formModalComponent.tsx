import { useGlobalModal } from "@/context/modalContextComponent";
import { useStorageContext } from "@/context/storageContextComponent";
import { KEY_MY_EXPENSE, PRIMARY_COLOR } from "@/services/constant";
import { dataSetForm } from "@/services/helper/dataFormHelper";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { Platform, Pressable, Text, View } from "react-native";
import Animated, { useSharedValue, withSpring } from "react-native-reanimated";
import ButtonComponent from "../customComponent/buttonComponent";
import FormComponent from "../formComponent";
import ModalComponent from "../modalComponent";

type FormValues = {
  title: string;
  amount: string;
  category_id: string;
  date: string;
  id: string | undefined;
};

const FormModalComponent = () => {
  const { visible, closeModal } = useGlobalModal();
  const { t } = useTranslation();
  const { setDataStorageContext } = useStorageContext();
  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    defaultValues: {
      title: "",
      amount: "",
      category_id: "",
      date: "",
    },
    mode: "onSubmit",
  });

  const [isIncome, setIsIncome] = useState<boolean>(false);
  const [isOpenCategory, setIsOpenCategory] = useState<boolean>(false);

  const translateXType = useSharedValue(120);

  const handleType = () => {
    setIsIncome((prev) => {
      translateXType.value = withSpring(prev ? 120 : 0);
      return !prev;
    });
  };
  const submit = async (data: FormValues) => {
    const valueToSave = await dataSetForm(KEY_MY_EXPENSE, {
      ...data,
      transactionType: isIncome ? "income" : "outcome",
    });
    await setDataStorageContext(KEY_MY_EXPENSE, valueToSave);
    closeModal();
    reset({
      title: "",
      amount: "",
      category_id: "",
    });
  };
  return (
    <ModalComponent visible={visible} closeModal={closeModal}>
      <Text className="text-lg font-bold text-primary">
        {t("add_modal_text_title")}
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
      <FormComponent
        isOpenCategory={isOpenCategory}
        setIsOpenCategory={setIsOpenCategory}
        isIncome={isIncome}
        control={control}
        errors={errors}
      />
      <View
        className={`flex flex-row gap-3 justify-center items-center my-3 relative ${
          Platform.OS === "android" ? "" : "-z-10"
        }`}
      >
        <ButtonComponent
          action={() => {
            closeModal();
            reset({
              title: "",
              amount: "",
              category_id: "",
            });
          }}
          isPrimary={false}
          text="close_text"
        />
        <ButtonComponent
          action={handleSubmit(submit)}
          isPrimary={true}
          text={t("add_button_text")}
        />
      </View>
    </ModalComponent>
  );
};

export default FormModalComponent;
