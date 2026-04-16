import moment from "moment";
import { getData } from "../getData";

export const dataSetForm = async (key: any, value: any) => {
  const currentData = await getData(key);
  const { date, ...valueWithoutDate } = value;
  const formattedDate = date || moment().format("YYYY-MM-DD");
  const idIndex = currentData[formattedDate]?.findIndex(
    (item: any) => item.id === value.id
  );

  if (currentData[formattedDate] === undefined) {
    currentData[formattedDate] = [{ id: "1", ...valueWithoutDate }];
  } else if (idIndex >= 0) {
    currentData[formattedDate][idIndex] = valueWithoutDate;
  } else {
    const lastId =
      currentData[formattedDate]?.[currentData[formattedDate].length - 1]?.id ||
      0;

    currentData[formattedDate].push({
      id: (Number(lastId) + 1).toString(),
      ...valueWithoutDate,
    });
  }
  return currentData;
};

export const deleteDataForm = async (key: string, id: string, date: string) => {
  const currentData = await getData(key);
  currentData[date] = currentData[date]?.filter((item: any) => item.id !== id);
  if (currentData[date].length === 0) delete currentData[date];

  return currentData;
};
