import React from 'react';
import { ScrollView, StyleSheet, Text } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors, Spacing, Typography } from '../../src/theme';

export default function NotificationsScreen() {
  const insets = useSafeAreaInsets();
  return (
    <ScrollView style={styles.screen} contentContainerStyle={{ paddingTop: insets.top + Spacing.base, paddingBottom: 160, paddingHorizontal: Spacing.containerPadding }}>
      <Text style={styles.title}>Notifications</Text>
      <Text style={styles.sub}>You're all caught up.</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: Colors.background },
  title: { ...Typography.headlineMd, color: Colors.primary, marginBottom: Spacing.base },
  sub: { ...Typography.bodyMd, color: Colors.onSurfaceVariant },
});
