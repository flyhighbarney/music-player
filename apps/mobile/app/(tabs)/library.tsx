import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Radius, Spacing, Typography } from '../../src/theme';
import { TRACK_CATALOG } from '../../src/data/catalog';
import { usePlayerStore } from '../../src/stores/playerStore';

export default function LibraryScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { favoriteTrackIds, recentTracks, playTrack, toggleFavorite } = usePlayerStore();

  const favoriteTracks = TRACK_CATALOG.filter((track) => favoriteTrackIds.includes(track.id));
  const recent = recentTracks.length ? recentTracks : TRACK_CATALOG.slice(0, 3);

  return (
    <ScrollView style={styles.screen} contentContainerStyle={{ paddingTop: insets.top + Spacing.base, paddingBottom: 160, paddingHorizontal: Spacing.containerPadding }}>
      <Text style={styles.title}>Library</Text>
      <Text style={styles.sub}>Your favorites, recents, and saved listening sessions.</Text>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Favorites</Text>
        {favoriteTracks.length ? favoriteTracks.map((track) => (
          <Pressable key={track.id} style={styles.trackRow} onPress={() => { playTrack(track, TRACK_CATALOG); router.push('/now-playing'); }}>
            <Image source={{ uri: track.artwork }} style={styles.trackArt} contentFit="cover" />
            <View style={{ flex: 1 }}>
              <Text style={styles.trackTitle}>{track.title}</Text>
              <Text style={styles.trackArtist}>{track.artist}</Text>
            </View>
            <Pressable onPress={(event) => { event.stopPropagation(); toggleFavorite(track.id); }} hitSlop={8}>
              <Ionicons name="heart" size={20} color={Colors.primary} />
            </Pressable>
          </Pressable>
        )) : <Text style={styles.emptyState}>You have no favorites yet. Tap a heart from the home or search screens.</Text>}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Recent</Text>
        {recent.map((track) => (
          <Pressable key={track.id} style={styles.trackRow} onPress={() => { playTrack(track, TRACK_CATALOG); router.push('/now-playing'); }}>
            <Image source={{ uri: track.artwork }} style={styles.trackArt} contentFit="cover" />
            <View style={{ flex: 1 }}>
              <Text style={styles.trackTitle}>{track.title}</Text>
              <Text style={styles.trackArtist}>{track.artist}</Text>
            </View>
            <Ionicons name="play-circle" size={20} color={Colors.primary} />
          </Pressable>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: Colors.background },
  title: { ...Typography.headlineMd, color: Colors.primary, marginBottom: Spacing.base },
  sub: { ...Typography.bodyMd, color: Colors.onSurfaceVariant, marginBottom: Spacing.sectionGap },
  section: { marginBottom: Spacing.sectionGap },
  sectionTitle: { ...Typography.headlineSm, color: Colors.primary, marginBottom: Spacing.containerPadding },
  trackRow: { flexDirection: 'row', alignItems: 'center', gap: Spacing.base * 2, paddingVertical: 10 },
  trackArt: { width: 56, height: 56, borderRadius: Radius.lg },
  trackTitle: { ...Typography.labelMd, color: Colors.primary },
  trackArtist: { ...Typography.labelSm, color: Colors.outline },
  emptyState: { ...Typography.bodyMd, color: Colors.outline, paddingVertical: Spacing.base },
});
