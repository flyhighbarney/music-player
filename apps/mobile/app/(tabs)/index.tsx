import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Radius, Spacing, Typography } from '../../src/theme';
import { usePlayerStore } from '../../src/stores/playerStore';

const RECENTLY_PLAYED = [
  { id: '1', title: 'Naomi', artist: 'Flume', artwork: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAuJp4DsHewhROrPpyWY9gq5Y1mn6si001mYtGdxgBCCwLH_a4FAMUpmJKZo3f6jjdWMWni-XDTqpv_eyVH-33j3kxW79GwvZLrUr87aqrS7O6XUsRrd0J-kymWJVsBaS_3_rYhV4Gag6J9zHlCAeiv4ZcEbzCU1U0N-XLjIkPLVrv7cdkOndj3AVZzJGtWY6rOZfdKkGXEfzMH0TLSnGSTY2pSjFoW-R1FXkQW9dyOLn8F167hvJaDH59uDJ5fX4WuFNTeASwI15Sb', duration: 203 },
  { id: '2', title: 'True Colors', artist: 'Zedd & Marshmello', artwork: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDPzX2SoC6ie5Fipa5312MCuehrkMdx9og1bjsn0bepQhuPOXj0G1vRnU0IvGc8TMlUxwUL20qJ6T7jc_RukPtZ7FFlj9RsDUHPqb3y4BCtaJrlfUH2tMRzBv2jcYs4AzavcVSqqXEdziChIzzbB61JPplK7PrJYONyaSL4MgK245ogmmCTUrk0m7y_hKhfHSbyeUZJJA7nBLjdCnC6eG227Gg9XxzNidjOGUgbsbHvXUCtcCEIoe5E5GnrRF3Mme9ZpBjBJl1P3JuJ', duration: 195 },
  { id: '3', title: 'Roary', artist: 'Midnight Echo', artwork: 'https://lh3.googleusercontent.com/aida-public/AB6AXuADILLNBRYgSbCZ2MGd336dGY2vBhsueAG7Zb_IU97qr3i24YX9EWyjWBnIcMH7rpVYcsew_I_XnjN1Wa0IlhmCEbfqPZadA68M7lqvcjFTUkP03C9QTntlLJ5Rwg71tB-SfwIiWg0kKp_s3CoNcHJOcK5ZkcS7Ua-al8fxBaOz7Zi00bnfy7HguQveuuK4bnv0HgUIpJGm4UzyyD6IP1YS-MgLf1CmuGmCTebRFzXjm8fl-StaRgkptb1dNiqtO8HtgddiV2q7y3eP', duration: 218 },
  { id: '4', title: 'Divide', artist: 'Ed Sheeran', artwork: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBIsmqRhIm96Q2n1Jya_5AkgiLthtAnBn_7ib_YOU3VkiU5isqLUudhYcMoia4I8rhzB8C-iUhCyYYbMdChG6Zx0QyxRD4TXh4GGV4s9SYSGLxgmmgDCTyzHwgsxxCW1w6r9UToG_XfK0mZfoGU35GmgWq61WevQNT-kbAVS-ho6fbaM52HrBi--NEUdekmX37up8X0k5mXRaBcIAUhmNiGetftUOGxbzi_MhzuKNMaCZNMgMruiIAIp_stv1DIsXnVx1Fz_8h_TBEt', duration: 240 },
];

const TRENDING = [
  { id: '5', title: 'Blinding Lights', artist: 'The Weeknd', artwork: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB5iKimmq-CXvUAprpYeaYobe_Ei88A_JS1JOptj8_GVygJIdHIgolJZ_B0GuxRK8JwfY6BJskcaBUo9ul0MNiBjxmS9sFmbPFpMZVRMKvjne3xEHFJXU748BsSjKtDC1h9iKCJhSIQVe1z13RdWLYUiVQKwVDcrGy_lq1nEXK3dt3njazpp2oumf6m5F7rYW6BeibVti3_wVpctajsPkjCJ5NXzVFfqoOcUpw93t9Pm2rjyn3-H0ECN5LkVM2VKfT6k7TDoC_wcHBn', duration: 200 },
  { id: '6', title: 'Lost in Yesterday', artist: 'Tame Impala', artwork: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCVK1WjqzhbqPvgd6hsw86pcA-8OvRj8J5JvtfSEGpPmOjTSHg_1JZWrfIaigvXcQ2VM03bAK9ILIehOO0Va5DFzM4wSfebpjraD1eL5pZoVbKn20uP0JTvbwe18ThHXlDM2jRL8jmcUBeRa2gLzQC_9fwZxIpOemtve4InhXjPrvkjl_2zg5aNCQONuGAQkBpw0R-cuxBKe4azFkYMjrLvML8TLWQjt1QhWw83x8O7t3Zc39gS14ZoXhvmYd3_LvPmVNNKHDhtg6NO', duration: 215 },
];

function getGreeting() {
  const h = new Date().getHours();
  if (h < 12) return 'Good Morning';
  if (h < 18) return 'Good Afternoon';
  return 'Good Evening';
}

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { setTrack, setQueue, togglePlay, isPlaying, currentTrack } = usePlayerStore();

  const handlePlay = (track: typeof RECENTLY_PLAYED[0]) => {
    setQueue([...RECENTLY_PLAYED, ...TRENDING]);
    setTrack(track);
    router.push('/now-playing');
  };

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={{ paddingTop: insets.top + Spacing.base, paddingBottom: 160 }}
      showsVerticalScrollIndicator={false}
    >
      {/* Atmospheric glow */}
      <View style={styles.glow} pointerEvents="none" />

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.greeting}>{getGreeting()}</Text>
      </View>

      {/* Continue Listening */}
      <View style={[styles.section, { paddingHorizontal: Spacing.containerPadding }]}>
        <Pressable style={styles.featuredCard} onPress={() => router.push('/now-playing')}>
          <Image
            source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCsvtqRmUCtDi0xCjlaCQurasMqRHCs9L9Q2kSN96Xqs1jj3MAqjfbeM23IIyzbdVTVelPKBtcrdzpi9Ao1_-teJHG0GrbG_Z_3B6urBZR-cpHzFFODJOcNZqQf8xXXzuwWd2K59J2hyGzM66Kz6kbtDC4AZ55ikCq6BpPkklIWqxEkmZGjMd8yJJ7YJGsT1EnI7WpJKOekB7T0W9pJupseCoSV1vwx4Lsm4AGgXUiZVOXDuXm3dMIDBjtDoFt15A5qsCricokLpEJ1' }}
            style={StyleSheet.absoluteFill}
            contentFit="cover"
          />
          <LinearGradient colors={['transparent', 'rgba(0,0,0,0.85)']} style={StyleSheet.absoluteFill} />
          <View style={styles.featuredContent}>
            <View>
              <Text style={styles.featuredLabel}>CONTINUE LISTENING</Text>
              <Text style={styles.featuredTitle}>Ryan Taubert Hits</Text>
              <Text style={styles.featuredSub}>2025 Editorial Choice</Text>
            </View>
            <Pressable style={styles.playCircle} onPress={() => { togglePlay(); }}>
              <Ionicons name={isPlaying && currentTrack ? 'pause' : 'play'} size={28} color={Colors.onPrimary} />
            </Pressable>
          </View>
        </Pressable>
      </View>

      {/* Recently Played */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Recently Played</Text>
          <Text style={styles.viewAll}>View All</Text>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: Spacing.containerPadding, gap: Spacing.gutter }}>
          {RECENTLY_PLAYED.map((track) => (
            <Pressable key={track.id} style={styles.albumCard} onPress={() => handlePlay(track)}>
              <Image source={{ uri: track.artwork }} style={styles.albumArt} contentFit="cover" />
              <Text style={styles.albumTitle} numberOfLines={1}>{track.title}</Text>
              <Text style={styles.albumArtist} numberOfLines={1}>{track.artist}</Text>
            </Pressable>
          ))}
        </ScrollView>
      </View>

      {/* Made For You */}
      <View style={[styles.section, { paddingHorizontal: Spacing.containerPadding }]}>
        <Text style={[styles.sectionTitle, { marginBottom: Spacing.gutter }]}>Made For You</Text>
        <View style={styles.bentoGrid}>
          <Pressable style={[styles.bentoCard, styles.bentoSquare]}>
            <View style={styles.bentoIcon}><Ionicons name="heart" size={24} color={Colors.primary} /></View>
            <View>
              <Text style={styles.bentoTitle}>Liked Songs</Text>
              <Text style={styles.bentoSub}>248 tracks</Text>
            </View>
          </Pressable>
          <Pressable style={[styles.bentoCard, styles.bentoSquare]}>
            <View style={styles.bentoIcon}><Ionicons name="sparkles" size={24} color={Colors.primary} /></View>
            <View>
              <Text style={styles.bentoTitle}>Daily Mix 1</Text>
              <Text style={styles.bentoSub}>Updated 2h ago</Text>
            </View>
          </Pressable>
          <Pressable style={[styles.bentoCard, styles.bentoWide]}>
            <Image source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBvFtXRdEJwthnhAmWgvyM12sLkgMQaEc9v1bx5dVGcR0u-LQnFEfiYciRZLevkYQllMzU1fDRtLYL18s3lDK0jCiNwLef-p5mIz_T37SROXnC2oA0-4XUWzpsKrEHkN5RuyW_6QOGaiNwsoSRllSgmtAjFZ0sow8XR1qKtjgJbYI46r4ejFKhaJrsXaZyXpajn1QLnzPYUT4S5QoVdMS1lcOnzWaJgm_gVy612F83aBqntWPj4YpyT-pmqDzgCjFig13TU1Sm5o2Jr' }} style={styles.bentoWideArt} contentFit="cover" />
            <View style={{ flex: 1 }}>
              <Text style={styles.featuredLabel}>NEW RELEASE</Text>
              <Text style={styles.bentoWideTitle}>Discover Weekly</Text>
              <Text style={styles.bentoSub}>Fresh tracks based on your taste</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={`${Colors.primary}66`} />
          </Pressable>
        </View>
      </View>

      {/* Trending Now */}
      <View style={[styles.section, { paddingHorizontal: Spacing.containerPadding }]}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Trending Now</Text>
          <Text style={styles.viewAll}>Explore All</Text>
        </View>
        {TRENDING.map((track, i) => (
          <Pressable key={track.id} style={styles.trackRow} onPress={() => handlePlay(track)}>
            <Text style={styles.trackNum}>{i + 1}</Text>
            <Image source={{ uri: track.artwork }} style={styles.trackArt} contentFit="cover" />
            <View style={{ flex: 1 }}>
              <Text style={styles.trackTitle} numberOfLines={1}>{track.title}</Text>
              <Text style={styles.trackArtist} numberOfLines={1}>{track.artist}</Text>
            </View>
            <Ionicons name="heart-outline" size={20} color={Colors.outline} />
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
    // blur not available in RN directly; use expo-blur if needed
  },
  header: { paddingHorizontal: Spacing.containerPadding, marginBottom: Spacing.sectionGap },
  greeting: { ...Typography.headlineMd, color: Colors.onSurface },
  section: { marginBottom: Spacing.sectionGap },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: Spacing.containerPadding, marginBottom: Spacing.base * 2 },
  sectionTitle: { ...Typography.headlineSm, color: Colors.onSurface },
  viewAll: { ...Typography.labelMd, color: Colors.outline },
  featuredCard: { width: '100%', aspectRatio: 16 / 10, borderRadius: Radius.xl, overflow: 'hidden', backgroundColor: Colors.surfaceContainerHigh },
  featuredContent: { position: 'absolute', bottom: Spacing.containerPadding, left: Spacing.containerPadding, right: Spacing.containerPadding, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end' },
  featuredLabel: { ...Typography.labelSm, color: 'rgba(255,255,255,0.6)', letterSpacing: 2, marginBottom: 4 },
  featuredTitle: { ...Typography.displayLgMobile, color: Colors.primary },
  featuredSub: { ...Typography.bodyMd, color: Colors.onSurfaceVariant },
  playCircle: { width: 56, height: 56, borderRadius: Radius.full, backgroundColor: Colors.primary, alignItems: 'center', justifyContent: 'center' },
  albumCard: { width: 160 },
  albumArt: { width: 160, height: 160, borderRadius: Radius.xl, marginBottom: 12 },
  albumTitle: { ...Typography.labelMd, color: Colors.onSurface },
  albumArtist: { ...Typography.labelSm, color: Colors.outline },
  bentoGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.base * 2 },
  bentoCard: { backgroundColor: Colors.glass, borderWidth: 1, borderColor: Colors.glassBorder, borderRadius: Radius.xl, padding: Spacing.containerPadding },
  bentoSquare: { width: '47%', aspectRatio: 1, justifyContent: 'space-between' },
  bentoWide: { width: '100%', flexDirection: 'row', alignItems: 'center', gap: Spacing.containerPadding },
  bentoIcon: { width: 48, height: 48, borderRadius: Radius.lg, backgroundColor: 'rgba(255,255,255,0.1)', alignItems: 'center', justifyContent: 'center' },
  bentoTitle: { ...Typography.labelMd, color: Colors.primary },
  bentoSub: { ...Typography.labelSm, color: Colors.outline },
  bentoWideArt: { width: 80, height: 80, borderRadius: Radius.lg },
  bentoWideTitle: { ...Typography.headlineSm, color: Colors.primary },
  trackRow: { flexDirection: 'row', alignItems: 'center', gap: Spacing.base * 2, paddingVertical: 10, paddingHorizontal: 4 },
  trackNum: { ...Typography.labelMd, color: Colors.outline, width: 16, textAlign: 'center' },
  trackArt: { width: 56, height: 56, borderRadius: Radius.lg },
  trackTitle: { ...Typography.labelMd, color: Colors.onSurface },
  trackArtist: { ...Typography.labelSm, color: Colors.outline },
});
