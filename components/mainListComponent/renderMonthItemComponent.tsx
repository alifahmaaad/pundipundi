import { useCallback } from "react";
import { FlatList, ListRenderItemInfo } from "react-native";
import ItemListHeaderComponent from "./itemListHeaderComponent";
import RenderItemComponent from "./renderItemComponent";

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

type renderMonthItemType = {
  date: string;
  listItem: Array<Item>;
  listCategory: categoryMap;
};
const RenderMonthItemComponent = ({
  date,
  listItem,
  listCategory,
}: renderMonthItemType) => {
  const renderItem = useCallback(
    ({ item }: ListRenderItemInfo<Item>) => {
      return (
        <RenderItemComponent
          item={item}
          date={date}
          listCategory={listCategory}
        />
      );
    },
    [listCategory]
  );

  return (
    <FlatList
      data={listItem}
      renderItem={renderItem}
      ListHeaderComponent={
        <ItemListHeaderComponent date={date} listItem={listItem} />
      }
      style={{ gap: 12 }}
      scrollEnabled={false}
    />
  );
};

export default RenderMonthItemComponent;
