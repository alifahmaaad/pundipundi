import { PRIMARY_COLOR } from "@/services/constant";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Text, TouchableOpacity, View } from "react-native";

const BalanceComponent = ({ balance }: { balance: string }) => {
  const [showBalance, setShowBalance] = useState<boolean>(false);
  const { t } = useTranslation();
  return (
    <View
      className="rounded-[16px] m-5 mb-1.5"
      style={{
        overflow: "hidden",
        boxShadow: "0 0 5px 3px rgba(43, 147, 109, 0.4)",
      }}
    >
      <LinearGradient
        colors={["#74ceaf", PRIMARY_COLOR]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        className="p-7"
      >
        <View className="flex-row justify-between items-center">
          <View>
            <Text className="text-white text-sm opacity-90">
              {t("balance_text")}
            </Text>
            <Text className="text-white text-3xl font-bold">
              Rp. {showBalance ? balance : balance.replaceAll(/\d/g, "*")}
            </Text>
          </View>
          <TouchableOpacity className="items-center">
            <Ionicons
              name={showBalance ? "eye" : "eye-off"}
              size={20}
              color="white"
              onPress={() => setShowBalance(!showBalance)}
            />
          </TouchableOpacity>
        </View>
      </LinearGradient>
    </View>
  );
};

export default BalanceComponent;
