import { getTotalAmount } from "@/services/getAmount";
import moment from "moment";
import { useTranslation } from "react-i18next";
import { Text, View } from "react-native";

type Item = {
  id: string;
  title: string;
  category_id: string;
  transactionType: string;
  amount: string;
};

const ItemListHeaderComponent = ({
  date,
  listItem,
}: {
  date: string;
  listItem: Item[];
}) => {
  const { t } = useTranslation();
  const momentDate = moment(date);
  const isToday = momentDate.isSame(moment(), "day");
  const { income, outcome } = getTotalAmount(Object.values(listItem).flat());
  const amount = income - outcome;
  return (
    <View className="flex-1 flex-row justify-between items-center">
      <Text className="text-sm font-semibold text-[#6b7280] my-5">
        {isToday ? t("today_text") : momentDate.format("dddd, D MMMM YYYY")}
      </Text>
      <Text
        className={`font-semibold text-sm ${
          amount <= 0 ? "text-red-600" : "text-primary"
        }`}
      >
        Rp.
        {Intl.NumberFormat("id").format(amount)}
      </Text>
    </View>
  );
};

export default ItemListHeaderComponent;
