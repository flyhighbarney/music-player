import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors, Radius, Spacing, Typography } from '../../src/theme';

const ITEMS = [
  { title: 'Secure by default', detail: 'Favorites and preferences are stored using secure storage on device when available.' },
  { title: 'Local-first playback', detail: 'The app is ready to run locally and on the web without app-store publishing.' },
  { title: 'Privacy ready', detail: 'No secrets are embedded in the client bundle; environment-based config is the recommended next step.' },
];

export default function NotificationsScreen() {
  const insets = useSafeAreaInsets();
  return (
    <ScrollView style={styles.screen} contentContainerStyle={{ paddingTop: insets.top + Spacing.base, paddingBottom: 160, paddingHorizontal: Spacing.containerPadding }}>
      <Text style={styles.title}>Updates</Text>
      <Text style={styles.sub}>A concise view of what is ready and what remains for production rollout.</Text>
      {ITEMS.map((item) => (
        <View key={item.title} style={styles.card}>
          <Text style={styles.cardTitle}>{item.title}</Text>
          <Text style={styles.cardDetail}>{item.detail}</Text>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: Colors.background },
  title: { ...Typography.headlineMd, color: Colors.primary, marginBottom: Spacing.base },
  sub: { ...Typography.bodyMd, color: Colors.onSurfaceVariant, marginBottom: Spacing.sectionGap },
  card: { backgroundColor: Colors.glass, borderWidth: 1, borderColor: Colors.glassBorder, borderRadius: Radius.xl, padding: Spacing.containerPadding, marginBottom: Spacing.base },
  cardTitle: { ...Typography.labelMd, color: Colors.primary, marginBottom: 4 },
  cardDetail: { ...Typography.bodyMd, color: Colors.onSurfaceVariant },
});
