import { useEffect, useRef } from 'react';
import { Animated, StyleSheet, Text, View } from 'react-native';

type NetflixPlayerIntroProps = {
  title: string;
};

export function NetflixPlayerIntro({ title }: NetflixPlayerIntroProps) {
  const opacity = useRef(new Animated.Value(0)).current;
  const markScale = useRef(new Animated.Value(0.78)).current;
  const brandOpacity = useRef(new Animated.Value(0)).current;
  const beamOpacity = useRef(new Animated.Value(0)).current;
  const leftBar = useRef(new Animated.Value(-36)).current;
  const rightBar = useRef(new Animated.Value(36)).current;
  const slashRotate = useRef(new Animated.Value(0)).current;
  const lineWidth = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.sequence([
        Animated.timing(opacity, { toValue: 1, duration: 180, useNativeDriver: true }),
        Animated.delay(1180),
        Animated.timing(opacity, { toValue: 0, duration: 360, useNativeDriver: true }),
      ]),
      Animated.sequence([
        Animated.parallel([
          Animated.timing(beamOpacity, { toValue: 1, duration: 180, useNativeDriver: true }),
          Animated.timing(leftBar, { toValue: 0, duration: 520, useNativeDriver: true }),
          Animated.timing(rightBar, { toValue: 0, duration: 520, useNativeDriver: true }),
          Animated.timing(slashRotate, { toValue: 1, duration: 620, useNativeDriver: true }),
          Animated.timing(markScale, { toValue: 1.05, duration: 720, useNativeDriver: true }),
        ]),
        Animated.timing(brandOpacity, { toValue: 1, duration: 240, useNativeDriver: true }),
      ]),
      Animated.timing(lineWidth, { toValue: 1, duration: 1420, useNativeDriver: false }),
    ]).start();
  }, [beamOpacity, brandOpacity, leftBar, lineWidth, markScale, opacity, rightBar, slashRotate]);

  const progressWidth = lineWidth.interpolate({
    inputRange: [0, 1],
    outputRange: ['0%', '100%'],
  });
  const slashRotation = slashRotate.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '-19deg'],
  });

  return (
    <Animated.View style={[styles.overlay, { opacity }]}>
      <Animated.View style={[styles.beam, { opacity: beamOpacity }]} />
      <Animated.View style={[styles.nMark, { transform: [{ scale: markScale }] }]}>
        <Animated.View style={[styles.nBar, styles.nBarLeft, { transform: [{ translateX: leftBar }] }]} />
        <Animated.View style={[styles.nBar, styles.nBarSlash, { transform: [{ rotate: slashRotation }] }]} />
        <Animated.View style={[styles.nBar, styles.nBarRight, { transform: [{ translateX: rightBar }] }]} />
      </Animated.View>
      <Animated.Text style={[styles.brand, { opacity: brandOpacity }]}>NETFLIX</Animated.Text>
      <Text numberOfLines={1} style={styles.title}>
        {title}
      </Text>
      <View style={styles.track}>
        <Animated.View style={[styles.fill, { width: progressWidth }]} />
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    alignItems: 'center',
    backgroundColor: '#000',
    bottom: 0,
    justifyContent: 'center',
    left: 0,
    paddingHorizontal: 30,
    position: 'absolute',
    right: 0,
    top: 0,
  },
  beam: {
    backgroundColor: 'rgba(229,9,20,0.16)',
    borderRadius: 90,
    height: 180,
    position: 'absolute',
    shadowColor: '#e50914',
    shadowOpacity: 0.7,
    shadowRadius: 28,
    width: 180,
  },
  nMark: {
    height: 118,
    marginBottom: 4,
    width: 88,
  },
  nBar: {
    backgroundColor: '#e50914',
    borderRadius: 3,
    bottom: 0,
    position: 'absolute',
    top: 0,
    width: 24,
  },
  nBarLeft: {
    left: 2,
    shadowColor: '#e50914',
    shadowOpacity: 0.75,
    shadowRadius: 14,
  },
  nBarRight: {
    right: 2,
    shadowColor: '#e50914',
    shadowOpacity: 0.75,
    shadowRadius: 14,
  },
  nBarSlash: {
    left: 32,
    shadowColor: '#ff3b46',
    shadowOpacity: 0.95,
    shadowRadius: 18,
    width: 26,
  },
  brand: {
    color: '#e50914',
    fontSize: 22,
    fontWeight: '900',
    letterSpacing: 5,
    marginTop: 8,
  },
  title: {
    color: '#d8d8d8',
    fontSize: 13,
    fontWeight: '800',
    marginTop: 20,
    maxWidth: 260,
  },
  track: {
    backgroundColor: '#252525',
    borderRadius: 2,
    height: 4,
    marginTop: 18,
    overflow: 'hidden',
    width: 190,
  },
  fill: {
    backgroundColor: '#e50914',
    height: 4,
  },
});
