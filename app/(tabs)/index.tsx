import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { Image } from 'expo-image';
import { router } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { Animated, FlatList, ImageBackground, Modal, Pressable, ScrollView, Text, View } from 'react-native';

import { AppHeader } from '@/components/app-header';
import { continueWatchingMovies, heroMovie, Movie, movieSections, topTenMovies } from '@/data/movies';
import { useActiveProfile } from '@/data/profiles';
import { isInWatchlist, toggleWatchlist, useWatchlistIds } from '@/data/watchlist';

import { styles } from './index.styles';

export default function HomeScreen() {
  const [previewMovie, setPreviewMovie] = useState<Movie | undefined>();
  const [introVisible, setIntroVisible] = useState(true);
  const [skeletonVisible, setSkeletonVisible] = useState(true);
  useWatchlistIds();
  const activeProfile = useActiveProfile();
  const saved = isInWatchlist(heroMovie.id);
  const safeContinueWatching = filterForProfile(continueWatchingMovies, activeProfile.kids);
  const safeTopTen = filterForProfile(topTenMovies, activeProfile.kids);
  const safeSections = movieSections.map((section) => ({
    ...section,
    data: filterForProfile(section.data, activeProfile.kids),
  }));

  useEffect(() => {
    const introTimer = setTimeout(() => setIntroVisible(false), 1150);
    const skeletonTimer = setTimeout(() => setSkeletonVisible(false), 1850);

    return () => {
      clearTimeout(introTimer);
      clearTimeout(skeletonTimer);
    };
  }, []);

  return (
    <View style={styles.screen}>
      <ScrollView bounces={false} showsVerticalScrollIndicator={false}>
        <ImageBackground source={{ uri: heroMovie.backdrop }} style={styles.hero} resizeMode="cover">
          <View style={styles.topShade} />
          <View style={styles.bottomShade} />
          <View style={styles.heroOverlay}>
            <View>
              <AppHeader logo transparent categories />
              <View style={styles.nav}>
                <Pressable onPress={() => router.push('/search?genre=series')}>
                  <Text style={styles.navItem}>Phim bo</Text>
                </Pressable>
                <Pressable onPress={() => router.push('/search?genre=movie')}>
                  <Text style={styles.navItem}>Phim le</Text>
                </Pressable>
                <Pressable onPress={() => router.push('/categories')}>
                  <Text style={styles.navItem}>Danh muc</Text>
                </Pressable>
              </View>
            </View>

            <View style={styles.heroContent}>
              <Text style={styles.badge}>TOP 10 TAI VIET NAM HOM NAY</Text>
              <Text style={styles.heroTitle}>{heroMovie.title}</Text>
              <View style={styles.tags}>
                {heroMovie.genres.map((tag) => (
                  <Text key={tag} style={styles.tag}>
                    {tag}
                  </Text>
                ))}
              </View>
              <View style={styles.heroButtons}>
                <Pressable
                  style={[styles.roundHeroAction, saved && styles.roundHeroActionActive]}
                  onPress={() => toggleWatchlist(heroMovie.id)}>
                  <MaterialIcons name={saved ? 'check' : 'add'} size={24} color="#fff" />
                  <Text style={styles.roundHeroText}>Cua toi</Text>
                </Pressable>
                <Pressable
                  style={[styles.button, styles.playButton]}
                  onPress={() => router.push({ pathname: '/player/[id]', params: { id: heroMovie.id } })}>
                  <MaterialIcons name="play-arrow" size={24} color="#050505" />
                  <Text style={styles.playText}>Phat</Text>
                </Pressable>
                <Pressable
                  style={styles.roundHeroAction}
                  onPress={() => router.push({ pathname: '/movie/[id]', params: { id: heroMovie.id } })}>
                  <MaterialIcons name="info-outline" size={24} color="#fff" />
                  <Text style={styles.roundHeroText}>Thong tin</Text>
                </Pressable>
              </View>
            </View>
          </View>
        </ImageBackground>

        <View style={styles.content}>
          <View style={styles.quickActions}>
            <Pressable style={styles.quickAction} onPress={() => router.push('/categories')}>
              <MaterialIcons name="dashboard" size={21} color="#fff" />
              <Text style={styles.quickActionText}>Danh muc</Text>
            </Pressable>
            <Pressable style={styles.quickAction} onPress={() => router.push('/my-list')}>
              <MaterialIcons name="playlist-add-check" size={22} color="#fff" />
              <Text style={styles.quickActionText}>Cua toi</Text>
            </Pressable>
            <Pressable style={styles.quickAction} onPress={() => router.push('/downloads')}>
              <MaterialIcons name="file-download" size={21} color="#fff" />
              <Text style={styles.quickActionText}>Da tai</Text>
            </Pressable>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Tiep tuc xem</Text>
            <FlatList
              horizontal
              data={safeContinueWatching}
              keyExtractor={(item) => item.id}
              renderItem={({ item }) => <ContinueCard movie={item} />}
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.continueList}
            />
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Top 10 phim tai Viet Nam</Text>
            <FlatList
              horizontal
              data={safeTopTen}
              keyExtractor={(item) => item.id}
              renderItem={({ item, index }) => <TopTenCard movie={item} index={index + 1} onPreview={setPreviewMovie} />}
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.posterList}
            />
          </View>

          {safeSections.map((section) => (
            <View key={section.title} style={styles.section}>
              <Text style={styles.sectionTitle}>{section.title}</Text>
              <FlatList
                horizontal
                data={section.data}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => <MoviePoster movie={item} onPreview={setPreviewMovie} />}
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.posterList}
              />
            </View>
          ))}
        </View>
      </ScrollView>
      <MoviePreviewSheet movie={previewMovie} onClose={() => setPreviewMovie(undefined)} />
      {skeletonVisible && !introVisible && <HomeSkeleton />}
      {introVisible && <NetflixIntro />}
    </View>
  );
}

function filterForProfile(items: Movie[], kids: boolean) {
  return kids ? items.filter((movie) => movie.rating !== '18+') : items;
}

function ContinueCard({ movie }: { movie: Movie }) {
  return (
    <Pressable
      style={styles.continueCard}
      onPress={() => router.push({ pathname: '/player/[id]', params: { id: movie.id } })}>
      <Image source={{ uri: movie.backdrop }} style={styles.continueImage} contentFit="cover" />
      <View style={styles.continueOverlay}>
        <MaterialIcons name="play-arrow" size={28} color="#fff" />
      </View>
      <View style={styles.continueProgressTrack}>
        <View style={[styles.continueProgressFill, { width: `${Math.round(movie.progress * 100)}%` }]} />
      </View>
      <Text numberOfLines={1} style={styles.posterTitle}>
        {movie.title}
      </Text>
    </Pressable>
  );
}

function TopTenCard({ movie, index, onPreview }: { movie: Movie; index: number; onPreview: (movie: Movie) => void }) {
  return (
    <Pressable
      style={styles.topCard}
      onPress={() => onPreview(movie)}>
      <Text style={styles.topNumber}>{index}</Text>
      <Image source={{ uri: movie.image }} style={styles.topPosterImage} contentFit="cover" />
    </Pressable>
  );
}

function MoviePoster({ movie, onPreview }: { movie: Movie; onPreview: (movie: Movie) => void }) {
  return (
    <Pressable
      style={styles.posterCard}
      onPress={() => onPreview(movie)}
      onLongPress={() => router.push({ pathname: '/movie/[id]', params: { id: movie.id } })}>
      <Image source={{ uri: movie.image }} style={styles.posterImage} contentFit="cover" />
      {movie.labels.includes('Netflix Series') && (
        <View style={styles.netflixBadge}>
          <Text style={styles.netflixBadgeText}>N</Text>
        </View>
      )}
      <View style={styles.ratingBadge}>
        <Text style={styles.ratingBadgeText}>{movie.rating}</Text>
      </View>
      <Text numberOfLines={1} style={styles.posterTitle}>
        {movie.title}
      </Text>
    </Pressable>
  );
}

function MoviePreviewSheet({ movie, onClose }: { movie?: Movie; onClose: () => void }) {
  const saved = movie ? isInWatchlist(movie.id) : false;

  if (!movie) {
    return null;
  }

  return (
    <Modal transparent visible animationType="slide" onRequestClose={onClose}>
      <Pressable style={styles.sheetBackdrop} onPress={onClose} />
      <View style={styles.previewSheet}>
        <ImageBackground source={{ uri: movie.backdrop }} style={styles.previewHero} resizeMode="cover">
          <View style={styles.previewHeroShade} />
          <Pressable style={styles.previewClose} onPress={onClose}>
            <MaterialIcons name="close" size={22} color="#fff" />
          </Pressable>
          <View style={styles.previewPlayButton}>
            <MaterialIcons name="play-arrow" size={34} color="#fff" />
          </View>
        </ImageBackground>

        <View style={styles.previewBody}>
          <View style={styles.previewTitleRow}>
            <Text numberOfLines={1} style={styles.previewTitle}>
              {movie.title}
            </Text>
            <Text style={styles.previewMatch}>{movie.match}</Text>
          </View>
          <View style={styles.previewMetaRow}>
            <Text style={styles.previewMeta}>{movie.year}</Text>
            <Text style={styles.previewRating}>{movie.rating}</Text>
            <Text style={styles.previewMeta}>{movie.duration}</Text>
            {movie.rank && <Text style={styles.previewRank}>{movie.rank}</Text>}
          </View>
          <Text numberOfLines={3} style={styles.previewOverview}>
            {movie.overview}
          </Text>

          <View style={styles.previewActions}>
            <Pressable
              style={[styles.previewActionPrimary, styles.previewAction]}
              onPress={() => {
                onClose();
                router.push({ pathname: '/player/[id]', params: { id: movie.id } });
              }}>
              <MaterialIcons name="play-arrow" size={22} color="#050505" />
              <Text style={styles.previewPrimaryText}>Phat</Text>
            </Pressable>
            <Pressable style={styles.previewAction} onPress={() => toggleWatchlist(movie.id)}>
              <MaterialIcons name={saved ? 'check' : 'add'} size={23} color="#fff" />
              <Text style={styles.previewActionText}>{saved ? 'Da luu' : 'Cua toi'}</Text>
            </Pressable>
            <Pressable
              style={styles.previewAction}
              onPress={() => {
                onClose();
                router.push({ pathname: '/movie/[id]', params: { id: movie.id } });
              }}>
              <MaterialIcons name="info-outline" size={23} color="#fff" />
              <Text style={styles.previewActionText}>Thong tin</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
}

function NetflixIntro() {
  const opacity = useRef(new Animated.Value(0)).current;
  const scale = useRef(new Animated.Value(0.88)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.sequence([
        Animated.timing(opacity, { toValue: 1, duration: 260, useNativeDriver: true }),
        Animated.delay(520),
        Animated.timing(opacity, { toValue: 0, duration: 280, useNativeDriver: true }),
      ]),
      Animated.sequence([
        Animated.timing(scale, { toValue: 1.08, duration: 620, useNativeDriver: true }),
        Animated.timing(scale, { toValue: 1.18, duration: 360, useNativeDriver: true }),
      ]),
    ]).start();
  }, [opacity, scale]);

  return (
    <Animated.View style={[styles.introOverlay, { opacity }]}>
      <Animated.Text style={[styles.introMark, { transform: [{ scale }] }]}>N</Animated.Text>
      <Text style={styles.introText}>NETFLIX</Text>
    </Animated.View>
  );
}

function HomeSkeleton() {
  const shimmer = useRef(new Animated.Value(-120)).current;

  useEffect(() => {
    const animation = Animated.loop(
      Animated.timing(shimmer, {
        toValue: 420,
        duration: 1150,
        useNativeDriver: true,
      })
    );
    animation.start();
    return () => animation.stop();
  }, [shimmer]);

  return (
    <View style={styles.skeletonOverlay}>
      <View style={styles.skeletonHero}>
        <SkeletonShimmer translateX={shimmer} />
      </View>
      <View style={styles.skeletonActions}>
        {[1, 2, 3].map((item) => (
          <View key={item} style={styles.skeletonAction}>
            <SkeletonShimmer translateX={shimmer} />
          </View>
        ))}
      </View>
      {[1, 2].map((section) => (
        <View key={section} style={styles.skeletonSection}>
          <View style={styles.skeletonTitle}>
            <SkeletonShimmer translateX={shimmer} />
          </View>
          <View style={styles.skeletonRow}>
            {[1, 2, 3].map((item) => (
              <View key={item} style={styles.skeletonPoster}>
                <SkeletonShimmer translateX={shimmer} />
              </View>
            ))}
          </View>
        </View>
      ))}
    </View>
  );
}

function SkeletonShimmer({ translateX }: { translateX: Animated.Value }) {
  return (
    <Animated.View
      style={[
        styles.shimmer,
        {
          transform: [{ translateX }],
        },
      ]}
    />
  );
}

