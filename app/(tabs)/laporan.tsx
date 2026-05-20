import EmptyListComponent from "@/components/mainListComponent/emptyListComponent";
import { useStorageContext } from "@/context/storageContextComponent";
import {
  KEY_MY_EXPENSE,
  PRIMARY_COLOR,
  TAB_BAR_ICON_SIZE,
} from "@/services/constant";
import { getTotalAmount } from "@/services/getAmount";
import { getDataCategory } from "@/services/helper/categoryHelper";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import moment from "moment";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  Pressable,
  ScrollView,
  Text,
  useWindowDimensions,
  View,
} from "react-native";
import { BarChart, ProgressChart } from "react-native-chart-kit";
import Animated, { useSharedValue, withSpring } from "react-native-reanimated";
import DateTimePicker, { DateType } from "react-native-ui-datepicker";
import colors from "tailwindcss/colors";

type RangeType = {
  startDate?: DateType;
  endDate?: DateType;
};

type Item = {
  id: string;
  title: string;
  category_id: string;
  transactionType: string;
  amount: string;
};

type CategoryType = {
  title: string;
  icon: string;
};

const Laporan = () => {
  const { t } = useTranslation();
  const { i18n } = useTranslation();
  const { width } = useWindowDimensions();

  const { triggerData, getDataStorageContext } = useStorageContext();
  const translateXType = useSharedValue(120);
  const [rangeDate, setRangeDate] = useState<RangeType>({
    startDate: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
    endDate: new Date(),
  });
  const [locale, setLocale] = useState(i18n.language);
  const [isDateOpen, setIsDateOpen] = useState(false);
  const [isBar, setIsBar] = useState(false);
  const [isIncome, setIsIncome] = useState(false);
  const [chartData, setChartData] = useState<{
    labels: string[];
    data: number[];
  }>({
    labels: [],
    data: [],
  });
  const [amount, setAmount] = useState({
    income: 0,
    outcome: 0,
  });
  const [dataExpense, setDataExpense] = useState<(Item & { date: string })[]>(
    [],
  );
  const [filteredDataExpense, setFilteredDataExpense] = useState<
    (Item & { date: string })[]
  >([]);

  const handleType = () => {
    setIsIncome((prev) => {
      translateXType.value = withSpring(prev ? 120 : 0);
      return !prev;
    });
  };

  const getRangeStringText = () => {
    moment.locale(locale);
    const startDate = moment(rangeDate.startDate?.toString());
    const endDate = moment(rangeDate.endDate?.toString());

    const isTodayStartDay = startDate.isSame(moment(), "day");
    const isTodayEndDay = endDate.isSame(moment(), "day");
    let startString = startDate.format("dddd, DD MMM YYYY");
    let endString = endDate.format("dddd, DD MMM YYYY");

    if (isTodayStartDay && isTodayEndDay) {
      return t("today_text");
    } else if (isTodayStartDay) {
      startString = t("today_text");
    } else if (isTodayEndDay) {
      endString = t("today_text");
    }

    return `${startString} - ${endString}`;
  };

  const filteringDataExpense = () => {
    if (rangeDate.startDate && rangeDate.endDate) {
      const toStartOfDay = (d: Date) =>
        new Date(d.getFullYear(), d.getMonth(), d.getDate());
      const filteredData = dataExpense?.filter(
        ({ date, transactionType: tType }) => {
          const time = toStartOfDay(new Date(date)).getTime();
          return (
            time >=
              toStartOfDay(
                new Date(rangeDate.startDate?.toString() || ""),
              ).getTime() &&
            time <=
              toStartOfDay(
                new Date(rangeDate.endDate?.toString() || ""),
              ).getTime()
          );
        },
      );

      setAmount(getTotalAmount(filteredData));
      setFilteredDataExpense(
        filteredData.filter(
          ({ transactionType }) =>
            transactionType === (isIncome ? "income" : "outcome"),
        ),
      );
    }
  };

  const flattenExpense = (expense: Record<string, Item[]>) => {
    return Object.entries(expense).flatMap(([date, items]) =>
      items.map((item: Item) => ({ ...item, date })),
    );
  };

  const getDataReport = async () => {
    let sumAmount = 0;
    const category = await getDataCategory();
    const categoryList = new Set(
      category[isIncome ? "income" : "outcome"].map((item: CategoryType) =>
        t(item.title),
      ),
    );
    const mapExpense = filteredDataExpense.map((item) => {
      sumAmount += Number(item.amount);
      return {
        ...item,
        category_id: categoryList.has(t(item.category_id))
          ? t(item.category_id)
          : t("other_text"),
      };
    });

    const reduceExpense = mapExpense.reduce(
      (prev: Record<string, number>, current: Item) => {
        if (current.category_id) {
          prev[current.category_id] =
            (prev[current.category_id] || 0) + Number(current.amount);
        }
        return prev;
      },
      {},
    );

    setChartData({
      labels: Object.keys(reduceExpense),
      data: Object.values(reduceExpense).map((val: number) => val / sumAmount),
    });
  };

  useEffect(() => {
    const fetchDataStorage = async () => {
      const expense = await getDataStorageContext(KEY_MY_EXPENSE);
      const arrayExpense = flattenExpense(expense as Record<string, Item[]>);
      const sortedExpense = Array.from(arrayExpense).sort(
        (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime(),
      );
      setDataExpense(sortedExpense);
    };
    fetchDataStorage();
  }, [triggerData]);

  useEffect(() => {
    filteringDataExpense();
  }, [rangeDate, dataExpense, isIncome]);

  useEffect(() => {
    getDataReport();
  }, [filteredDataExpense]);

  useEffect(() => {
    moment.locale(i18n.language);
    setLocale(i18n.language);
  }, [i18n.language]);

  return (
    <View className="flex-1 bg-background p-5 gap-1">
      {/* <Text className="text-primary font-bold text-xl self-center py-5">
        {t("report_page_text")}
      </Text> */}
      <View className="flex flex-row items-center justify-between">
        <Text className="text-secondary font-semibold">
          {getRangeStringText()}
        </Text>
        <Ionicons
          color={PRIMARY_COLOR}
          name="filter"
          size={TAB_BAR_ICON_SIZE}
          onPress={() => setIsDateOpen((prev) => !prev)}
        />
      </View>
      <Pressable
        className="w-[240px] h-[40px] flex flex-row items-center justify-around rounded-full shadow-sm my-2"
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
      <View
        className="rounded-[16px]"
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
          <Text className="text-md p-2 px-5 text-white font-semibold">
            {t("range_date_amount_income_text")}
            {" Rp."}
            {Intl.NumberFormat("id").format(amount.income)}
          </Text>
          <Text className="text-md p-2 px-5 text-white font-semibold">
            {t("range_date_amount_outcome_text")}
            {" Rp."}
            {Intl.NumberFormat("id").format(amount.outcome)}
          </Text>
        </LinearGradient>
      </View>
      <View className={`${isDateOpen ? "" : "hidden"} m-5`}>
        <DateTimePicker
          mode="range"
          startDate={rangeDate?.startDate}
          endDate={rangeDate?.endDate}
          onChange={({ startDate, endDate }) => {
            setRangeDate({
              startDate,
              endDate,
            });
          }}
          styles={{
            button_next: {
              backgroundColor: PRIMARY_COLOR,
              borderRadius: "50%",
            },
            button_prev: {
              backgroundColor: PRIMARY_COLOR,
              borderRadius: "50%",
            },
            day_label: { color: PRIMARY_COLOR },
            today_label: { color: PRIMARY_COLOR },
            today: { borderColor: PRIMARY_COLOR, borderWidth: 1 },
            selected: { backgroundColor: PRIMARY_COLOR },
            selected_label: { color: "white" },
            range_fill: { backgroundColor: colors.gray[200] },
          }}
        />
      </View>
      {filteredDataExpense.length === 0 ? (
        <EmptyListComponent filterMonth={getRangeStringText()} />
      ) : (
        <ScrollView>
          <Pressable
            className="flex-1 items-center my-5"
            onPress={() => setIsBar((prev) => !prev)}
          >
            {isBar && chartData.labels.length <= 5 ? (
              <ProgressChart
                data={{
                  labels: chartData.labels,
                  data: chartData.data,
                }}
                width={width}
                height={220}
                strokeWidth={16}
                radius={32}
                chartConfig={{
                  backgroundGradientFrom: "transparent",
                  backgroundGradientTo: "transparent",
                  color: (opacity = 1) => `rgba(89, 172, 119, ${opacity})`,
                  labelColor: (opacity = 1) => `rgba(89, 172, 119, ${opacity})`,
                }}
                hideLegend={false}
              />
            ) : (
              <BarChart
                data={{
                  labels: chartData.labels,
                  datasets: [
                    {
                      data: chartData.data.map((val) => val * 100),
                    },
                  ],
                }}
                width={width - 20}
                height={220}
                fromZero
                yAxisInterval={1}
                yAxisLabel=""
                chartConfig={{
                  backgroundGradientFrom: "transparent",
                  backgroundGradientTo: "transparent",
                  color: (opacity = 1) => `rgba(89, 172, 119, ${opacity})`,
                  labelColor: (opacity = 1) => `rgba(89, 172, 119, ${opacity})`,
                }}
                yAxisSuffix="%"
                verticalLabelRotation={30}
              />
            )}
          </Pressable>
          <View className="flex py-5 gap-3">
            <Text className="text-primary font-semibold text-lg">
              {t("details_per_category_text")}
            </Text>
            {Object.entries(
              filteredDataExpense.reduce((previous, current) => {
                if (previous[current.category_id]) {
                  previous[current.category_id] += Number(current.amount);
                } else {
                  previous[current.category_id] = Number(current.amount);
                }
                return previous;
              }, {} as any),
            ).map(([key, value]) => (
              <View key={key + value} className="flex flex-row justify-between">
                <Text className="text-secondary">{t(key)}</Text>
                <Text className="text-secondary">
                  Rp. {Intl.NumberFormat("id").format(Number(value))}
                </Text>
              </View>
            ))}
          </View>
        </ScrollView>
      )}
    </View>
  );
};

export default Laporan;
