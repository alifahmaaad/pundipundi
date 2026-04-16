import { PRIMARY_COLOR, TAB_BAR_ICON_SIZE } from "@/services/constant";
import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Pressable, ScrollView, Text, View } from "react-native";
import ButtonComponent from "../customComponent/buttonComponent";
import ModalComponent from "../modalComponent";

type itemHeaderType = {
  filterMonth: string;
  listOfMonths: Array<string>;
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

  return (
    <View className="flex" style={{ gap: 20, paddingBottom: 10 }}>
      <View className="flex flex-row justify-between items-center">
        <View className="self-center rounded-full shadow-lg py-0 px-10 bg-white">
          <Text className="font-bold text-xl m-2 text-primary">
            {filterMonth}
          </Text>
        </View>
        <Ionicons
          color={PRIMARY_COLOR}
          name="filter"
          size={TAB_BAR_ICON_SIZE}
          onPress={() => setVisible(true)}
        />
      </View>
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
