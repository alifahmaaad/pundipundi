import { t } from "i18next";
import React from "react";
import { Pressable, Text } from "react-native";

type buttonType = {
  action: () => void;
  text: string;
  isPrimary: boolean;
};

const ButtonComponent = ({ action, text, isPrimary }: buttonType) => {
  return (
    <Pressable
      className={`${
        isPrimary ? "bg-primary" : "bg-white shadow-sm"
      } rounded-full p-2 px-10`}
      onPress={action}
    >
      <Text
        className={`font-bold text-md ${
          isPrimary ? "text-white" : "text-primary"
        }`}
      >
        {t(text)}
      </Text>
    </Pressable>
  );
};

export default ButtonComponent;
