import { useRouter } from 'expo-router';
import { ArrowRight, Plane, TrendingUp } from 'lucide-react-native';
import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import Colors from '@/constants/colors';
import { useAuth } from '@/contexts/AuthContext';

export default function HomeScreen() {
  const router = useRouter();
  const { user } = useAuth();

  const recentMultipliers = [2.45, 1.23, 5.67, 1.89, 3.21, 1.05];

  return (
    <View style={styles.background}>
      <SafeAreaView style={styles.safeArea} edges={['top']}>
        <ScrollView style={styles.container} contentContainerStyle={styles.scrollContent}>
          <View style={styles.header}>
            <View>
              <Text style={styles.greeting}>Welcome back,</Text>
              <Text style={styles.userName}>{user?.name}</Text>
            </View>
          </View>

          <View style={styles.balanceCard}>
            <View style={styles.balanceHeader}>
              <Text style={styles.balanceLabel}>Available Balance</Text>
              <TouchableOpacity
                style={styles.depositButton}
                onPress={() => router.push('/wallet')}
                activeOpacity={0.8}
              >
                <Text style={styles.depositButtonText}>Deposit</Text>
              </TouchableOpacity>
            </View>
            <Text style={styles.balanceAmount}>
              ${user?.balance.toLocaleString('en-US', { minimumFractionDigits: 2 })}
            </Text>
            <Text style={styles.balanceCurrency}>{user?.currency}</Text>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Featured Game</Text>
            <TouchableOpacity
              style={styles.gameCard}
              onPress={() => router.push('/(tabs)/(home)/aviator')}
              activeOpacity={0.9}
            >
              <View style={styles.gameIconContainer}>
                <Plane color={Colors.accent} size={32} strokeWidth={2} />
              </View>
              <View style={styles.gameInfo}>
                <Text style={styles.gameTitle}>Aviator</Text>
                <Text style={styles.gameDescription}>
                  Crash game • Cash out before it flies away
                </Text>
              </View>
              <ArrowRight color={Colors.accent} size={24} />
            </TouchableOpacity>
          </View>

          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Recent Rounds</Text>
              <TouchableOpacity onPress={() => router.push('/(tabs)/(home)/aviator')}>
                <Text style={styles.viewAllText}>View All</Text>
              </TouchableOpacity>
            </View>
            <View style={styles.multipliersGrid}>
              {recentMultipliers.map((multiplier, index) => (
                <View
                  key={index}
                  style={[
                    styles.multiplierChip,
                    multiplier >= 2 ? styles.multiplierChipWin : styles.multiplierChipLoss,
                  ]}
                >
                  <Text
                    style={[
                      styles.multiplierText,
                      multiplier >= 2 ? styles.multiplierTextWin : styles.multiplierTextLoss,
                    ]}
                  >
                    {multiplier.toFixed(2)}x
                  </Text>
                </View>
              ))}
            </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Quick Stats</Text>
            <View style={styles.statsGrid}>
              <View style={styles.statCard}>
                <TrendingUp color={Colors.success} size={24} />
                <Text style={styles.statValue}>24</Text>
                <Text style={styles.statLabel}>Total Bets</Text>
              </View>
              <View style={styles.statCard}>
                <Text style={styles.statValue}>62%</Text>
                <Text style={styles.statLabel}>Win Rate</Text>
              </View>
              <View style={styles.statCard}>
                <Text style={styles.statValue}>$2,450</Text>
                <Text style={styles.statLabel}>Total Won</Text>
              </View>
            </View>
          </View>
        </ScrollView>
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
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 24,
  },
  header: {
    paddingTop: 16,
    paddingBottom: 24,
  },
  greeting: {
    fontSize: 16,
    color: Colors.gray300,
    marginBottom: 4,
  },
  userName: {
    fontSize: 28,
    fontWeight: '700' as const,
    color: Colors.white,
  },
  balanceCard: {
    backgroundColor: Colors.accent,
    borderRadius: 16,
    padding: 24,
    marginBottom: 32,
  },
  balanceHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  balanceLabel: {
    fontSize: 14,
    fontWeight: '600' as const,
    color: Colors.primary,
  },
  depositButton: {
    backgroundColor: Colors.primary,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
  },
  depositButtonText: {
    fontSize: 14,
    fontWeight: '700' as const,
    color: Colors.accent,
  },
  balanceAmount: {
    fontSize: 36,
    fontWeight: '700' as const,
    color: Colors.primary,
    marginBottom: 4,
  },
  balanceCurrency: {
    fontSize: 14,
    color: Colors.primaryDark,
  },
  section: {
    marginBottom: 32,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700' as const,
    color: Colors.white,
    marginBottom: 16,
  },
  viewAllText: {
    fontSize: 14,
    fontWeight: '600' as const,
    color: Colors.accent,
  },
  gameCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.primaryLight,
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: Colors.accent + '33',
  },
  gameIconContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  gameInfo: {
    flex: 1,
  },
  gameTitle: {
    fontSize: 20,
    fontWeight: '700' as const,
    color: Colors.white,
    marginBottom: 4,
  },
  gameDescription: {
    fontSize: 14,
    color: Colors.gray300,
  },
  multipliersGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  multiplierChip: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
    minWidth: 80,
    alignItems: 'center',
  },
  multiplierChipWin: {
    backgroundColor: Colors.success + '22',
    borderWidth: 1,
    borderColor: Colors.success,
  },
  multiplierChipLoss: {
    backgroundColor: Colors.error + '22',
    borderWidth: 1,
    borderColor: Colors.error,
  },
  multiplierText: {
    fontSize: 16,
    fontWeight: '700' as const,
  },
  multiplierTextWin: {
    color: Colors.success,
  },
  multiplierTextLoss: {
    color: Colors.error,
  },
  statsGrid: {
    flexDirection: 'row',
    gap: 12,
  },
  statCard: {
    flex: 1,
    backgroundColor: Colors.primaryLight,
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 20,
    fontWeight: '700' as const,
    color: Colors.white,
    marginTop: 8,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: Colors.gray300,
    textAlign: 'center',
  },
});
