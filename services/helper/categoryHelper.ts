import { t } from "i18next";
import listCategory from "../../assets/json/listCategory.json";
import { KEY_MY_CATEGORY } from "../constant";
import { deleteData, getData } from "../getData";

type categoryType = {
  title: string;
  icon: string;
};

type CategoryMap = {
  income: categoryType[];
  outcome: categoryType[];
};

export const getDataCategory = async () => {
  let category = await getData(KEY_MY_CATEGORY);
  if (Object.keys(category).length === 0) {
    category = listCategory;
  }
  return category;
};

export const dataSetCategory = async (
  dataToSave: categoryType & { titleBeforeEdit: string | null },
  transactionType: string
) => {
  let isUpdate = false;
  const categoryToSave: CategoryMap = await getDataCategory();

  const categoryByTransactionType =
    categoryToSave[transactionType as keyof CategoryMap];
  const indexIfExist = categoryByTransactionType.findIndex(
    (item) =>
      t(item.title) === t(dataToSave.titleBeforeEdit || "") ||
      t(item.title) === t(dataToSave.title)
  );

  if (indexIfExist >= 0) {
    // update if exist data
    isUpdate = true;
    categoryByTransactionType[indexIfExist] = dataToSave;
  } else {
    // add if not exist
    categoryByTransactionType.push(dataToSave);
  }

  return { data: categoryToSave, isUpdate };
};

export const dataDeleteCategory = async (
  transactionType: string,
  dataToDelete: categoryType
) => {
  const category = await getDataCategory();

  const filteredCategory = category[
    transactionType as keyof CategoryMap
  ].filter((item: categoryType) => item.title !== dataToDelete.title);

  category[transactionType as keyof CategoryMap] = filteredCategory;

  return category;
};

export const resetCategory = async (
  setDataFunction: (key: string, value: object) => Promise<boolean>
) => {
  const isSuccessDelete = await deleteData(KEY_MY_CATEGORY);
  if (isSuccessDelete) {
    return await setDataFunction(KEY_MY_CATEGORY, listCategory);
  }
  return isSuccessDelete;
};
