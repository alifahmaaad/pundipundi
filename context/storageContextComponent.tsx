import { getData, setData } from "@/services/getData";
import {
  createContext,
  ReactNode,
  SetStateAction,
  useContext,
  useMemo,
  useState,
} from "react";

type Item = {
  id: string;
  title: string;
  category_id: string;
  transactionType: string;
  amount: string;
};

type StorageContextType = {
  getDataStorageContext: (
    key: string
  ) => Promise<Record<string, Item[]> | object>;
  setDataStorageContext: (key: string, value: object) => Promise<boolean>;
  triggerData: boolean; // this value just for trigger useEffect only
  setTriggerData: React.Dispatch<SetStateAction<boolean>>;
};

const StorageContext = createContext<StorageContextType | null>(null);

export const useStorageContext = () => {
  const context = useContext(StorageContext);
  if (!context)
    throw new Error(
      "useStorageContext must be used within StorageContextProvider"
    );
  return context;
};

const StorageContextComponent = ({ children }: { children: ReactNode }) => {
  const [triggerData, setTriggerData] = useState(false);

  const getDataStorageContext = async (key: string): Promise<object> => {
    const data = await getData(key);
    return data;
  };

  const setDataStorageContext = async (key: string, value: any) => {
    const isSet = await setData(key, value);
    setTriggerData((prev) => !prev);
    return isSet;
  };

  const dataStorageValue = useMemo(
    () => ({
      getDataStorageContext,
      setDataStorageContext,
      triggerData,
      setTriggerData,
    }),
    [triggerData]
  );

  return (
    <StorageContext.Provider value={dataStorageValue}>
      {children}
    </StorageContext.Provider>
  );
};

export default StorageContextComponent;
