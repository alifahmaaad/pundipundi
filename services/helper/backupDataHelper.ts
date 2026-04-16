import AsyncStorage from "@react-native-async-storage/async-storage";
import { decode, encode } from "base-64";
import * as DocumentPicker from "expo-document-picker";
import * as FileSystem from "expo-file-system/legacy";
import * as Sharing from "expo-sharing";
import { Platform } from "react-native";
import { KEY_MY_CATEGORY, KEY_MY_EXPENSE } from "../constant";
import { setData } from "../getData";

export const exportBase64Storage = async () => {
  try {
    const keys = await AsyncStorage.getAllKeys();
    const multiData = await AsyncStorage.multiGet(keys);

    const json = JSON.stringify(Object.fromEntries(multiData));
    const base64 = encode(json);

    if (Platform.OS === "web") {
      const blob = new Blob([base64], { type: "text/plain" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "pundipundibackup.txt";
      a.click();
      URL.revokeObjectURL(url);
      return "web-download";
    }

    const fileUri = FileSystem.documentDirectory + "pundipundibackup.txt";
    await FileSystem.writeAsStringAsync(fileUri, base64, {
      encoding: FileSystem.EncodingType.UTF8,
    });
    await Sharing.shareAsync(fileUri);
    return fileUri;
  } catch (error) {
    console.log(`${error}`);
  }
};

type importDataType = {
  mycategory?: string;
  myexpense?: string;
};

const validateImportedData = (data: any): data is importDataType => {
  const { mycategory, myexpense } = data;
  if (mycategory !== undefined) {
    const mycategoryJson = JSON.parse(mycategory);
    if (
      !(
        Object.keys(mycategoryJson).includes("income") &&
        Object.keys(mycategoryJson).includes("outcome")
      )
    )
      return false;
  }
  if (myexpense !== undefined) {
    JSON.parse(myexpense);
  }
  return true;
};

export const importBase64Storage = async () => {
  try {
    const result = await DocumentPicker.getDocumentAsync({
      type: "*/*",
    });

    if (result.canceled) return;

    const fileUri = result.assets[0].uri;
    const base64 = await FileSystem.readAsStringAsync(fileUri);
    const json = decode(base64);
    const data = JSON.parse(json);
    if (validateImportedData(data)) {
      data.myexpense &&
        (await setData(KEY_MY_EXPENSE, JSON.parse(data.myexpense)));
      data.mycategory &&
        (await setData(KEY_MY_CATEGORY, JSON.parse(data.mycategory)));
      return true;
    }
    return false;
  } catch (error) {
    console.log(`${error}`);
    return false;
  }
};
