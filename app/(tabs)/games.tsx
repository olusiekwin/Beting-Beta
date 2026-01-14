import { useRouter } from 'expo-router';
import { Dices, Plane, Trophy } from 'lucide-react-native';
import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import Colors from '@/constants/colors';

export default function GamesScreen() {
  const router = useRouter();

  const games = [
    {
      id: 'aviator',
      name: 'Aviator',
      description: 'Crash game • Cash out before it flies away',
      icon: Plane,
      available: true,
      route: '/(tabs)/(home)/aviator',
    },
    {
      id: 'sports',
      name: 'Sports Betting',
      description: 'Live odds • Bet on your favorite teams',
      icon: Trophy,
      available: true,
      route: '/(tabs)/(home)/sports',
    },
    {
      id: 'dice',
      name: 'Dice',
      description: 'Over/Under betting • Classic dice game',
      icon: Dices,
      available: false,
      route: null,
    },
  ];

  return (
    <View style={styles.background}>
      <SafeAreaView style={styles.safeArea} edges={['top']}>
        <View style={styles.container}>
          <View style={styles.header}>
            <Text style={styles.headerTitle}>Games</Text>
            <Text style={styles.headerSubtitle}>Choose your game</Text>
          </View>

          <ScrollView
            style={styles.scrollView}
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
          >
            {games.map((game) => (
              <TouchableOpacity
                key={game.id}
                style={[styles.gameCard, !game.available && styles.gameCardDisabled]}
                onPress={() => game.available && game.route && router.push(game.route as any)}
                disabled={!game.available}
                activeOpacity={0.9}
              >
                <View style={styles.gameIconContainer}>
                  <game.icon color={game.available ? Colors.accent : Colors.gray500} size={40} strokeWidth={2} />
                </View>
                <View style={styles.gameInfo}>
                  <Text style={[styles.gameName, !game.available && styles.gameNameDisabled]}>
                    {game.name}
                  </Text>
                  <Text style={[styles.gameDescription, !game.available && styles.gameDescriptionDisabled]}>
                    {game.description}
                  </Text>
                </View>
                {!game.available && (
                  <View style={styles.comingSoonBadge}>
                    <Text style={styles.comingSoonText}>Coming Soon</Text>
                  </View>
                )}
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    backgroundColor: Colors.primary,
  },
  safeArea: {
    flex: 1,
  },
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: Colors.primaryLight,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '700' as const,
    color: Colors.white,
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 14,
    color: Colors.gray300,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 24,
  },
  gameCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.primaryLight,
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: Colors.accent + '33',
  },
  gameCardDisabled: {
    opacity: 0.6,
    borderColor: Colors.gray700,
  },
  gameIconContainer: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  gameInfo: {
    flex: 1,
  },
  gameName: {
    fontSize: 22,
    fontWeight: '700' as const,
    color: Colors.white,
    marginBottom: 6,
  },
  gameNameDisabled: {
    color: Colors.gray400,
  },
  gameDescription: {
    fontSize: 14,
    color: Colors.gray300,
    lineHeight: 20,
  },
  gameDescriptionDisabled: {
    color: Colors.gray500,
  },
  comingSoonBadge: {
    backgroundColor: Colors.warning + '33',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  comingSoonText: {
    fontSize: 12,
    fontWeight: '700' as const,
    color: Colors.warning,
  },
});
