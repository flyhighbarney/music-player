import { Tabs } from 'expo-router';
import { StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Radius, Spacing } from '../../src/theme';
import { MiniPlayer } from '../../src/components/MiniPlayer';
import { GlassContainer } from '../../src/components/GlassContainer';

function TabBar({ state, navigation }: any) {
  const insets = useSafeAreaInsets();
  const tabs = [
    { name: 'index',         icon: 'home-outline',          iconFilled: 'home' },
    { name: 'library',       icon: 'library-outline',       iconFilled: 'library' },
    { name: 'player',        icon: 'play-circle-outline',   iconFilled: 'play-circle' },
    { name: 'search',        icon: 'search-outline',        iconFilled: 'search' },
    { name: 'notifications', icon: 'notifications-outline', iconFilled: 'notifications' },
  ];

  return (
    <View style={[styles.container, { paddingBottom: insets.bottom + Spacing.base }]}>
      <MiniPlayer />
      <GlassContainer style={styles.bar}>
        <View style={styles.barInner}>
          {state.routes.map((route: any, i: number) => {
            const focused = state.index === i;
            const tab = tabs[i];
            return (
              <View key={route.key} style={styles.tabItem}>
                <Ionicons
                  name={(focused ? tab.iconFilled : tab.icon) as any}
                  size={24}
                  color={focused ? Colors.primary : `${Colors.onSurfaceVariant}99`}
                  onPress={() => navigation.navigate(route.name)}
                  style={focused ? styles.activeIcon : undefined}
                />
              </View>
            );
          })}
        </View>
      </GlassContainer>
    </View>
  );
}

export default function TabsLayout() {
  return (
    <Tabs tabBar={(props) => <TabBar {...props} />} screenOptions={{ headerShown: false }}>
      <Tabs.Screen name="index" />
      <Tabs.Screen name="library" />
      <Tabs.Screen name="player" />
      <Tabs.Screen name="search" />
      <Tabs.Screen name="notifications" />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: Spacing.containerPadding,
  },
  bar: {
    borderRadius: Radius.full,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: Colors.glassBorder,
  },
  barInner: {
    flexDirection: 'row',
    height: 56,
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingHorizontal: Spacing.containerPadding,
  },
  tabItem: { alignItems: 'center', justifyContent: 'center', flex: 1 },
  activeIcon: {
    shadowColor: Colors.primary,
    shadowOpacity: 0.6,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 0 },
  },
});
