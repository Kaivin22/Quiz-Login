import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter, usePathname } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors } from '../../constants/colors';
import { Routes } from '../../constants/routes';

type TabItem = { route: string; icon: string; label: string };

const TABS: TabItem[] = [
  { route: Routes.HOME,     icon: '🏠', label: 'Trang chủ' },
  { route: Routes.PROFILE,  icon: '👤', label: 'Cá nhân' },
  { route: Routes.SETTINGS, icon: '⚙️', label: 'Cài đặt' },
];

function normalisePath(p: string) {
  return p.replace(/\/\(tabs\)/, '') || '/';
}

const TAB_BAR_HEIGHT = 62;

export function BottomTabBar() {
  const router = useRouter();
  const pathname = usePathname();
  const insets = useSafeAreaInsets();
  const normalisedPath = normalisePath(pathname);

  return (
    <View style={[styles.container, { height: TAB_BAR_HEIGHT + insets.bottom, paddingBottom: insets.bottom }]}>
      {TABS.map((tab) => {
        const tabPath = normalisePath(tab.route);
        const isActive =
          normalisedPath === tabPath ||
          (tabPath !== '/' && normalisedPath.startsWith(tabPath));

        return (
          <TouchableOpacity
            key={tab.route}
            onPress={() => router.navigate(tab.route as any)}
            style={styles.tab}
            activeOpacity={0.75}
          >
            <Text style={[styles.tabIcon, isActive && styles.tabIconActive]}>
              {tab.icon}
            </Text>
            <Text style={[styles.tabLabel, isActive && styles.tabLabelActive]}>
              {tab.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    borderTopWidth: 1,
    borderTopColor: '#EEEEEE',
  },
  tab: {
    flex: 1,
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 2,
  },
  tabIcon: { fontSize: 20 },
  tabIconActive: { opacity: 1 },
  tabLabel: {
    fontSize: 10,
    fontWeight: '600',
    color: '#999',
  },
  tabLabelActive: {
    color: Colors.primary,
    fontWeight: '700',
  },
});
