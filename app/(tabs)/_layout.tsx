import CustomButton from "@/components/customComponent/customAddButton";
import CustomTabsButton from "@/components/customComponent/customTabsButton";

import { Tabs } from "expo-router";
import { useCallback, useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Animated, useWindowDimensions, View } from "react-native";

import { useGlobalModal } from "@/context/modalContextComponent";
import tabValue from "../../assets/json/tabValue.json";

export default function TabLayout() {
  const [focusedIndex, setFocusedIndex] = useState(0);
  const { width } = useWindowDimensions();
  const tabRange = tabValue.length;

  const { t } = useTranslation();
  const { openModal } = useGlobalModal();
  const indicatorAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    moveIndicator(focusedIndex);
  }, [focusedIndex]);

  const moveIndicator = (index: number) => {
    Animated.timing(indicatorAnim, {
      toValue: index,
      useNativeDriver: false,
    }).start();
  };

  const renderAddButton = useCallback(() => {
    return <CustomButton onPress={openModal} />;
  }, [openModal]);

  const renderTabsButton = useCallback(
    (props: any) => {
      return (
        <CustomTabsButton
          {...props}
          setFocusedIndex={setFocusedIndex}
          focusedIndex={focusedIndex}
        />
      );
    },
    [focusedIndex]
  );

  return (
    <View style={{ flex: 1 }}>
      <Animated.View
        style={{
          position: "absolute",
          bottom: 15,
          left: 0,
          width: width / tabRange,
          height: 60,
          borderRadius: 50,
          backgroundColor: "white",
          zIndex: 0,
          transform: [
            {
              translateX: indicatorAnim.interpolate({
                inputRange: [0, tabRange - 1],
                outputRange: [0, (width / tabRange) * (tabRange - 1)],
              }),
            },
          ],
        }}
      />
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
            borderTopColor: "transparent",
            marginVertical: 15,
            height: 60,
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
          )
        )}
      </Tabs>
    </View>
  );
}
