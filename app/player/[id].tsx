import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { ImageBackground, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { BottomSheet } from '@/components/bottom-sheet';
import { NetflixPlayerIntro } from '@/components/netflix-player-intro';
import { getMovieById } from '@/data/movies';

export default function PlayerScreen() {
  const { id, episode: episodeParam } = useLocalSearchParams<{ id?: string; episode?: string }>();
  const movie = getMovieById(id);
  const initialEpisodeIndex = Math.max(0, Number(episodeParam ?? 1) - 1);
  const [paused, setPaused] = useState(false);
  const [progress, setProgress] = useState(movie.progress);
  const [episodeIndex, setEpisodeIndex] = useState(initialEpisodeIndex);
  const [episodePickerOpen, setEpisodePickerOpen] = useState(false);
  const [controlsVisible, setControlsVisible] = useState(true);
  const [audioSheetOpen, setAudioSheetOpen] = useState(false);
  const [speedSheetOpen, setSpeedSheetOpen] = useState(false);
  const [audioTrack, setAudioTrack] = useState('Tieng Viet');
  const [subtitleTrack, setSubtitleTrack] = useState('Tieng Viet');
  const [speed, setSpeed] = useState('1.0x');
  const [locked, setLocked] = useState(false);
  const [introVisible, setIntroVisible] = useState(true);
  const episode = movie.episodes[episodeIndex] ?? movie.episodes[0];

  useEffect(() => {
    if (paused || audioSheetOpen || speedSheetOpen || locked || introVisible) {
      return;
    }

    const timer = setTimeout(() => setControlsVisible(false), 3500);
    return () => clearTimeout(timer);
  }, [audioSheetOpen, controlsVisible, introVisible, locked, paused, speedSheetOpen]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIntroVisible(false);
      setControlsVisible(true);
    }, 1850);

    return () => clearTimeout(timer);
  }, []);

  function revealControls() {
    if (!locked) {
      setControlsVisible(true);
    }
  }

  function skip(delta: number) {
    setProgress((current) => Math.max(0.02, Math.min(0.98, current + delta)));
  }

  function playNextEpisode() {
    setEpisodeIndex((current) => Math.min(current + 1, movie.episodes.length - 1));
    setProgress(0.03);
    setPaused(false);
  }

  return (
    <View style={styles.screen}>
      <Pressable style={styles.videoTouchable} onPress={() => setControlsVisible((value) => (locked ? false : !value))}>
      <ImageBackground source={{ uri: movie.backdrop }} style={styles.video} resizeMode="cover">
        <View style={styles.shade} />
        {locked && (
          <Pressable style={styles.lockFloating} onPress={() => setLocked(false)}>
            <MaterialIcons name="lock" size={24} color="#fff" />
            <Text style={styles.lockText}>Mo khoa</Text>
          </Pressable>
        )}

        {controlsVisible && !locked && !introVisible && (
        <>
        <SafeAreaView edges={['top']} style={styles.topBar}>
          <Pressable onPress={() => router.back()} style={styles.roundButton}>
            <MaterialIcons name="keyboard-arrow-down" size={34} color="#fff" />
          </Pressable>
          <View style={styles.titleBlock}>
            <Text numberOfLines={1} style={styles.title}>
              {movie.title}
            </Text>
            <Text numberOfLines={1} style={styles.episodeTitle}>
              S1:E{episodeIndex + 1} {episode.title.replace(`${episodeIndex + 1}. `, '')}
            </Text>
          </View>
          <Pressable style={styles.roundButton}>
            <MaterialIcons name="cast" size={23} color="#fff" />
          </Pressable>
        </SafeAreaView>

        <View style={styles.centerControls}>
          <Pressable style={styles.skipButton} onPress={() => { revealControls(); skip(-0.08); }}>
            <MaterialIcons name="replay-10" size={36} color="#fff" />
          </Pressable>
          <Pressable style={styles.playButton} onPress={() => { setControlsVisible(true); setPaused((value) => !value); }}>
            <MaterialIcons name={paused ? 'play-arrow' : 'pause'} size={56} color="#050505" />
          </Pressable>
          <Pressable style={styles.skipButton} onPress={() => { revealControls(); skip(0.08); }}>
            <MaterialIcons name="forward-10" size={36} color="#fff" />
          </Pressable>
        </View>

        <View style={styles.bottomPanel}>
          <View style={styles.nextRow}>
            <Text style={styles.nextLabel}>Dang xem</Text>
            <Pressable onPress={() => setEpisodePickerOpen((value) => !value)}>
              <Text style={styles.nextLink}>{episodePickerOpen ? 'Dong' : 'Tap phim'}</Text>
            </Pressable>
          </View>
          <View style={styles.progressTrack}>
            <View style={[styles.progressFill, { width: `${Math.round(progress * 100)}%` }]} />
          </View>
          <View style={styles.metaRow}>
            <Text style={styles.time}>{formatTime(progress)}</Text>
            <Text style={styles.time}>-{formatTime(1 - progress)}</Text>
          </View>
          <View style={styles.toolRow}>
            <Pressable style={styles.tool} onPress={() => setAudioSheetOpen(true)}>
              <MaterialIcons name="subtitles" size={23} color="#fff" />
              <Text style={styles.toolText}>Am thanh</Text>
            </Pressable>
            <Pressable style={styles.tool} onPress={() => setSpeedSheetOpen(true)}>
              <MaterialIcons name="speed" size={23} color="#fff" />
              <Text style={styles.toolText}>{speed}</Text>
            </Pressable>
            <Pressable style={styles.tool} onPress={() => { setLocked(true); setControlsVisible(false); }}>
              <MaterialIcons name="lock-outline" size={23} color="#fff" />
              <Text style={styles.toolText}>Khoa</Text>
            </Pressable>
            <Pressable style={styles.tool} onPress={playNextEpisode}>
              <MaterialIcons name="skip-next" size={25} color="#fff" />
              <Text style={styles.toolText}>Tap tiep</Text>
            </Pressable>
          </View>

          {episodePickerOpen && (
            <View style={styles.episodePicker}>
              {movie.episodes.slice(0, 4).map((item, index) => (
                <Pressable
                  key={item.id}
                  style={[styles.episodePill, index === episodeIndex && styles.episodePillActive]}
                  onPress={() => {
                    setEpisodeIndex(index);
                    setProgress(index === 0 ? movie.progress : 0.04);
                    setEpisodePickerOpen(false);
                  }}>
                  <Text style={[styles.episodePillText, index === episodeIndex && styles.episodePillTextActive]}>
                    E{index + 1}
                  </Text>
                </Pressable>
              ))}
            </View>
          )}
        </View>
        </>
        )}
        {introVisible && <NetflixPlayerIntro title={movie.title} />}
      </ImageBackground>
      </Pressable>
      <OptionSheet
        visible={audioSheetOpen}
        title="Am thanh & phu de"
        sections={[
          { title: 'Am thanh', value: audioTrack, options: ['Tieng Viet', 'English', 'Japanese'], onSelect: setAudioTrack },
          { title: 'Phu de', value: subtitleTrack, options: ['Tieng Viet', 'English', 'Tat'], onSelect: setSubtitleTrack },
        ]}
        onClose={() => setAudioSheetOpen(false)}
      />
      <OptionSheet
        visible={speedSheetOpen}
        title="Toc do phat"
        sections={[{ title: 'Toc do', value: speed, options: ['0.75x', '1.0x', '1.25x', '1.5x'], onSelect: setSpeed }]}
        onClose={() => setSpeedSheetOpen(false)}
      />
    </View>
  );
}

type OptionSection = {
  title: string;
  value: string;
  options: string[];
  onSelect: (value: string) => void;
};

function OptionSheet({
  visible,
  title,
  sections,
  onClose,
}: {
  visible: boolean;
  title: string;
  sections: OptionSection[];
  onClose: () => void;
}) {
  return (
    <BottomSheet visible={visible} title={title} onClose={onClose}>
      {sections.map((section) => (
        <View key={section.title} style={styles.optionSection}>
          <Text style={styles.optionSectionTitle}>{section.title}</Text>
          {section.options.map((option) => {
            const active = option === section.value;

            return (
              <Pressable
                key={option}
                style={[styles.optionRow, active && styles.optionRowActive]}
                onPress={() => section.onSelect(option)}>
                <Text style={[styles.optionText, active && styles.optionTextActive]}>{option}</Text>
                {active && <MaterialIcons name="check" size={21} color="#fff" />}
              </Pressable>
            );
          })}
        </View>
      ))}
    </BottomSheet>
  );
}

function formatTime(progress: number) {
  const totalMinutes = Math.max(1, Math.round(progress * 48));
  return `${totalMinutes}:00`;
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#000' },
  videoTouchable: { flex: 1 },
  video: { flex: 1 },
  shade: { backgroundColor: 'rgba(0,0,0,0.42)', bottom: 0, left: 0, position: 'absolute', right: 0, top: 0 },
  topBar: { alignItems: 'center', flexDirection: 'row', gap: 12, paddingHorizontal: 14, paddingTop: 8 },
  roundButton: {
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.54)',
    borderRadius: 21,
    height: 42,
    justifyContent: 'center',
    width: 42,
  },
  titleBlock: { flex: 1 },
  title: { color: '#fff', fontSize: 16, fontWeight: '900' },
  episodeTitle: { color: '#bdbdbd', fontSize: 12, fontWeight: '700', marginTop: 2 },
  centerControls: { alignItems: 'center', flex: 1, flexDirection: 'row', gap: 34, justifyContent: 'center' },
  skipButton: {
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
    borderRadius: 32,
    height: 64,
    justifyContent: 'center',
    width: 64,
  },
  playButton: {
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.94)',
    borderRadius: 42,
    height: 84,
    justifyContent: 'center',
    width: 84,
  },
  bottomPanel: { paddingBottom: 32, paddingHorizontal: 18 },
  nextRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 },
  nextLabel: { color: '#fff', fontSize: 14, fontWeight: '900' },
  nextLink: { color: '#fff', fontSize: 13, fontWeight: '800', textDecorationLine: 'underline' },
  progressTrack: { backgroundColor: 'rgba(255,255,255,0.32)', height: 4 },
  progressFill: { backgroundColor: '#e50914', height: 4 },
  metaRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 8 },
  time: { color: '#d8d8d8', fontSize: 12, fontWeight: '800' },
  toolRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 22 },
  tool: { alignItems: 'center', gap: 5, minWidth: 58 },
  toolText: { color: '#fff', fontSize: 12, fontWeight: '800' },
  lockFloating: {
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.62)',
    borderRadius: 10,
    gap: 7,
    left: 18,
    paddingHorizontal: 16,
    paddingVertical: 12,
    position: 'absolute',
    top: '48%',
  },
  lockText: { color: '#fff', fontSize: 12, fontWeight: '900' },
  episodePicker: { flexDirection: 'row', gap: 8, marginTop: 18 },
  episodePill: {
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.16)',
    borderRadius: 4,
    height: 34,
    justifyContent: 'center',
    width: 54,
  },
  episodePillActive: { backgroundColor: '#fff' },
  episodePillText: { color: '#fff', fontSize: 13, fontWeight: '900' },
  episodePillTextActive: { color: '#050505' },
  optionSection: { marginTop: 8 },
  optionSectionTitle: { color: '#9f9f9f', fontSize: 12, fontWeight: '900', marginBottom: 8 },
  optionRow: {
    alignItems: 'center',
    borderRadius: 6,
    flexDirection: 'row',
    justifyContent: 'space-between',
    minHeight: 44,
    paddingHorizontal: 12,
  },
  optionRowActive: { backgroundColor: '#2b2b2b' },
  optionText: { color: '#d7d7d7', fontSize: 15, fontWeight: '800' },
  optionTextActive: { color: '#fff' },
});
