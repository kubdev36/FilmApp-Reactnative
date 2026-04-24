import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { Image } from 'expo-image';
import { router, useLocalSearchParams } from 'expo-router';
import { useMemo, useState } from 'react';
import { FlatList, ImageBackground, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { BottomSheet } from '@/components/bottom-sheet';
import { getMovieById, Movie, movies } from '@/data/movies';
import { getRating, isDownloaded, isReminderSet, setRating, toggleDownload, toggleReminder, useLibrary } from '@/data/library';
import { isInWatchlist, toggleWatchlist, useWatchlistIds } from '@/data/watchlist';

type DetailTab = 'episodes' | 'related' | 'details';

const tabs: { key: DetailTab; label: string }[] = [
  { key: 'episodes', label: 'Tap phim' },
  { key: 'related', label: 'Tuong tu' },
  { key: 'details', label: 'Chi tiet' },
];

export default function MovieDetailScreen() {
  const { id } = useLocalSearchParams();
  const movie = getMovieById(id);
  const [activeTab, setActiveTab] = useState<DetailTab>('episodes');
  const [season, setSeason] = useState(1);
  useWatchlistIds();
  useLibrary();

  const saved = isInWatchlist(movie.id);
  const downloaded = isDownloaded(movie.id);
  const reminderSet = isReminderSet(movie.id);
  const rating = getRating(movie.id);
  const moreLikeThis = useMemo(
    () =>
      movies
        .filter((item) => item.id !== movie.id)
        .sort((a, b) => scoreMovie(movie, b) - scoreMovie(movie, a))
        .slice(0, 12),
    [movie]
  );

  return (
    <View style={styles.screen}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <ImageBackground source={{ uri: movie.backdrop }} style={styles.hero} resizeMode="cover">
          <View style={styles.heroShade} />
          <SafeAreaView edges={['top']} style={styles.topBar}>
            <Pressable onPress={() => router.back()} style={styles.roundButton}>
              <MaterialIcons name="arrow-back" size={24} color="#fff" />
            </Pressable>
            <View style={styles.topActions}>
              <Pressable onPress={() => router.push('/search')} style={styles.roundButton}>
                <MaterialIcons name="search" size={23} color="#fff" />
              </Pressable>
              <Pressable style={styles.roundButton}>
                <MaterialIcons name="cast" size={22} color="#fff" />
              </Pressable>
            </View>
          </SafeAreaView>

          <View style={styles.previewControls}>
            <Pressable
              style={styles.previewPlay}
              onPress={() => router.push({ pathname: '/player/[id]', params: { id: movie.id } })}>
              <MaterialIcons name="play-arrow" size={34} color="#fff" />
            </Pressable>
            <Text style={styles.previewText}>Trailer dang phat</Text>
          </View>
        </ImageBackground>

        <View style={styles.body}>
          <View style={styles.netflixRow}>
            <Text style={styles.netflixN}>N</Text>
            <Text style={styles.netflixText}>SERIES</Text>
          </View>
          <Text style={styles.title}>{movie.title}</Text>

          <View style={styles.metaRow}>
            <Text style={styles.match}>{movie.match}</Text>
            <Text style={styles.meta}>{movie.year}</Text>
            <Text style={styles.rating}>{movie.rating}</Text>
            <Text style={styles.meta}>{movie.duration}</Text>
            {movie.rank && <Text style={styles.rank}>{movie.rank}</Text>}
          </View>

          <View style={styles.labelRow}>
            {movie.labels.map((label) => (
              <Text key={label} style={styles.label}>
                {label}
              </Text>
            ))}
          </View>

          <Pressable
            style={styles.playButton}
            onPress={() => router.push({ pathname: '/player/[id]', params: { id: movie.id } })}>
            <MaterialIcons name="play-arrow" size={25} color="#050505" />
            <Text style={styles.playText}>Phat</Text>
          </Pressable>

          <Pressable style={styles.downloadButton} onPress={() => toggleDownload(movie.id)}>
            <MaterialIcons name={downloaded ? 'check-circle' : 'file-download'} size={22} color="#fff" />
            <Text style={styles.downloadText}>{downloaded ? 'Da tai xuong' : 'Tai xuong S1:E1'}</Text>
          </Pressable>

          <Text style={styles.overview}>{movie.overview}</Text>
          <Text style={styles.cast}>Dien vien: {movie.cast}</Text>

          <View style={styles.actionRow}>
            <Pressable style={styles.action} onPress={() => toggleWatchlist(movie.id)}>
              <MaterialIcons name={saved ? 'check' : 'add'} size={27} color="#fff" />
              <Text style={styles.actionText}>{saved ? 'Da luu' : 'Danh sach'}</Text>
            </Pressable>
            <Pressable style={styles.action} onPress={() => setRating(movie.id, 'liked')}>
              <MaterialIcons name={rating === 'liked' ? 'thumb-up' : 'thumb-up-off-alt'} size={27} color="#fff" />
              <Text style={styles.actionText}>{rating === 'liked' ? 'Da thich' : 'Danh gia'}</Text>
            </Pressable>
            <Pressable style={styles.action}>
              <MaterialIcons name="share" size={25} color="#fff" />
              <Text style={styles.actionText}>Chia se</Text>
            </Pressable>
            <Pressable style={styles.action} onPress={() => toggleReminder(movie.id)}>
              <MaterialIcons name={reminderSet ? 'notifications-active' : 'notifications-none'} size={26} color="#fff" />
              <Text style={styles.actionText}>{reminderSet ? 'Da nhac' : 'Nhac toi'}</Text>
            </Pressable>
          </View>

          <View style={styles.tabRow}>
            {tabs.map((tab) => (
              <Pressable key={tab.key} onPress={() => setActiveTab(tab.key)} style={styles.tabButton}>
                <View style={[styles.tabIndicator, activeTab === tab.key && styles.tabIndicatorActive]} />
                <Text style={[styles.tabText, activeTab === tab.key && styles.tabTextActive]}>{tab.label}</Text>
              </Pressable>
            ))}
          </View>

          {activeTab === 'episodes' && <Episodes movie={movie} season={season} onChangeSeason={setSeason} />}
          {activeTab === 'related' && <Related movies={moreLikeThis} />}
          {activeTab === 'details' && <Details movie={movie} />}
        </View>
      </ScrollView>
    </View>
  );
}

function Episodes({
  movie,
  season,
  onChangeSeason,
}: {
  movie: Movie;
  season: number;
  onChangeSeason: (season: number) => void;
}) {
  const [expandedEpisode, setExpandedEpisode] = useState<string | undefined>(movie.episodes[0]?.id);
  const [seasonSheetOpen, setSeasonSheetOpen] = useState(false);
  const visibleEpisodes = season === 1 ? movie.episodes : [...movie.episodes].reverse();

  return (
    <View style={styles.tabContent}>
      <Pressable style={styles.seasonDropdown} onPress={() => setSeasonSheetOpen(true)}>
        <Text style={styles.seasonText}>Mua {season}</Text>
        <MaterialIcons name="keyboard-arrow-down" size={22} color="#fff" />
      </Pressable>
      {visibleEpisodes.map((episode, index) => {
        const expanded = expandedEpisode === episode.id;

        return (
        <Pressable
          key={episode.id}
          style={[styles.episode, expanded && styles.episodeExpandedCard]}
          onPress={() => setExpandedEpisode(expanded ? undefined : episode.id)}>
          <View style={styles.episodeThumbWrap}>
            <Image source={{ uri: episode.image }} style={styles.episodeThumb} contentFit="cover" />
            <Pressable
              style={styles.episodePlay}
              onPress={() => router.push({ pathname: '/player/[id]', params: { id: movie.id, episode: index + 1 } })}>
              <MaterialIcons name="play-arrow" size={21} color="#fff" />
            </Pressable>
            {index === 0 && (
              <View style={styles.progressTrack}>
                <View style={[styles.progressFill, { width: `${Math.round(movie.progress * 100)}%` }]} />
              </View>
            )}
          </View>
          <View style={styles.episodeInfo}>
            <View style={styles.episodeHeader}>
              <Text numberOfLines={2} style={styles.episodeTitle}>
                {episode.title}
              </Text>
              <Text style={styles.runtime}>{episode.runtime}</Text>
            </View>
            <View style={styles.episodeMetaRow}>
              <Text style={styles.episodeMeta}>S{season}:E{index + 1}</Text>
              <Text style={styles.episodeMeta}>{movie.rating}</Text>
              <Text style={styles.episodeMeta}>HD</Text>
            </View>
            <Text numberOfLines={2} style={styles.episodeOverview}>
              {episode.overview}
            </Text>
            {expanded && (
              <Text style={styles.episodeExpanded}>
                Tap nay co nhieu canh gay can, goi y xem tiep de mo khoa cac bien co quan trong cua mua {season}.
              </Text>
            )}
          </View>
          <Pressable onPress={() => toggleDownload(movie.id)}>
            <MaterialIcons name={isDownloaded(movie.id) ? 'check-circle' : 'file-download'} size={23} color="#d7d7d7" />
          </Pressable>
        </Pressable>
        );
      })}
      <SeasonSheet
        visible={seasonSheetOpen}
        season={season}
        onClose={() => setSeasonSheetOpen(false)}
        onSelect={(nextSeason) => {
          onChangeSeason(nextSeason);
          setSeasonSheetOpen(false);
        }}
      />
    </View>
  );
}

function SeasonSheet({
  visible,
  season,
  onSelect,
  onClose,
}: {
  visible: boolean;
  season: number;
  onSelect: (season: number) => void;
  onClose: () => void;
}) {
  return (
    <BottomSheet visible={visible} title="Chon mua" onClose={onClose}>
      {[1, 2].map((item) => {
        const active = season === item;

        return (
          <Pressable
            key={item}
            style={[styles.sheetOption, active && styles.sheetOptionActive]}
            onPress={() => onSelect(item)}>
            <View>
              <Text style={[styles.sheetOptionTitle, active && styles.sheetOptionTitleActive]}>Mua {item}</Text>
              <Text style={styles.sheetOptionSubtitle}>6 tap - HD - 5.1</Text>
            </View>
            {active && <MaterialIcons name="check" size={22} color="#fff" />}
          </Pressable>
        );
      })}
    </BottomSheet>
  );
}

function Related({ movies: relatedMovies }: { movies: Movie[] }) {
  return (
    <FlatList
      scrollEnabled={false}
      data={relatedMovies}
      keyExtractor={(item) => item.id}
      numColumns={3}
      columnWrapperStyle={styles.gridRow}
      contentContainerStyle={styles.relatedGrid}
      renderItem={({ item }) => <Poster movie={item} />}
    />
  );
}

function Details({ movie }: { movie: Movie }) {
  return (
    <View style={styles.detailsBox}>
      <Text style={styles.detailLine}>Tac gia: {movie.creator}</Text>
      <Text style={styles.detailLine}>Dien vien: {movie.cast}</Text>
      <Text style={styles.detailLine}>The loai: {movie.genres.join(', ')}</Text>
      <Text style={styles.detailLine}>Dinh dang: {movie.labels.join(', ')}</Text>
      <Text style={styles.detailLine}>Danh gia noi dung: {movie.rating}</Text>
    </View>
  );
}

function Poster({ movie }: { movie: Movie }) {
  return (
    <Pressable
      style={styles.posterCard}
      onPress={() => router.push({ pathname: '/movie/[id]', params: { id: movie.id } })}>
      <Image source={{ uri: movie.image }} style={styles.poster} contentFit="cover" />
    </Pressable>
  );
}

function scoreMovie(base: Movie, candidate: Movie) {
  return candidate.genres.filter((genre) => base.genres.includes(genre)).length;
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#050505' },
  hero: { height: 285 },
  heroShade: { backgroundColor: 'rgba(0,0,0,0.38)', bottom: 0, left: 0, position: 'absolute', right: 0, top: 0 },
  topBar: { flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 14, paddingTop: 8 },
  topActions: { flexDirection: 'row', gap: 10 },
  roundButton: {
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.58)',
    borderRadius: 20,
    height: 40,
    justifyContent: 'center',
    width: 40,
  },
  previewControls: { alignItems: 'center', bottom: 24, flexDirection: 'row', gap: 10, left: 18, position: 'absolute' },
  previewPlay: {
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.6)',
    borderColor: '#fff',
    borderRadius: 28,
    borderWidth: 1,
    height: 56,
    justifyContent: 'center',
    width: 56,
  },
  previewText: { color: '#fff', fontSize: 13, fontWeight: '800' },
  body: { padding: 16 },
  netflixRow: { alignItems: 'center', flexDirection: 'row', gap: 6 },
  netflixN: { color: '#e50914', fontSize: 17, fontWeight: '900' },
  netflixText: { color: '#cfcfcf', fontSize: 11, fontWeight: '900', letterSpacing: 2 },
  title: { color: '#fff', fontSize: 31, fontWeight: '900', marginTop: 4 },
  metaRow: { alignItems: 'center', flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 10 },
  match: { color: '#46d369', fontSize: 13, fontWeight: '900' },
  meta: { color: '#cfcfcf', fontSize: 13, fontWeight: '700' },
  rating: { backgroundColor: '#333', color: '#fff', fontSize: 12, fontWeight: '800', paddingHorizontal: 5, paddingVertical: 2 },
  rank: { color: '#fff', fontSize: 13, fontWeight: '900' },
  labelRow: { flexDirection: 'row', gap: 8, marginTop: 10 },
  label: {
    borderColor: '#555',
    borderRadius: 3,
    borderWidth: 1,
    color: '#d8d8d8',
    fontSize: 11,
    fontWeight: '800',
    paddingHorizontal: 5,
    paddingVertical: 2,
  },
  playButton: {
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 5,
    flexDirection: 'row',
    gap: 6,
    height: 44,
    justifyContent: 'center',
    marginTop: 18,
  },
  playText: { color: '#050505', fontSize: 16, fontWeight: '900' },
  downloadButton: {
    alignItems: 'center',
    backgroundColor: '#2b2b2b',
    borderRadius: 5,
    flexDirection: 'row',
    gap: 7,
    height: 44,
    justifyContent: 'center',
    marginTop: 9,
  },
  downloadText: { color: '#fff', fontSize: 16, fontWeight: '900' },
  overview: { color: '#f1f1f1', fontSize: 14, lineHeight: 21, marginTop: 16 },
  cast: { color: '#9f9f9f', fontSize: 12, lineHeight: 18, marginTop: 8 },
  actionRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 22 },
  action: { alignItems: 'center', gap: 5, minWidth: 62 },
  actionText: { color: '#cfcfcf', fontSize: 12, fontWeight: '700' },
  tabRow: {
    backgroundColor: '#050505',
    borderTopColor: '#262626',
    borderTopWidth: 1,
    flexDirection: 'row',
    gap: 20,
    marginHorizontal: -16,
    marginTop: 26,
    paddingHorizontal: 16,
  },
  tabButton: { paddingBottom: 12 },
  tabIndicator: { backgroundColor: 'transparent', height: 4, marginBottom: 11 },
  tabIndicatorActive: { backgroundColor: '#e50914' },
  tabText: { color: '#8f8f8f', fontSize: 13, fontWeight: '900' },
  tabTextActive: { color: '#fff' },
  tabContent: { gap: 14 },
  seasonSelector: {
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: '#242424',
    borderRadius: 4,
    flexDirection: 'row',
    gap: 4,
    marginBottom: 4,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  seasonDropdown: {
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: '#242424',
    borderColor: '#3c3c3c',
    borderRadius: 5,
    borderWidth: 1,
    flexDirection: 'row',
    gap: 4,
    marginBottom: 4,
    paddingHorizontal: 13,
    paddingVertical: 9,
  },
  seasonText: { color: '#fff', fontSize: 13, fontWeight: '900' },
  episode: {
    backgroundColor: '#121212',
    borderColor: '#242424',
    borderRadius: 8,
    borderWidth: 1,
    gap: 11,
    overflow: 'hidden',
    paddingBottom: 12,
  },
  episodeExpandedCard: { borderColor: '#3a3a3a' },
  episodeThumbWrap: { width: '100%' },
  episodeThumb: { aspectRatio: 1.78, backgroundColor: '#202020', width: '100%' },
  episodePlay: {
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.55)',
    borderColor: '#fff',
    borderRadius: 16,
    borderWidth: 1,
    height: 32,
    justifyContent: 'center',
    left: '50%',
    marginLeft: -18,
    marginTop: -18,
    position: 'absolute',
    top: '50%',
    width: 36,
  },
  progressTrack: { backgroundColor: '#565656', bottom: 0, height: 3, left: 0, position: 'absolute', right: 0 },
  progressFill: { backgroundColor: '#e50914', height: 3 },
  episodeInfo: { paddingHorizontal: 12 },
  episodeHeader: { flexDirection: 'row', gap: 10, justifyContent: 'space-between' },
  episodeTitle: { color: '#fff', flex: 1, fontSize: 16, fontWeight: '900' },
  runtime: { color: '#aaa', fontSize: 12, fontWeight: '800' },
  episodeMetaRow: { flexDirection: 'row', gap: 8, marginTop: 6 },
  episodeMeta: { color: '#8f8f8f', fontSize: 11, fontWeight: '900' },
  episodeOverview: { color: '#aaa', fontSize: 12, lineHeight: 17, marginTop: 4 },
  relatedGrid: { paddingTop: 2 },
  gridRow: { gap: 8 },
  posterCard: { flex: 1, marginBottom: 8 },
  poster: { aspectRatio: 0.68, backgroundColor: '#1c1c1c', borderRadius: 4, width: '100%' },
  detailsBox: { gap: 10, paddingTop: 4 },
  detailLine: { color: '#cfcfcf', fontSize: 13, lineHeight: 19 },
  seasonRow: { flexDirection: 'row', gap: 8, marginBottom: 4 },
  seasonSelectorActive: { backgroundColor: '#3a3a3a' },
  episodeExpanded: { color: '#d6d6d6', fontSize: 12, lineHeight: 17, marginTop: 7 },
  sheetOption: {
    alignItems: 'center',
    borderRadius: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    minHeight: 62,
    paddingHorizontal: 12,
  },
  sheetOptionActive: { backgroundColor: '#2b2b2b' },
  sheetOptionTitle: { color: '#d8d8d8', fontSize: 16, fontWeight: '900' },
  sheetOptionTitleActive: { color: '#fff' },
  sheetOptionSubtitle: { color: '#8f8f8f', fontSize: 12, fontWeight: '700', marginTop: 4 },
});
