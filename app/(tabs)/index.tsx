import EmptyListComponent from "@/components/mainListComponent/emptyListComponent";
import ItemHeaderComponent from "@/components/mainListComponent/itemHeaderComponent";
import RenderMonthItemComponent from "@/components/mainListComponent/renderMonthItemComponent";
import moment from "moment";
// @ts-ignore
import "moment/locale/id";

import BalanceComponent from "@/components/balanceComponent";
import { useStorageContext } from "@/context/storageContextComponent";
import { KEY_MY_EXPENSE } from "@/services/constant";
import { getTotalAmount } from "@/services/getAmount";
import { getDataCategory } from "@/services/helper/categoryHelper";
import { useCallback, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { FlatList, ListRenderItemInfo, View } from "react-native";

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

type CategoryMap = {
  income: CategoryType[];
  outcome: CategoryType[];
};

const Dashboard = () => {
  const { i18n } = useTranslation();
  const { getDataStorageContext, triggerData } = useStorageContext();

  const [locale, setLocale] = useState(i18n.language);
  const [listOfMonths, setListOfMonths] = useState(moment.months());
  const [dataExpense, setDataExpense] = useState<object | null>(null);
  const [dataBalance, setDataBalance] = useState<number>(0);
  const [listCategory, setListCategory] = useState<CategoryMap>({
    income: [],
    outcome: [],
  });
  const [filteredDataExpense, setFilteredDataExpense] = useState<object>(
    dataExpense ?? {},
  );
  const [filterMonth, setFilterMonth] = useState<string>(
    moment().format("MMMM"),
  );

  const filteringDataExpense = () => {
    const filteredEntries = dataExpense
      ? Object.entries(dataExpense).filter(([key]) => {
          return moment(key).format("MMMM") === filterMonth;
        })
      : [];
    const filteredExpense = Object.fromEntries(filteredEntries);
    setFilteredDataExpense(filteredExpense);
  };

  useEffect(() => {
    const fetchDataStorage = async () => {
      const expense = await getDataStorageContext(KEY_MY_EXPENSE);
      const sortedExpense = Object.fromEntries(
        Object.entries(expense).sort(
          ([a], [b]) => new Date(b).getTime() - new Date(a).getTime(),
        ),
      );
      setDataExpense(sortedExpense);
      const { income, outcome } = getTotalAmount(
        Object.values(sortedExpense).flat() || [],
      );
      setDataBalance(income - outcome);
    };
    fetchDataStorage();
  }, [triggerData]);

  useEffect(() => {
    moment.locale(i18n.language);
    setLocale(i18n.language);
    setListOfMonths(moment.months());
    setFilterMonth(moment().month(filterMonth).format("MMMM"));
  }, [i18n.language]);

  useEffect(() => {
    if (dataExpense) filteringDataExpense();
  }, [filterMonth, dataExpense]);

  useEffect(() => {
    const getAllCategory = async () => {
      setListCategory(await getDataCategory());
    };
    getAllCategory();
  }, []);

  const renderMonthItem = useCallback(
    ({ item }: ListRenderItemInfo<[string, Item[]]>) => {
      const [date, listItem] = item;
      return (
        <RenderMonthItemComponent
          date={date}
          listItem={listItem}
          listCategory={listCategory}
        />
      );
    },
    [listCategory],
  );

  return (
    <View className="flex-1 flex justify-center bg-background">
      <BalanceComponent balance={Intl.NumberFormat("id").format(dataBalance)} />
      <FlatList
        key={locale}
        data={Object.entries(filteredDataExpense)}
        ListHeaderComponent={
          <ItemHeaderComponent
            filterMonth={filterMonth}
            listOfMonths={listOfMonths}
            setFilterMonth={setFilterMonth}
          />
        }
        ListEmptyComponent={<EmptyListComponent filterMonth={filterMonth} />}
        renderItem={renderMonthItem}
        contentContainerStyle={{
          marginHorizontal: 20,
          paddingVertical: 15,
          flexGrow: 1,
          justifyContent:
            Object.keys(filteredDataExpense).length === 0
              ? "center"
              : "flex-start",
        }}
      />
    </View>
  );
};

export default Dashboard;
