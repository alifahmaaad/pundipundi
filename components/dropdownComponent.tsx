import { LIST_ITEM_ICON_SIZE, PRIMARY_COLOR } from "@/services/constant";
import { Ionicons } from "@expo/vector-icons";
import { useTranslation } from "react-i18next";
import { FlatList, Pressable, Text, View } from "react-native";

type dropdownType = {
  value: string;
  isOpen: boolean;
  onChange: (value: string) => void;
  setIsOpenCategory: React.Dispatch<React.SetStateAction<boolean>>;
  listCategory: Array<categoryType>;
};

type categoryType = {
  title: string;
  icon: string;
};

const DropdownComponent = ({
  value,
  isOpen,
  onChange,
  setIsOpenCategory,
  listCategory,
}: dropdownType) => {
  const { t } = useTranslation();

  const handleOnPress = (value: string) => {
    setIsOpenCategory(false);
    onChange(value);
  };

  if (!isOpen) return null;
  return (
    <View className="flex absolute top-[9rem] left-0 right-0 rounded-lg w-full bg-white rounded-xl p-3 shadow-md z-30">
      <FlatList
        data={listCategory}
        renderItem={({ item }) => (
          <Pressable
            className="w-full flex flex-row justify-start items-center px-5 py-2 rounded-xl bg-white gap-5"
            onPress={() => handleOnPress(item.title)}
          >
            <Ionicons
              name={
                (item.icon in Ionicons.glyphMap
                  ? item.icon
                  : "book") as keyof typeof Ionicons.glyphMap
              }
              size={LIST_ITEM_ICON_SIZE}
              color={value === item.title ? "black" : PRIMARY_COLOR}
            />
            <Text
              className={`${
                value === item.title ? "text-black" : "text-primary"
              } font-semibold`}
            >
              {t(item.title)}
            </Text>
          </Pressable>
        )}
        keyExtractor={(item) => item.title}
        contentContainerStyle={{ gap: 10 }}
        style={{ maxHeight: 150 }}
      />
    </View>
  );
};

export default DropdownComponent;
