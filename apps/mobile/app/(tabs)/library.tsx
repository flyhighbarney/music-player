import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors, Spacing, Typography } from '../../src/theme';

export default function LibraryScreen() {
  const insets = useSafeAreaInsets();
  return (
    <ScrollView style={styles.screen} contentContainerStyle={{ paddingTop: insets.top + Spacing.base, paddingBottom: 160, paddingHorizontal: Spacing.containerPadding }}>
      <Text style={styles.title}>Library</Text>
      <Text style={styles.sub}>Your saved music will appear here.</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: Colors.background },
  title: { ...Typography.headlineMd, color: Colors.primary, marginBottom: Spacing.base },
  sub: { ...Typography.bodyMd, color: Colors.onSurfaceVariant },
});
