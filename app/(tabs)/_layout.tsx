import { Tabs } from 'expo-router';
import { Text } from 'react-native';
import { Colors } from '@/constants/colors';
import { useCart } from '@/contexts/CartContext';

function CartTabIcon({ focused }: { focused: boolean }) {
  const { count } = useCart();
  return (
    <Text style={{ fontSize: 20 }}>
      {count > 0 ? `🛒 ${count}` : '🛒'}
    </Text>
  );
}

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: Colors.surface,
          borderTopColor: Colors.border,
        },
        tabBarActiveTintColor: Colors.primary,
        tabBarInactiveTintColor: Colors.textMuted,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{ title: 'Accueil', tabBarIcon: ({ focused }) => <Text style={{ fontSize: 20 }}>{focused ? '🏠' : '🏡'}</Text> }}
      />
      <Tabs.Screen
        name="catalogue"
        options={{ title: 'Catalogue', tabBarIcon: () => <Text style={{ fontSize: 20 }}>🛡️</Text> }}
      />
      <Tabs.Screen
        name="panier"
        options={{ title: 'Panier', tabBarIcon: CartTabIcon }}
      />
      <Tabs.Screen
        name="profil"
        options={{ title: 'Profil', tabBarIcon: () => <Text style={{ fontSize: 20 }}>👤</Text> }}
      />
    </Tabs>
  );
}
