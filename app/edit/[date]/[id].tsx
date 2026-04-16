import ButtonComponent from "@/components/customComponent/buttonComponent";
import FormComponent from "@/components/formComponent";
import EmptyListComponent from "@/components/mainListComponent/emptyListComponent";
import { useStorageContext } from "@/context/storageContextComponent";
import { KEY_MY_EXPENSE, PRIMARY_COLOR } from "@/services/constant";
import { dataSetForm, deleteDataForm } from "@/services/helper/dataFormHelper";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { Platform, Pressable, Text, View } from "react-native";
import Animated, { useSharedValue, withSpring } from "react-native-reanimated";

type FormValues = {
  title: string;
  amount: string;
  category_id: string;
  date: string;
  id: string | undefined;
};

type ExpenseData = Record<
  string,
  (FormValues & { id: string; transactionType: string })[]
>;

const EditPage = () => {
  const { t } = useTranslation();
  const router = useRouter();
  const { id, date } = useLocalSearchParams();
  const [isOpenCategory, setIsOpenCategory] = useState(false);
  const [transactionType, setTransactionType] = useState("outcome");
  const [isIncome, setIsIncome] = useState(false);

  const {
    handleSubmit,
    control,
    reset,
    getValues,
    formState: { errors },
  } = useForm<FormValues>();

  const { getDataStorageContext, setDataStorageContext } = useStorageContext();
  const translateXType = useSharedValue(120);

  const handleType = () => {
    setIsIncome((prev) => {
      setTransactionType(prev ? "outcome" : "income");
      translateXType.value = withSpring(prev ? 120 : 0);
      return !prev;
    });
  };

  useEffect(() => {
    const fecthData = async () => {
      const data = (await getDataStorageContext(KEY_MY_EXPENSE)) as ExpenseData;
      const itemValue = data?.[date as string]?.find((item) => item.id === id);
      if (itemValue) {
        setTransactionType(itemValue.transactionType);
        setIsIncome(itemValue.transactionType === "income");
        translateXType.value = withSpring(
          itemValue.transactionType === "income" ? 0 : 120
        );
        reset({
          title: itemValue.title,
          amount: itemValue.amount,
          category_id: itemValue.category_id,
          date: date as string,
          id: itemValue.id,
        });
      }
    };
    fecthData();
  }, []);

  const submitEdit = async (value: FormValues) => {
    const editedData = await dataSetForm(KEY_MY_EXPENSE, {
      ...value,
      transactionType,
    });
    await setDataStorageContext(KEY_MY_EXPENSE, editedData);
    router.back();
  };

  const handleDelete = async () => {
    const exludedData = await deleteDataForm(
      KEY_MY_EXPENSE,
      id.toString(),
      date.toString()
    );
    await setDataStorageContext(KEY_MY_EXPENSE, exludedData);
    router.back();
  };
  return (
    <View className="flex-1 bg-white items-center p-5">
      <Text className="font-bold text-primary text-xl">
        {t("edit_page_text")}
      </Text>
      {getValues().title === undefined ? (
        <>
          <EmptyListComponent filterMonth={t("this_id_text")} />
          <ButtonComponent
            action={() => router.back()}
            text={t("close_text")}
            isPrimary={true}
          />
        </>
      ) : (
        <>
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
            className={`w-full flex flex-row justify-center items-center gap-2 py-5${
              Platform.OS === "android" ? "" : "-z-10"
            }`}
          >
            <ButtonComponent
              action={() => handleDelete()}
              text={t("delete_text")}
              isPrimary={false}
            />
            <ButtonComponent
              action={() => router.back()}
              text={t("cancel_button_text")}
              isPrimary={false}
            />
            <ButtonComponent
              action={handleSubmit(submitEdit)}
              text={t("edit_button_text")}
              isPrimary={true}
            />
          </View>
        </>
      )}
    </View>
  );
};

export default EditPage;
