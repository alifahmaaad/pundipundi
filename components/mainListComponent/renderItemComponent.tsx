import { PRIMARY_COLOR } from "@/services/constant";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import moment from "moment";
import { useTranslation } from "react-i18next";
import { Text, TouchableOpacity, View } from "react-native";

type Item = {
  id: string;
  title: string;
  category_id: string;
  transactionType: string;
  amount: string;
};

type categoryType = {
  title: string;
  icon: string;
};

type categoryMap = {
  income: categoryType[];
  outcome: categoryType[];
};

const RenderItemComponent = ({
  item,
  date,
  listCategory,
}: {
  item: Item & { date?: string };
  date: string;
  listCategory: categoryMap;
}) => {
  const { t } = useTranslation();
  const router = useRouter();

  const getCategoryValue = (transactionType: string, category_id: string) => {
    const category = listCategory?.[transactionType as keyof categoryMap];
    return (
      category?.find((item: any) => item.title === category_id) || {
        title: "other_text",
        icon: "shuffle-outline",
      }
    );
  };

  const categoryValue = getCategoryValue(
    item.transactionType,
    item.category_id,
  );

  return (
    // <View className="flex flex-row p-5 shadow-md rounded-md justify-between items-center bg-white">
    //   <View className="flex-1 flex-row items-center gap-5">
    //     <View className="m-0 p-0">
    //       <Ionicons
    //         name={
    //           (categoryValue.icon in Ionicons.glyphMap
    //             ? categoryValue.icon
    //             : "book") as keyof typeof Ionicons.glyphMap
    //         }
    //         color={item.transactionType === "outcome" ? "red" : PRIMARY_COLOR}
    //         size={TAB_BAR_ICON_SIZE}
    //       />
    //     </View>
    //     <View className="flex-1">
    //       {item.date && (
    //         <Text className="text-md font-bold">
    //           {moment(item.date).format("dddd, D MMMM YYYY")}
    //         </Text>
    //       )}
    //       <View className="flex flex-row items-center justify-start gap-[0.25rem]">
    //         <Text className="text-black font-semibold text-md">
    //           {t(categoryValue.title)}
    //         </Text>
    //         {item.transactionType === "outcome" ? (
    //           <Ionicons
    //             name="trending-down"
    //             color="red"
    //             size={LIST_ITEM_ICON_SIZE}
    //           />
    //         ) : (
    //           <Ionicons
    //             name="trending-up"
    //             color={PRIMARY_COLOR}
    //             size={LIST_ITEM_ICON_SIZE}
    //           />
    //         )}
    //       </View>
    //       <Text className="text-secondary text-md">
    //         {t("title_text_placeholder")} : {item.title || t("no_title_text")}
    //       </Text>
    //       <Text className="text-secondary ">
    //         {t("amount_text_placeholder")} :
    //         <Text
    //           className={`${
    //             item.transactionType === "outcome"
    //               ? "text-red-500"
    //               : "text-secondary"
    //           } text-sm`}
    //         >
    //           {""} Rp {""}
    //           {Intl.NumberFormat("id").format(Number(item.amount))}
    //         </Text>
    //       </Text>
    //     </View>
    //   </View>
    //   <Pressable
    //     className="pr-0 p-5"
    //     onPress={() =>
    //       router.push({
    //         pathname: "/edit/[date]/[id]",
    //         params: { id: item.id, date: date },
    //       })
    //     }
    //   >
    //     <Ionicons
    //       name="create-outline"
    //       size={LIST_ITEM_ICON_SIZE}
    //       color={colors.gray[400]}
    //     />
    //   </Pressable>
    // </View>
    <View>
      <TouchableOpacity
        key={item.id}
        className="flex-row items-center justify-between bg-white p-4 rounded-2xl mb-3 border border-gray-100 shadow-sm"
      >
        <View className="flex-row items-center">
          <View
            className="w-12 h-12 items-center justify-center"
            style={{
              borderRadius: 24,
              backgroundColor:
                item.transactionType === "outcome"
                  ? "rgba(255, 0, 0, 0.15)"
                  : `${PRIMARY_COLOR}26`,
            }}
          >
            <Ionicons
              name={
                (categoryValue.icon in Ionicons.glyphMap
                  ? categoryValue.icon
                  : "book") as keyof typeof Ionicons.glyphMap
              }
              size={24}
              color={item.transactionType === "outcome" ? "red" : PRIMARY_COLOR}
            />
          </View>
          <View className="ml-3">
            <Text className="text-base font-bold text-gray-800">
              {item.title || t("no_title_text")}
            </Text>
            <Text className="text-sm font-semibold text-gray-800">
              {t(categoryValue.title)}
            </Text>
            <Text className="text-xs text-gray-400 font-medium mt-0.5">
              {moment(date).format("dddd, D MMMM YYYY")}
            </Text>
          </View>
        </View>
        <Text
          className={`text-base font-bold ${item.transactionType === "income" ? "text-emerald-500" : "text-gray-800"}`}
        >
          {item.transactionType === "income" ? "+" : "-"}
          {""} Rp {""}
          {Intl.NumberFormat("id").format(Number(item.amount))}
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default RenderItemComponent;
