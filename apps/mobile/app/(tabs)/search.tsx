import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Radius, Spacing, Typography } from '../../src/theme';
import { usePlayerStore } from '../../src/stores/playerStore';

const RECENT = ['Flume', 'Zedd', 'Electronic Focus'];

const TRENDING = [
  { id: '1', title: 'Naomi', artist: 'Flume', artwork: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDTJIK9aWtLTN3ZZviKdCOaDrZiMXppeMrCojS1ZgxUcZHcQO-Uj-Vhn0P2ABwhgUOZIcT0YGpvixrPaIx_YFFdic0Uzn193Stqp8k3nw1SBMrPRHWZm_f5Gw2TyCQiniXKStnDrJhZsF5He2LZZayqY3s6LrOwxIE3Ux6TVNu3WZ_FSAXLbQAlI1wyrRj122ssASlO5j8JXiXj0H5sbm0rMCKgNrR2wnNAbtL3VvN4knn3CcKuge53a_3yFQY5PeyirKqkimEE75n8', duration: 203 },
  { id: '2', title: 'True Colors', artist: 'Zedd & Marshmello', artwork: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDHIniG9Elj3GkNrV5pqIPmFKndRPvTPYe2_Zg2VcqxcdSjbbkysH7v2Cc2cngsscppH4ibjYkLVjSke3TwYc2ANhcpip3xW8nyNGTQvxXXVMovf491K2NWnlAglJsAzBJBFI9JicWztFA2nMAtP-uZPvOknjZqV_O6nDOYb_NncxFGP0-LlB4s9EhVVW4FVsIQ9bIha0C1NQEU3FUf5uyync6v2g9tqxuPZyuK0ig534RhuXUdBR2FCUqZXmSmUfqYsW3Kvt25TjiB', duration: 195 },
];

const CATEGORIES = [
  { id: 'chill', label: 'Chill', color: 'rgba(168,85,247,0.2)', artwork: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAzUL8NTeyNh6cJXS3nnJflfY2uEI3d8_2MGawPM_9JOxWYj9p6slm21k4xKh-wv2k-s948ayBpSqRNKfhgFaJgljQEmzD4TTYVsVnVp49pAlnwBhA_J_Emz1uHh1IyWdERCIoMrNZW_fxTGuOsfs6vNkOjQ7Dqzwn_aivgb5BbgoKrqtiDM1-ikbx2aweqApEhqk9f4k3DXOy939q8cW4OlRwradndfyB_LT8i--0YKnBfg4cIkRQkYCSU6NQiLqDe7U9BqE5IdVSA' },
  { id: 'workout', label: 'Workout', color: 'rgba(239,68,68,0.2)', artwork: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBqAZpYdhVcEarh1NIg95srRzf0S3QayqWPX8ojruRSwsFIFpCTnhruDwyh7KZbV-GbKfInWt6pJCii9V2MXPQurbv6ZfyzBqw1UIt4B_YFKDnvB5we6QYd3TrYBJFXO5uPSFXYKPPgQO2Fj-GuM5oO4HzQ2Vq8B_daIrnBzW3aSgxifT9x01aeD3DqCAfUnCNtOYgTmodYf3tXOvLx_Jv2d8dvzILdcepgfUpZI-mjiUSuaQVs4DCsiJfCJlaMwyupRNzogvD-Ywwg' },
  { id: 'focus', label: 'Focus', color: 'rgba(59,130,246,0.2)', artwork: 'https://lh3.googleusercontent.com/aida-public/AB6AXuByr2WvMxKNfsFk3SsKui4kbuVG4XU9RWI0iDNtXvsflNdrZbcph69yaM7C6LjREixda-oy9h2IdB1eC-EpS1_C9rV5lZ-IUQJd9eGV8LsfDyqRmShLINdffnyave4MSZhjr0AWmIqbv0MY5fGWBiEkjhcbmxAHiZ0J7jJ2gUCBTT1gFKmvbubGzR8hVBELhIHqQqT2qcLsTewvhvFdSxs4Q08nIhwtVC_7oZbUWNKk3YI701gB3-yUcTWYff62siKiktHSg5ZnSI9J' },
  { id: 'jazz', label: 'Jazz', color: 'rgba(245,158,11,0.2)', artwork: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC-oYVJEgVI6uDaQxIVksZqSAeIDQIDRgnD3gDsQzEBvK6F8ovuPboeGaT_mpRlW9rCGidPrSXaOMPA9NkcmueskAcELbFEBFcX-72_hsfVJmea1DhJWT0JFUlE4Zq4k9o4lZ7AdFlReoA-Tse_vqQHUiXmfck7oEmXcIf1WhJjFb8ca64c4kAGYXdyBNEdKf14Bmjs5wz0prrfgZNVuiNxXyarkUp-_wwoj0Zw0p-m7kz8lcfY3TypGdTJ8XvkIAMP4i98oakAvhZU' },
  { id: 'rock', label: 'Rock', color: 'rgba(16,185,129,0.2)', artwork: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCFyxT1206hXowOCgLWktsEynP5TCyZaW2bcu6vR-x9Y4WzWlZa8kPtlTJO0dqsdWOMuyugHq1B-Eh6re-jg7wuPSV7ljv7CrlnyUDPY-D61YM8GUn8L4Ih1tB1pbQxIOiAvc-rRHmlKo9wL4qlE6UpwYgmFachhAvn16ZapxwLeAld5LAFsAPujqSs2LrEj-2gIiVhgxDOzd3nd58nizfj1KkaEgXQcQrnpgfQkd9YFJ8A4VYrX6vQL47TTppikfgIB2gm9s3KseS9' },
  { id: 'pop', label: 'Pop', color: 'rgba(236,72,153,0.2)', artwork: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAVJ5NdGag_iHw_Q5Znk3KyNZg-ep3Qv90KxbDQYpVQA1Q2sXB1q7d7jrEolcBtzryn4YagDrl_HvnfZ-yNn4bBxAE8o1khcPQrKe274liBoc3HyumrF40421duNM3u7R3W32WygxGV8Lmz4OuAjFemSX4sEhbygNw8HqKO_zZXmuURAHj076kLsUotvXbFG4BIr6zQdGOZVLbbkAWH6-AwN5qzpnCO_VWxb6Jf8dSItrbGWfZgMn-vDrxOb46Y4wPyseiuEaclfkcN' },
];

export default function SearchScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { setTrack, setQueue } = usePlayerStore();
  const [query, setQuery] = useState('');
  const [recent, setRecent] = useState(RECENT);

  const handlePlay = (track: typeof TRENDING[0]) => {
    setQueue(TRENDING);
    setTrack(track);
    router.push('/now-playing');
  };

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={{ paddingTop: insets.top + Spacing.sectionGap, paddingBottom: 160 }}
      showsVerticalScrollIndicator={false}
    >
      {/* Atmospheric glows */}
      <View style={styles.glowTL} pointerEvents="none" />
      <View style={styles.glowBR} pointerEvents="none" />

      <View style={{ paddingHorizontal: Spacing.containerPadding }}>
        {/* Search bar */}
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

        {/* Recent Searches */}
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

        {/* Trending */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Trending Now</Text>
            <Text style={styles.action}>View All</Text>
          </View>
          {TRENDING.map((track) => (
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

        {/* Browse All */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Browse All</Text>
          <View style={styles.categoryGrid}>
            {CATEGORIES.map((cat) => (
              <Pressable key={cat.id} style={[styles.categoryCard, { backgroundColor: cat.color }]}>
                <Image source={{ uri: cat.artwork }} style={StyleSheet.absoluteFill} contentFit="cover" />
                <LinearGradient colors={['transparent', 'rgba(0,0,0,0.5)']} style={StyleSheet.absoluteFill} />
                <View style={[StyleSheet.absoluteFill, { backgroundColor: cat.color }]} />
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
  categoryCard: { width: '47%', aspectRatio: 1, borderRadius: Radius.xl, overflow: 'hidden', justifyContent: 'flex-end', padding: Spacing.base * 2 },
  categoryLabel: { ...Typography.headlineSm, color: Colors.primary, position: 'absolute', bottom: 16, left: 16 },
});
