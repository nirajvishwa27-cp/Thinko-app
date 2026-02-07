import { Stack } from "expo-router";
import { PaperProvider } from "react-native-paper";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const queryClient = new QueryClient();

export default function RootLayout() {
  return (
    <QueryClientProvider client={queryClient}>
      <PaperProvider>
      <Stack
          screenOptions={{
            headerShown: false, 
          }}
        />
    </PaperProvider>
    </QueryClientProvider>
  );
}
