import asyncStorage from "@react-native-async-storage/async-storage";

export const getData = async (key: string) => {
  try {
    const data = await asyncStorage.getItem(key);
    return data ? JSON.parse(data) : {};
  } catch (error) {
    console.log(`ERROR From get data with key ${key}, ${error}`);
    return {};
  }
};

export const setData = async (key: string, value: object) => {
  try {
    await asyncStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (error) {
    console.log(`ERROR From set data with key ${key}, ${error}`);
    return false;
  }
};

export const deleteData = async (key: string) => {
  try {
    await asyncStorage.removeItem(key);
    return true;
  } catch (error) {
    console.log(`ERROR From delete data with key ${key}, ${error}`);
    return false;
  }
};
