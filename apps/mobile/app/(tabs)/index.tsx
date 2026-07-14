import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Radius, Spacing, Typography } from '../../src/theme';
import { FEATURED_PLAYLISTS, TRACK_CATALOG } from '../../src/data/catalog';
import { useLibraryStore } from '../../src/stores/libraryStore';
import { usePlayerStore } from '../../src/stores/playerStore';

function getGreeting() {
  const h = new Date().getHours();
  if (h < 12) return 'Good Morning';
  if (h < 18) return 'Good Afternoon';
  return 'Good Evening';
}

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { playTrack, togglePlay, isPlaying, currentTrack, favoriteTrackIds, toggleFavorite, recentTracks } = usePlayerStore();
  const { autoplay, setAutoplay } = useLibraryStore();

  const featuredTrack = TRACK_CATALOG[0];
  const recentPlays = recentTracks.length ? recentTracks : TRACK_CATALOG.slice(0, 4);
  const trendingTracks = TRACK_CATALOG.slice(2, 6);

  const handlePlay = (track: (typeof TRACK_CATALOG)[number]) => {
    playTrack(track, TRACK_CATALOG);
    router.push('/now-playing');
  };

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={{ paddingTop: insets.top + Spacing.base, paddingBottom: 160 }}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.glow} pointerEvents="none" />

      <View style={styles.header}>
        <Text style={styles.greeting}>{getGreeting()}</Text>
        <Pressable style={styles.toggleChip} onPress={() => setAutoplay(!autoplay)}>
          <Ionicons name={autoplay ? 'sparkles' : 'moon'} size={16} color={Colors.primary} />
          <Text style={styles.toggleText}>{autoplay ? 'Autoplay on' : 'Autoplay off'}</Text>
        </Pressable>
      </View>

      <View style={[styles.section, { paddingHorizontal: Spacing.containerPadding }]}> 
        <Pressable style={styles.featuredCard} onPress={() => handlePlay(featuredTrack)}>
          <Image source={{ uri: featuredTrack.artwork }} style={StyleSheet.absoluteFill} contentFit="cover" />
          <LinearGradient colors={['transparent', 'rgba(0,0,0,0.85)']} style={StyleSheet.absoluteFill} />
          <View style={styles.featuredContent}>
            <View style={{ flex: 1 }}>
              <Text style={styles.featuredLabel}>CONTINUE LISTENING</Text>
              <Text style={styles.featuredTitle}>{featuredTrack.title}</Text>
              <Text style={styles.featuredSub}>{featuredTrack.artist} • {featuredTrack.genre}</Text>
            </View>
            <Pressable
              style={styles.playCircle}
              onPress={(event) => {
                event.stopPropagation();
                togglePlay();
              }}
            >
              <Ionicons name={isPlaying && currentTrack ? 'pause' : 'play'} size={28} color={Colors.onPrimary} />
            </Pressable>
          </View>
        </Pressable>
      </View>

      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Recently Played</Text>
          <Pressable onPress={() => router.push('/library')}>
            <Text style={styles.viewAll}>View All</Text>
          </Pressable>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: Spacing.containerPadding, gap: Spacing.gutter }}>
          {recentPlays.map((track) => {
            const isFavorite = favoriteTrackIds.includes(track.id);
            return (
              <Pressable key={track.id} style={styles.albumCard} onPress={() => handlePlay(track)}>
                <Image source={{ uri: track.artwork }} style={styles.albumArt} contentFit="cover" />
                <View style={styles.albumMetaRow}>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.albumTitle} numberOfLines={1}>{track.title}</Text>
                    <Text style={styles.albumArtist} numberOfLines={1}>{track.artist}</Text>
                  </View>
                  <Pressable style={styles.favoriteButton} onPress={(event) => { event.stopPropagation(); toggleFavorite(track.id); }}>
                    <Ionicons name={isFavorite ? 'heart' : 'heart-outline'} size={16} color={isFavorite ? Colors.primary : Colors.outline} />
                  </Pressable>
                </View>
              </Pressable>
            );
          })}
        </ScrollView>
      </View>

      <View style={[styles.section, { paddingHorizontal: Spacing.containerPadding }]}> 
        <Text style={[styles.sectionTitle, { marginBottom: Spacing.gutter }]}>Made For You</Text>
        <View style={styles.bentoGrid}>
          {FEATURED_PLAYLISTS.map((item, index) => (
            <Pressable key={item.id} style={[styles.bentoCard, index === 0 ? styles.bentoSquare : styles.bentoWide]} onPress={() => router.push(index === 0 ? '/library' : '/search')}>
              <View style={styles.bentoIcon}><Ionicons name={index === 0 ? 'heart' : 'sparkles'} size={24} color={Colors.primary} /></View>
              <View style={{ flex: 1 }}>
                <Text style={styles.bentoTitle}>{item.title}</Text>
                <Text style={styles.bentoSub}>{item.subtitle}</Text>
              </View>
              {index === 1 ? <Ionicons name="chevron-forward" size={20} color={`${Colors.primary}66`} /> : null}
            </Pressable>
          ))}
        </View>
      </View>

      <View style={[styles.section, { paddingHorizontal: Spacing.containerPadding }]}> 
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Trending Now</Text>
          <Pressable onPress={() => router.push('/search')}>
            <Text style={styles.viewAll}>Explore All</Text>
          </Pressable>
        </View>
        {trendingTracks.map((track, i) => (
          <Pressable key={track.id} style={styles.trackRow} onPress={() => handlePlay(track)}>
            <Text style={styles.trackNum}>{i + 1}</Text>
            <Image source={{ uri: track.artwork }} style={styles.trackArt} contentFit="cover" />
            <View style={{ flex: 1 }}>
              <Text style={styles.trackTitle} numberOfLines={1}>{track.title}</Text>
              <Text style={styles.trackArtist} numberOfLines={1}>{track.artist}</Text>
            </View>
            <Pressable onPress={(event) => { event.stopPropagation(); toggleFavorite(track.id); }} hitSlop={8}>
              <Ionicons name={favoriteTrackIds.includes(track.id) ? 'heart' : 'heart-outline'} size={20} color={favoriteTrackIds.includes(track.id) ? Colors.primary : Colors.outline} />
            </Pressable>
          </Pressable>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: Colors.background },
  glow: {
    position: 'absolute',
    top: -100,
    left: -100,
    width: 400,
    height: 400,
    borderRadius: 200,
    backgroundColor: 'rgba(255,255,255,0.04)',
  },
  header: { paddingHorizontal: Spacing.containerPadding, marginBottom: Spacing.sectionGap, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  greeting: { ...Typography.headlineMd, color: Colors.onSurface },
  toggleChip: { flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: Colors.glass, borderWidth: 1, borderColor: Colors.glassBorder, borderRadius: Radius.full, paddingHorizontal: 12, paddingVertical: 8 },
  toggleText: { ...Typography.labelSm, color: Colors.primary },
  section: { marginBottom: Spacing.sectionGap },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: Spacing.containerPadding, marginBottom: Spacing.base * 2 },
  sectionTitle: { ...Typography.headlineSm, color: Colors.onSurface },
  viewAll: { ...Typography.labelMd, color: Colors.outline },
  featuredCard: { width: '100%', aspectRatio: 1, borderRadius: Radius.xl, overflow: 'hidden', backgroundColor: Colors.surfaceContainerHigh },
  featuredContent: { position: 'absolute', bottom: Spacing.containerPadding, left: Spacing.containerPadding, right: Spacing.containerPadding, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end' },
  featuredLabel: { ...Typography.labelSm, color: 'rgba(255,255,255,0.6)', letterSpacing: 2, marginBottom: 4 },
  featuredTitle: { ...Typography.displayLgMobile, color: Colors.primary },
  featuredSub: { ...Typography.bodyMd, color: Colors.onSurfaceVariant },
  playCircle: { width: 56, height: 56, borderRadius: Radius.full, backgroundColor: Colors.primary, alignItems: 'center', justifyContent: 'center' },
  albumCard: { width: 160 },
  albumArt: { width: 160, height: 160, borderRadius: Radius.xl, marginBottom: 12 },
  albumMetaRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  albumTitle: { ...Typography.labelMd, color: Colors.onSurface },
  albumArtist: { ...Typography.labelSm, color: Colors.outline },
  favoriteButton: { width: 28, height: 28, borderRadius: Radius.full, alignItems: 'center', justifyContent: 'center', backgroundColor: Colors.glass },
  bentoGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.base * 2 },
  bentoCard: { backgroundColor: Colors.glass, borderWidth: 1, borderColor: Colors.glassBorder, borderRadius: Radius.xl, padding: Spacing.containerPadding, flexDirection: 'row', alignItems: 'center', gap: Spacing.base * 2 },
  bentoSquare: { width: '47%', aspectRatio: 1, justifyContent: 'space-between' },
  bentoWide: { width: '100%', flexDirection: 'row', alignItems: 'center', gap: Spacing.containerPadding },
  bentoIcon: { width: 48, height: 48, borderRadius: Radius.lg, backgroundColor: 'rgba(255,255,255,0.1)', alignItems: 'center', justifyContent: 'center' },
  bentoTitle: { ...Typography.labelMd, color: Colors.primary },
  bentoSub: { ...Typography.labelSm, color: Colors.outline },
  trackRow: { flexDirection: 'row', alignItems: 'center', gap: Spacing.base * 2, paddingVertical: 10, paddingHorizontal: 4 },
  trackNum: { ...Typography.labelMd, color: Colors.outline, width: 16, textAlign: 'center' },
  trackArt: { width: 56, height: 56, borderRadius: Radius.lg },
  trackTitle: { ...Typography.labelMd, color: Colors.onSurface },
  trackArtist: { ...Typography.labelSm, color: Colors.outline },
});
