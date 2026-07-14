export interface CatalogTrack {
  id: string;
  title: string;
  artist: string;
  album: string;
  artwork: string;
  duration: number;
  genre: string;
  blurb: string;
}

export const TRACK_CATALOG: CatalogTrack[] = [
  {
    id: '1',
    title: 'Naomi',
    artist: 'Flume',
    album: 'Skin',
    artwork: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAuJp4DsHewhROrPpyWY9gq5Y1mn6si001mYtGdxgBCCwLH_a4FAMUpmJKZo3f6jjdWMWni-XDTqpv_eyVH-33j3kxW79GwvZLrUr87aqrS7O6XUsRrd0J-kymWJVsBaS_3_rYhV4Gag6J9zHlCAeiv4ZcEbzCU1U0N-XLjIkPLVrv7cdkOndj3AVZzJGtWY6rOZfdKkGXEfzMH0TLSnGSTY2pSjFoW-R1FXkQW9dyOLn8F167hvJaDH59uDJ5fX4WuFNTeASwI15Sb',
    duration: 203,
    genre: 'Electronic',
    blurb: 'A lush late-night opener with a cinematic pulse.',
  },
  {
    id: '2',
    title: 'True Colors',
    artist: 'Zedd & Marshmello',
    album: 'True Colors',
    artwork: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDPzX2SoC6ie5Fipa5312MCuehrkMdx9og1bjsn0bepQhuPOXj0G1vRnU0IvGc8TMlUxwUL20qJ6T7jc_RukPtZ7FFlj9RsDUHPqb3y4BCtaJrlfUH2tMRzBv2jcYs4AzavcVSqqXEdziChIzzbB61JPplK7PrJYONyaSL4MgK245ogmmCTUrk0m7y_hKhfHSbyeUZJJA7nBLjdCnC6eG227Gg9XxzNidjOGUgbsbHvXUCtcCEIoe5E5GnrRF3Mme9ZpBjBJl1P3Ju',
    duration: 195,
    genre: 'Dance',
    blurb: 'Bright and uplifting with a strong hook.',
  },
  {
    id: '3',
    title: 'Roary',
    artist: 'Midnight Echo',
    album: 'Afterglow',
    artwork: 'https://lh3.googleusercontent.com/aida-public/AB6AXuADILLNBRYgSbCZ2MGd336dGY2vBhsueAG7Zb_IU97qr3i24YX9EWyjWBnIcMH7rpVYcsew_I_XnjN1Wa0IlhmCEbfqPZadA68M7lqvcjFTUkP03C9QTntlLJ5Rwg71tB-SfwIiWg0kKp_s3CoNcHJOcK5ZkcS7Ua-al8fxBaOz7Zi00bnfy7HguQveuuK4bnv0HgUIpJGm4UzyyD6IP1YS-MgLf1CmuGmCTebRFzXjm8fl-StaRgkptb1dNiqtO8HtgddiV2q7y3eP',
    duration: 218,
    genre: 'Indie',
    blurb: 'A moody indie cut with immersive texture.',
  },
  {
    id: '4',
    title: 'Divide',
    artist: 'Ed Sheeran',
    album: 'Divide',
    artwork: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=900&q=80',
    duration: 240,
    genre: 'Pop',
    blurb: 'Warm, open, and built for a big room.',
  },
  {
    id: '5',
    title: 'Blinding Lights',
    artist: 'The Weeknd',
    album: 'After Hours',
    artwork: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB5iKimmq-CXvUAprpYeaYobe_Ei88A_JS1JOptj8_GVygJIdHIgolJZ_B0GuxRK8JwfY6BJskcaBUo9ul0MNiBjxmS9sFmbPFpMZVRMKvjne3xEHFJXU748BsSjKtDC1h9iKCJhSIQVe1z13RdWLYUiVQKwVDcrGy_lq1nEXK3dt3njazpp2oumf6m5F7rYW6BeibVti3_wVpctajsPkjCJ5NXzVFfqoOcUpw93t9Pm2rjyn3-H0ECN5LkVM2VKfT6k7TDoC_wcHBn',
    duration: 200,
    genre: 'Synth',
    blurb: 'A neon-bright synth anthem for late-night drives.',
  },
  {
    id: '6',
    title: 'Lost in Yesterday',
    artist: 'Tame Impala',
    album: 'The Slow Rush',
    artwork: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCVK1WjqzhbqPvgd6hsw86pcA-8OvRj8J5JvtfSEGpPmOjTSHg_1JZWrfIaigvXcQ2VM03bAK9ILIehOO0Va5DFzM4wSfebpjraD1eL5pZoVbKn20uP0JTvbwe18ThHXlDM2jRL8jmcUBeRa2gLzQC_9fwZxIpOemtve4InhXjPrvkjl_2zg5aNCQONuGAQkBpw0R-cuxBKe4azFkYMjrLvML8TLWQjt1QhXw83x8O7t3Zc39gS14ZoXhvmYd3_LvPmVNNKHDhtg6NO',
    duration: 215,
    genre: 'Psychedelic',
    blurb: 'Dreamy and hypnotic, with a warm nostalgic glow.',
  },
];

export const FEATURED_PLAYLISTS = [
  { id: 'mix', title: 'Daily Mix 1', subtitle: 'Updated 2h ago' },
  { id: 'favorites', title: 'Liked Songs', subtitle: '248 tracks' },
];

export const BROWSE_CATEGORIES = [
  { id: 'chill', label: 'Chill' },
  { id: 'workout', label: 'Workout' },
  { id: 'focus', label: 'Focus' },
  { id: 'jazz', label: 'Jazz' },
  { id: 'rock', label: 'Rock' },
  { id: 'pop', label: 'Pop' },
];

export function getCatalogTrack(id: string) {
  return TRACK_CATALOG.find((track) => track.id === id) ?? TRACK_CATALOG[0];
}
