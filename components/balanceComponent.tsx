import { PRIMARY_COLOR, TAB_BAR_ICON_SIZE } from "@/services/constant";
import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Text, View } from "react-native";

const BalanceComponent = ({ balance }: { balance: string }) => {
  const [showBalance, setShowBalance] = useState<boolean>(false);
  const { t } = useTranslation();
  return (
    <View
      className="rounded-full flex flex-row justify-between items-center mx-5 my-2"
      style={{
        backgroundColor: PRIMARY_COLOR,
        padding: 10,
        paddingHorizontal: 15,
      }}
    >
      <Text className="text-white" style={{ fontSize: 16 }}>
        {`${t("balance_text")} ${
          showBalance ? balance : balance.replaceAll(/\d/g, "*")
        }`}
      </Text>
      <Ionicons
        name={showBalance ? "eye-off-outline" : "eye-outline"}
        size={TAB_BAR_ICON_SIZE}
        color="white"
        onPress={() => setShowBalance(!showBalance)}
      />
    </View>
  );
};

export default BalanceComponent;
