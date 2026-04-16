import { LIST_ITEM_ICON_SIZE } from "@/services/constant";
import { getDataCategory } from "@/services/helper/categoryHelper";
import { Ionicons } from "@expo/vector-icons";
import DateTimePicker from "@react-native-community/datetimepicker";
import moment from "moment";
import { useEffect, useState } from "react";
import { Control, Controller, FieldErrors } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { Platform, Pressable, Text, TextInput, View } from "react-native";
import colors from "tailwindcss/colors";
import DropdownComponent from "./dropdownComponent";

type FormValues = {
  title: string;
  amount: string;
  category_id: string;
  date: string;
  id: string | undefined;
};

type formType = {
  isOpenCategory: boolean;
  setIsOpenCategory: React.Dispatch<React.SetStateAction<boolean>>;
  isIncome: boolean;
  control: Control<FormValues>;
  errors: FieldErrors<FormValues>;
};

type categoryType = {
  title: string;
  icon: string;
};

type CategoryMap = {
  income: categoryType[];
  outcome: categoryType[];
};

const FormComponent = ({
  setIsOpenCategory,
  isOpenCategory,
  isIncome,
  control,
  errors,
}: formType) => {
  const { t } = useTranslation();
  const [showDate, setShowDate] = useState(false);
  const [dataListCategory, setDataListCategory] = useState<categoryType[]>([]);

  const getListCategory = async () => {
    const data = await getDataCategory();
    setDataListCategory(
      data[(isIncome ? "income" : "outcome") as keyof CategoryMap]
    );
  };

  useEffect(() => {
    getListCategory();
  }, [isIncome]);

  return (
    <View
      className="flex items-center w-full"
      style={{ paddingVertical: 15, gap: 5 }}
    >
      <Controller
        control={control}
        name="amount"
        rules={{ required: t("required_text_amount") }}
        render={({ field: { onChange, value } }) => (
          <>
            <TextInput
              placeholder={t("amount_text_placeholder")}
              placeholderTextColor={colors.gray[400]}
              className="w-full px-5 py-2 rounded-full shadow-sm"
              onChangeText={(text) => onChange(text.replaceAll(/\D/g, ""))}
              value={value ? Intl.NumberFormat("id").format(Number(value)) : ""}
              keyboardType="numeric"
            />
            {errors.amount && (
              <Text style={{ color: "red" }}>{errors.amount.message}</Text>
            )}
          </>
        )}
      />
      <Controller
        control={control}
        name="title"
        render={({ field: { onChange, value } }) => (
          <TextInput
            placeholder={t("title_text_placeholder")}
            placeholderTextColor={colors.gray[400]}
            className="w-full px-5 py-2 rounded-full  shadow-sm"
            onChangeText={onChange}
            value={value}
          />
        )}
      />
      <Controller
        control={control}
        name="category_id"
        rules={{ required: t("required_text_category") }}
        render={({ field: { onChange, value } }) => (
          <>
            <Pressable
              onPress={() => setIsOpenCategory((prev) => !prev)}
              className="w-full shadow-sm  px-5 py-2 rounded-full flex flex-row justify-between items-center"
            >
              <Text className={`${value ? "black" : "text-gray-400"} text-sm`}>
                {value ? t(value) : t("category_text_placeholder")}
              </Text>
              <Ionicons
                name={isOpenCategory ? "chevron-up" : "chevron-down"}
                color={colors.gray[400]}
                size={LIST_ITEM_ICON_SIZE}
                className="pt-1"
              />
            </Pressable>
            <DropdownComponent
              value={value}
              isOpen={isOpenCategory}
              onChange={onChange}
              setIsOpenCategory={setIsOpenCategory}
              listCategory={dataListCategory}
            />
            {errors.category_id && (
              <Text style={{ color: "red" }}>{errors.category_id.message}</Text>
            )}
          </>
        )}
      />
      {Platform.OS !== "web" && (
        <Controller
          control={control}
          name="date"
          render={({ field: { onChange, value } }) => (
            <>
              <Pressable
                onPress={() => setShowDate((prev) => !prev)}
                className="flex flex-row justify-between items-center w-full shadow-sm px-5 py-2 rounded-full"
              >
                <Text
                  className={`${
                    value ? "text-black" : "text-gray-400"
                  } text-sm`}
                >
                  {value
                    ? moment(value).format("DD MMMM YYYY")
                    : t("date_text_placeholder")}
                </Text>
                <Ionicons name="calendar" color={colors.gray[400]} />
              </Pressable>
              {showDate && (
                <DateTimePicker
                  testID="dateTimePicker"
                  value={value ? new Date(value) : new Date()}
                  mode={"date"}
                  is24Hour={true}
                  maximumDate={new Date()}
                  onChange={(_, selectedDate) => {
                    if (selectedDate) {
                      const formatted =
                        moment(selectedDate).format("YYYY-MM-DD");
                      onChange(formatted);
                      setShowDate(false);
                    }
                  }}
                />
              )}
            </>
          )}
        />
      )}
    </View>
  );
};

export default FormComponent;
