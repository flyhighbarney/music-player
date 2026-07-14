import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React, { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Radius, Spacing, Typography } from '../../src/theme';
import { BROWSE_CATEGORIES, TRACK_CATALOG } from '../../src/data/catalog';
import { usePlayerStore } from '../../src/stores/playerStore';

const RECENT = ['Flume', 'Zedd', 'Electronic Focus'];

export default function SearchScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { playTrack } = usePlayerStore();
  const [query, setQuery] = useState('');
  const [recent, setRecent] = useState(RECENT);

  const filteredTracks = useMemo(() => {
    const value = query.trim().toLowerCase();
    if (!value) return TRACK_CATALOG.slice(0, 3);

    return TRACK_CATALOG.filter((track) => [track.title, track.artist, track.genre, track.album].some((field) => field.toLowerCase().includes(value)));
  }, [query]);

  const handlePlay = (track: (typeof TRACK_CATALOG)[number]) => {
    playTrack(track, TRACK_CATALOG);
    router.push('/now-playing');
  };

  return (
    <ScrollView style={styles.screen} contentContainerStyle={{ paddingTop: insets.top + Spacing.sectionGap, paddingBottom: 160 }} showsVerticalScrollIndicator={false}>
      <View style={styles.glowTL} pointerEvents="none" />
      <View style={styles.glowBR} pointerEvents="none" />

      <View style={{ paddingHorizontal: Spacing.containerPadding }}>
        <View style={styles.searchBar}>
          <Ionicons name="search" size={20} color={Colors.outline} style={{ marginRight: 12 }} />
          <TextInput
            style={styles.searchInput}
            placeholder="Artists, songs, or podcasts"
            placeholderTextColor={Colors.outline}
            value={query}
            onChangeText={setQuery}
            returnKeyType="search"
          />
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Recent Searches</Text>
            <Pressable onPress={() => setRecent([])}><Text style={styles.action}>Clear All</Text></Pressable>
          </View>
          <View style={styles.chips}>
            {recent.map((r) => (
              <Pressable key={r} style={styles.chip} onPress={() => setQuery(r)}>
                <Text style={styles.chipText}>{r}</Text>
                <Ionicons name="close" size={14} color={Colors.outline} onPress={() => setRecent((p) => p.filter((x) => x !== r))} />
              </Pressable>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Results</Text>
            <Text style={styles.action}>{query ? 'Live search' : 'Popular now'}</Text>
          </View>
          {filteredTracks.map((track) => (
            <Pressable key={track.id} style={styles.trackRow} onPress={() => handlePlay(track)}>
              <Image source={{ uri: track.artwork }} style={styles.trackArt} contentFit="cover" />
              <View style={{ flex: 1 }}>
                <Text style={styles.trackTitle}>{track.title}</Text>
                <Text style={styles.trackArtist}>{track.artist}</Text>
              </View>
              <Ionicons name="play" size={20} color={Colors.outline} />
            </Pressable>
          ))}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Browse All</Text>
          <View style={styles.categoryGrid}>
            {BROWSE_CATEGORIES.map((cat) => (
              <Pressable key={cat.id} style={styles.categoryCard}>
                <LinearGradient colors={['transparent', 'rgba(0,0,0,0.55)']} style={StyleSheet.absoluteFill} />
                <Text style={styles.categoryLabel}>{cat.label}</Text>
              </Pressable>
            ))}
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: Colors.background },
  glowTL: { position: 'absolute', top: -100, left: -100, width: 300, height: 300, borderRadius: 150, backgroundColor: 'rgba(255,255,255,0.03)' },
  glowBR: { position: 'absolute', bottom: -50, right: -50, width: 250, height: 250, borderRadius: 125, backgroundColor: 'rgba(255,255,255,0.03)' },
  searchBar: { flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.glass, borderWidth: 1, borderColor: Colors.glassBorder, borderRadius: Radius.full, paddingHorizontal: Spacing.containerPadding, paddingVertical: 14, marginBottom: Spacing.sectionGap },
  searchInput: { flex: 1, ...Typography.bodyLg, color: Colors.primary },
  section: { marginBottom: Spacing.sectionGap },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: Spacing.containerPadding },
  sectionTitle: { ...Typography.headlineSm, color: Colors.primary },
  action: { ...Typography.labelMd, color: Colors.outline },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  chip: { flexDirection: 'row', alignItems: 'center', gap: 8, backgroundColor: Colors.glass, borderWidth: 1, borderColor: Colors.glassBorder, borderRadius: Radius.full, paddingHorizontal: Spacing.containerPadding, paddingVertical: 8 },
  chipText: { ...Typography.labelMd, color: Colors.primary },
  trackRow: { flexDirection: 'row', alignItems: 'center', gap: Spacing.base * 2, paddingVertical: 10 },
  trackArt: { width: 64, height: 64, borderRadius: Radius.lg },
  trackTitle: { ...Typography.labelMd, color: Colors.primary },
  trackArtist: { ...Typography.labelSm, color: Colors.outline },
  categoryGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.base * 2, marginTop: Spacing.containerPadding },
  categoryCard: { width: '47%', aspectRatio: 1, borderRadius: Radius.xl, overflow: 'hidden', justifyContent: 'flex-end', padding: Spacing.base * 2, backgroundColor: 'rgba(168,85,247,0.2)' },
  categoryLabel: { ...Typography.labelLg, color: Colors.primary, fontWeight: '700' },
});
