import ButtonComponent from "@/components/customComponent/buttonComponent";
import { PRIMARY_COLOR, TAB_BAR_ICON_SIZE_FOCUSED } from "@/services/constant";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useTranslation } from "react-i18next";
import { Text, View } from "react-native";

const ComingSoonPage = () => {
  const { t } = useTranslation();
  const router = useRouter();
  return (
    <View className="flex-1 items-center justify-center p-5 gap-5 bg-white">
      <View className="flex flex-row gap-3 items-center justify-center">
        <Ionicons
          name="hammer"
          size={TAB_BAR_ICON_SIZE_FOCUSED}
          color={PRIMARY_COLOR}
        />
        <Text className="text-center font-bold text-2xl text-primary">
          {t("coming_soon_text")}
        </Text>
        <Ionicons
          name="hammer"
          size={TAB_BAR_ICON_SIZE_FOCUSED}
          color={PRIMARY_COLOR}
        />
      </View>
      <Text className="text-center font-semibold text-xl text-primary">
        {t("coming_soon_message")}
      </Text>
      <ButtonComponent
        action={() => router.back()}
        text={t("close_text")}
        isPrimary={true}
      />
    </View>
  );
};

export default ComingSoonPage;
