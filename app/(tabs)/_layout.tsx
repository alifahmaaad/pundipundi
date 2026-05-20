import CustomButton from "@/components/customComponent/customAddButton";
import CustomTabsButton from "@/components/customComponent/customTabsButton";

import { Tabs } from "expo-router";
import { useCallback } from "react";
import { useTranslation } from "react-i18next";
import { View } from "react-native";

import { useGlobalModal } from "@/context/modalContextComponent";
import { SECONDARY_COLOR } from "@/services/constant";
import tabValue from "../../assets/json/tabValue.json";

export default function TabLayout() {
  const { t } = useTranslation();
  const { openModal } = useGlobalModal();

  const renderAddButton = useCallback(() => {
    return <CustomButton onPress={openModal} />;
  }, [openModal]);

  const renderTabsButton = (props: any) => {
    return <CustomTabsButton {...props} />;
  };

  return (
    <View style={{ flex: 1 }}>
      <Tabs
        screenOptions={{
          tabBarItemStyle: {
            flex: 1,
            justifyContent: "center",
            alignItems: "center",
            height: 60,
          },
          tabBarStyle: {
            backgroundColor: "transparent",
            borderWidth: 0,
            borderTopWidth: 0,
            shadowColor: "transparent",
            borderTopColor: SECONDARY_COLOR,
            paddingTop: 10,
            height: 80,
            borderTopStartRadius: 25,
            borderTopEndRadius: 25,
            boxShadow: "0 0 10px 2px rgba(183, 184, 184, 0.4)",
          },
          tabBarShowLabel: false,
        }}
      >
        {tabValue?.map((tabItem, idx) =>
          tabItem.isAddButton ? (
            <Tabs.Screen
              key={tabItem.name}
              name={tabItem.name}
              options={{
                tabBarButton: renderAddButton,
              }}
            />
          ) : (
            <Tabs.Screen
              key={tabItem.name}
              name={tabItem.name}
              options={{
                title: t(tabItem.title || ""),
                headerShown: false,
                tabBarButton: (props) =>
                  renderTabsButton({
                    ...props,
                    icon: tabItem.icon,
                    index: idx,
                  }),
              }}
            />
          ),
        )}
      </Tabs>
    </View>
  );
}
