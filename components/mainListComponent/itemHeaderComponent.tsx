import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import {
  Pressable,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import ButtonComponent from "../customComponent/buttonComponent";
import ModalComponent from "../modalComponent";

type itemHeaderType = {
  filterMonth: string;
  listOfMonths: string[];
  setFilterMonth: React.Dispatch<React.SetStateAction<string>>;
};

const ItemHeaderComponent = ({
  filterMonth,
  listOfMonths,
  setFilterMonth,
}: itemHeaderType) => {
  const { t } = useTranslation();
  const [visible, setVisible] = useState<boolean>(false);

  const handleSelect = (month: string) => {
    setFilterMonth(month);
    setVisible(false);
  };

  const handleNextMonth = (month: string) => {
    const nextMonth = listOfMonths.findIndex((m) => m === month) + 1;
    if (nextMonth < listOfMonths.length) {
      setFilterMonth(listOfMonths[nextMonth]);
    }
  };

  const handlePrevMonth = (month: string) => {
    const prevMonth = listOfMonths.findIndex((m) => m === month) - 1;
    if (prevMonth > 0) {
      setFilterMonth(listOfMonths[prevMonth]);
    }
  };

  return (
    <View className="flex-row justify-between">
      <View className="flex-1 flex-row justify-between items-center bg-white px-4 py-3 rounded-xl mr-4 border border-gray-200">
        <TouchableOpacity onPress={() => handlePrevMonth(filterMonth)}>
          <Ionicons name="chevron-back" size={20} color="#333" />
        </TouchableOpacity>
        <Text className="text-base font-semibold text-gray-800">
          {filterMonth}
        </Text>
        <TouchableOpacity onPress={() => handleNextMonth(filterMonth)}>
          <Ionicons name="chevron-forward" size={20} color="#333" />
        </TouchableOpacity>
      </View>
      <TouchableOpacity className="bg-white p-3 rounded-xl justify-center items-center border border-gray-200">
        <Ionicons
          name="funnel-outline"
          size={20}
          color="#333"
          onPress={() => setVisible(true)}
        />
      </TouchableOpacity>
      <ModalComponent visible={visible} closeModal={() => setVisible(false)}>
        <Text className="font-bold text-lg text-primary">
          {t("select_month")}
        </Text>
        <ScrollView
          className="w-full"
          style={{ gap: 8, margin: 20 }}
          contentContainerStyle={{ flexGrow: 1 }}
        >
          {listOfMonths?.map((month, key) => (
            <Pressable
              style={{
                padding: 5,
                paddingHorizontal: 10,
              }}
              key={`${key}-${month}`}
              onPress={() => handleSelect(month)}
            >
              <Text className="font-semibold text-md">{month}</Text>
            </Pressable>
          ))}
        </ScrollView>
        <ButtonComponent
          action={() => setVisible(false)}
          text="cancel_button_text"
          isPrimary={true}
        />
      </ModalComponent>
    </View>
  );
};

export default ItemHeaderComponent;
