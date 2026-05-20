import RenderItemComponent from "@/components/mainListComponent/renderItemComponent";
import { useStorageContext } from "@/context/storageContextComponent";
import { KEY_MY_EXPENSE } from "@/services/constant";
import { getDataCategory } from "@/services/helper/categoryHelper";
import moment from "moment";
import React, { useCallback, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  FlatList,
  ListRenderItemInfo,
  Text,
  TextInput,
  View,
} from "react-native";
import colors from "tailwindcss/colors";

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

const Pencarian = () => {
  const { t } = useTranslation();
  const { triggerData, getDataStorageContext } = useStorageContext();
  const [searchResult, setSearchResult] = useState<(Item & { date: string })[]>(
    [],
  );
  const [dataExpense, setDataExpense] = useState<(Item & { date: string })[]>(
    [],
  );
  const [searchValue, setSearchValue] = useState<string>("");
  const [listCategory, setListCategory] = useState<CategoryMap>({
    income: [],
    outcome: [],
  });

  const filterExpense = () => {
    if (searchValue === "") setSearchResult(dataExpense);
    else
      setSearchResult(
        dataExpense?.filter(
          (item) =>
            item.title.toLowerCase().includes(searchValue.toLowerCase()) ||
            item.amount.toLowerCase().includes(searchValue.toLowerCase()) ||
            moment(item.date)
              .format("dddd, D MMMM YYYY")
              .toLowerCase()
              .includes(searchValue.toLowerCase()) ||
            t(item.category_id).toLowerCase().includes(searchValue),
        ),
      );
  };

  const flattenExpense = (expense: Record<string, Item[]>) => {
    return Object.entries(expense).flatMap(([date, items]) =>
      items.map((item: Item) => ({ ...item, date })),
    );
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
    filterExpense();
  }, [searchValue, dataExpense]);

  useEffect(() => {
    const getAllCategory = async () => {
      setListCategory(await getDataCategory());
    };
    getAllCategory();
  }, []);

  const renderItem = useCallback(
    ({ item }: ListRenderItemInfo<Item & { date: string }>) => {
      return (
        <RenderItemComponent
          item={item}
          date={item.date}
          listCategory={listCategory}
        />
      );
    },
    [listCategory],
  );

  return (
    // check index list item
    <View className="flex-1 bg-background p-5">
      <Text className="text-primary font-bold text-xl self-center py-5">
        {t("search_page_text")}
      </Text>
      <TextInput
        placeholder={t("search_text_placeholder")}
        placeholderTextColor={colors.gray[400]}
        className="w-full px-5 py-2 rounded-full shadow-sm"
        onChangeText={(val) => setSearchValue(val)}
        value={searchValue}
      />
      <View className="flex-1 pt-5">
        <FlatList
          data={searchResult}
          renderItem={renderItem}
          style={{ gap: 12 }}
          scrollEnabled={false}
        />
      </View>
    </View>
  );
};

export default Pencarian;
