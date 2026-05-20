import MainHeader from "@/components/mainHeader";
import FormModalComponent from "@/components/modal/formModalComponent";
import ModalContextComponent from "@/context/modalContextComponent";
import StorageContextComponent from "@/context/storageContextComponent";
import { BACKGROUND_COLOR } from "@/services/constant";
import { Stack } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import "../global.css";

export default function RootLayout() {
  return (
    <StorageContextComponent>
      <ModalContextComponent>
        <SafeAreaView
          className="w-full h-full"
          style={{ backgroundColor: BACKGROUND_COLOR }}
        >
          <MainHeader />
          <Stack
            screenOptions={{
              contentStyle: { backgroundColor: BACKGROUND_COLOR },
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
