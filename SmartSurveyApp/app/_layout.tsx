// @ts-nocheck
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { Drawer } from 'expo-router/drawer';
import { StatusBar } from 'expo-status-bar';

import { SurveyProvider } from '@/components/SurveyContext';
import CustomDrawerContent from '@/components/CustomDrawerContent';
import { AppColors } from '@/constants/theme';

export const unstable_settings = {
  anchor: '(tabs)',
};

export default function RootLayout() {
  const theme = AppColors.dark;

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SurveyProvider>
        <Drawer
          drawerContent={(props) => <CustomDrawerContent {...props} />}
          screenOptions={{
            headerShown: false,
            drawerStyle: {
              backgroundColor: theme.background,
              width: 280,
            },
            drawerType: 'slide',
            overlayColor: 'rgba(0,0,0,0.6)',
            sceneStyle: { backgroundColor: theme.background },
          }}
        >
          <Drawer.Screen name="(tabs)"         options={{ headerShown: false }} />
          <Drawer.Screen name="camera"          options={{ headerShown: false }} />
          <Drawer.Screen name="contacts"        options={{ headerShown: false }} />
          <Drawer.Screen name="location"        options={{ headerShown: false }} />
          <Drawer.Screen name="clipboard"       options={{ headerShown: false }} />
          <Drawer.Screen name="survey-preview"  options={{ headerShown: false }} />
          <Drawer.Screen name="settings"        options={{ headerShown: false }} />
          <Drawer.Screen name="profile"         options={{ headerShown: false }} />
        </Drawer>
        <StatusBar style="light" backgroundColor={theme.surface} />
      </SurveyProvider>
    </GestureHandlerRootView>
  );
}
