import MainHeader from "@/components/mainHeader";
import FormModalComponent from "@/components/modal/formModalComponent";
import ModalContextComponent from "@/context/modalContextComponent";
import StorageContextComponent from "@/context/storageContextComponent";
import { Stack } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import "../global.css";
import { PRIMARY_COLOR } from "../services/constant";

export default function RootLayout() {
  return (
    <StorageContextComponent>
      <ModalContextComponent>
        <SafeAreaView className="w-full h-full">
          <MainHeader />
          <Stack
            screenOptions={{
              contentStyle: { backgroundColor: PRIMARY_COLOR },
            }}
          >
            <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
            <Stack.Screen
              name="edit/[date]/[id]"
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="category/index"
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="comingsoon/index"
              options={{ headerShown: false }}
            />
          </Stack>
          <FormModalComponent />
        </SafeAreaView>
      </ModalContextComponent>
    </StorageContextComponent>
  );
}
