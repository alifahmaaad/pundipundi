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
  listItem: Array<Item>;
}) => {
  const { t } = useTranslation();
  const momentDate = moment(date);
  const isToday = momentDate.isSame(moment(), "day");
  const { income, outcome } = getTotalAmount(Object.values(listItem).flat());
  const amount = income - outcome;
  return (
    <View className="flex-1 flex-row justify-between items-center">
      <Text className="text-primary font-semibold text-lg italic">
        {isToday ? t("today_text") : momentDate.format("dddd, D MMMM YYYY")}
      </Text>
      <Text
        className={`font-semibold text-md ${
          amount <= 0 ? "text-red-500" : "text-primary"
        }`}
      >
        Rp.
        {Intl.NumberFormat("id").format(amount)}
      </Text>
    </View>
  );
};

export default ItemListHeaderComponent;
