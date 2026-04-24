import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useActiveProfile } from '@/data/profiles';

type AppHeaderProps = {
  title?: string;
  subtitle?: string;
  logo?: boolean;
  transparent?: boolean;
  back?: boolean;
  categories?: boolean;
};

export function AppHeader({ title, subtitle, logo, transparent, back, categories }: AppHeaderProps) {
  const activeProfile = useActiveProfile();

  return (
    <SafeAreaView edges={['top']} style={[styles.safeArea, transparent && styles.transparent]}>
      <View style={styles.header}>
        <View style={styles.leftSide}>
          {back && (
            <Pressable onPress={() => router.back()} style={styles.iconButton}>
              <MaterialIcons name="arrow-back" size={24} color="#fff" />
            </Pressable>
          )}
          {logo ? (
            <View style={styles.logoWrap}>
              <Text style={styles.logo}>N</Text>
              <Text style={styles.logoText}>NETFLIX</Text>
            </View>
          ) : (
            <View>
              <Text numberOfLines={1} style={styles.title}>
                {title}
              </Text>
              {subtitle && (
                <Text numberOfLines={1} style={styles.subtitle}>
                  {subtitle}
                </Text>
              )}
            </View>
          )}
        </View>

        <View style={styles.actions}>
          {categories && (
            <Pressable onPress={() => router.push('/categories')} style={styles.iconButton}>
              <MaterialIcons name="dashboard" size={23} color="#fff" />
            </Pressable>
          )}
          <Pressable onPress={() => router.push('/search')} style={styles.iconButton}>
            <MaterialIcons name="search" size={25} color="#fff" />
          </Pressable>
          <Pressable onPress={() => router.push('/profiles')} style={styles.profileButton}>
            <View style={[styles.avatar, { backgroundColor: activeProfile.color }]}>
              <MaterialIcons name={activeProfile.icon} size={16} color="#fff" />
            </View>
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: '#050505',
    paddingHorizontal: 16,
    paddingBottom: 8,
  },
  transparent: {
    backgroundColor: 'transparent',
  },
  header: {
    alignItems: 'center',
    backgroundColor: 'rgba(5,5,5,0.78)',
    borderColor: 'rgba(255,255,255,0.07)',
    borderRadius: 10,
    borderWidth: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    minHeight: 44,
    paddingHorizontal: 10,
  },
  leftSide: {
    alignItems: 'center',
    flexDirection: 'row',
    flex: 1,
    gap: 8,
  },
  logoWrap: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 8,
  },
  logo: {
    color: '#e50914',
    fontSize: 30,
    fontWeight: '900',
  },
  logoText: {
    color: '#e50914',
    fontSize: 20,
    fontWeight: '900',
    letterSpacing: 1,
  },
  title: {
    color: '#fff',
    fontSize: 25,
    fontWeight: '900',
  },
  subtitle: {
    color: '#9f9f9f',
    fontSize: 12,
    fontWeight: '700',
    marginTop: 2,
  },
  actions: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 8,
  },
  iconButton: {
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderRadius: 20,
    height: 40,
    justifyContent: 'center',
    width: 40,
  },
  profileButton: {
    alignItems: 'center',
    height: 40,
    justifyContent: 'center',
    width: 34,
  },
  avatar: {
    alignItems: 'center',
    borderColor: 'rgba(255,255,255,0.75)',
    borderWidth: 1,
    borderRadius: 4,
    height: 28,
    justifyContent: 'center',
    width: 28,
  },
});
