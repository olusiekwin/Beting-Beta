import { Calendar, TrendingDown, TrendingUp } from 'lucide-react-native';
import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import Colors from '@/constants/colors';

interface BetRecord {
  id: string;
  game: string;
  betAmount: number;
  multiplier: number;
  payout: number;
  result: 'win' | 'loss';
  timestamp: Date;
}

type FilterType = 'all' | 'wins' | 'losses';

export default function HistoryScreen() {
  const [filter, setFilter] = useState<FilterType>('all');

  const betHistory: BetRecord[] = [
    {
      id: '1',
      game: 'Aviator',
      betAmount: 50,
      multiplier: 2.45,
      payout: 122.5,
      result: 'win',
      timestamp: new Date(Date.now() - 3600000),
    },
    {
      id: '2',
      game: 'Aviator',
      betAmount: 100,
      multiplier: 1.05,
      payout: 0,
      result: 'loss',
      timestamp: new Date(Date.now() - 7200000),
    },
    {
      id: '3',
      game: 'Aviator',
      betAmount: 25,
      multiplier: 5.67,
      payout: 141.75,
      result: 'win',
      timestamp: new Date(Date.now() - 10800000),
    },
    {
      id: '4',
      game: 'Aviator',
      betAmount: 75,
      multiplier: 1.89,
      payout: 141.75,
      result: 'win',
      timestamp: new Date(Date.now() - 14400000),
    },
    {
      id: '5',
      game: 'Aviator',
      betAmount: 200,
      multiplier: 1.23,
      payout: 0,
      result: 'loss',
      timestamp: new Date(Date.now() - 18000000),
    },
  ];

  const filteredBets = betHistory.filter((bet) => {
    if (filter === 'all') return true;
    return bet.result === (filter === 'wins' ? 'win' : 'loss');
  });

  const totalBets = betHistory.length;
  const totalWins = betHistory.filter((b) => b.result === 'win').length;
  const totalWagered = betHistory.reduce((sum, b) => sum + b.betAmount, 0);
  const totalWon = betHistory.reduce((sum, b) => sum + (b.result === 'win' ? b.payout : 0), 0);
  const netProfit = totalWon - totalWagered;

  const formatTime = (date: Date) => {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(hours / 24);

    if (days > 0) return `${days}d ago`;
    if (hours > 0) return `${hours}h ago`;
    return 'Just now';
  };

  return (
    <View style={styles.background}>
      <SafeAreaView style={styles.safeArea} edges={['top']}>
        <View style={styles.container}>
          <View style={styles.header}>
            <Text style={styles.headerTitle}>Bet History</Text>
          </View>

          <ScrollView
            style={styles.scrollView}
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
          >
            <View style={styles.statsGrid}>
              <View style={styles.statCard}>
                <Text style={styles.statLabel}>Total Bets</Text>
                <Text style={styles.statValue}>{totalBets}</Text>
              </View>
              <View style={styles.statCard}>
                <Text style={styles.statLabel}>Win Rate</Text>
                <Text style={styles.statValue}>
                  {totalBets > 0 ? Math.round((totalWins / totalBets) * 100) : 0}%
                </Text>
              </View>
              <View style={styles.statCard}>
                <Text style={styles.statLabel}>Net Profit</Text>
                <Text
                  style={[
                    styles.statValue,
                    { color: netProfit >= 0 ? Colors.success : Colors.error },
                  ]}
                >
                  ${Math.abs(netProfit).toFixed(2)}
                </Text>
              </View>
            </View>

            <View style={styles.filtersContainer}>
              <TouchableOpacity
                style={[styles.filterChip, filter === 'all' && styles.filterChipActive]}
                onPress={() => setFilter('all')}
                activeOpacity={0.7}
              >
                <Text
                  style={[
                    styles.filterChipText,
                    filter === 'all' && styles.filterChipTextActive,
                  ]}
                >
                  All
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.filterChip, filter === 'wins' && styles.filterChipActive]}
                onPress={() => setFilter('wins')}
                activeOpacity={0.7}
              >
                <Text
                  style={[
                    styles.filterChipText,
                    filter === 'wins' && styles.filterChipTextActive,
                  ]}
                >
                  Wins
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.filterChip, filter === 'losses' && styles.filterChipActive]}
                onPress={() => setFilter('losses')}
                activeOpacity={0.7}
              >
                <Text
                  style={[
                    styles.filterChipText,
                    filter === 'losses' && styles.filterChipTextActive,
                  ]}
                >
                  Losses
                </Text>
              </TouchableOpacity>
            </View>

            <View style={styles.betsSection}>
              <Text style={styles.sectionTitle}>
                {filter === 'all' ? 'All Bets' : filter === 'wins' ? 'Winning Bets' : 'Lost Bets'}
              </Text>

              {filteredBets.map((bet) => (
                <View key={bet.id} style={styles.betCard}>
                  <View style={styles.betHeader}>
                    <View style={styles.betGameInfo}>
                      <Text style={styles.betGame}>{bet.game}</Text>
                      <View style={styles.betTime}>
                        <Calendar color={Colors.gray400} size={12} />
                        <Text style={styles.betTimeText}>{formatTime(bet.timestamp)}</Text>
                      </View>
                    </View>
                    <View
                      style={[
                        styles.betResultBadge,
                        bet.result === 'win' ? styles.winBadge : styles.lossBadge,
                      ]}
                    >
                      {bet.result === 'win' ? (
                        <TrendingUp color={Colors.success} size={16} />
                      ) : (
                        <TrendingDown color={Colors.error} size={16} />
                      )}
                      <Text
                        style={[
                          styles.betResultText,
                          { color: bet.result === 'win' ? Colors.success : Colors.error },
                        ]}
                      >
                        {bet.result === 'win' ? 'Win' : 'Loss'}
                      </Text>
                    </View>
                  </View>

                  <View style={styles.betDetails}>
                    <View style={styles.betDetailRow}>
                      <Text style={styles.betDetailLabel}>Bet Amount</Text>
                      <Text style={styles.betDetailValue}>${bet.betAmount.toFixed(2)}</Text>
                    </View>
                    <View style={styles.betDetailRow}>
                      <Text style={styles.betDetailLabel}>Multiplier</Text>
                      <Text style={styles.betDetailValue}>{bet.multiplier.toFixed(2)}x</Text>
                    </View>
                    {bet.result === 'win' && (
                      <View style={styles.betDetailRow}>
                        <Text style={styles.betDetailLabel}>Payout</Text>
                        <Text style={[styles.betDetailValue, { color: Colors.success }]}>
                          ${bet.payout.toFixed(2)}
                        </Text>
                      </View>
                    )}
                  </View>

                  {bet.result === 'win' && (
                    <View style={styles.profitBar}>
                      <Text style={styles.profitText}>
                        +${(bet.payout - bet.betAmount).toFixed(2)} profit
                      </Text>
                    </View>
                  )}
                </View>
              ))}

              {filteredBets.length === 0 && (
                <View style={styles.emptyState}>
                  <Text style={styles.emptyStateText}>
                    No {filter === 'all' ? 'bets' : filter} found
                  </Text>
                </View>
              )}
            </View>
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
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 24,
  },
  statsGrid: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 24,
  },
  statCard: {
    flex: 1,
    backgroundColor: Colors.primaryLight,
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
  },
  statLabel: {
    fontSize: 12,
    color: Colors.gray300,
    marginBottom: 8,
  },
  statValue: {
    fontSize: 24,
    fontWeight: '700' as const,
    color: Colors.white,
  },
  filtersContainer: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 24,
  },
  filterChip: {
    flex: 1,
    backgroundColor: Colors.primaryLight,
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.primaryLight,
  },
  filterChipActive: {
    backgroundColor: Colors.accent + '22',
    borderColor: Colors.accent,
  },
  filterChipText: {
    fontSize: 14,
    fontWeight: '600' as const,
    color: Colors.gray300,
  },
  filterChipTextActive: {
    color: Colors.accent,
  },
  betsSection: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700' as const,
    color: Colors.white,
    marginBottom: 16,
  },
  betCard: {
    backgroundColor: Colors.primaryLight,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  betHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  betGameInfo: {
    flex: 1,
  },
  betGame: {
    fontSize: 16,
    fontWeight: '700' as const,
    color: Colors.white,
    marginBottom: 4,
  },
  betTime: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  betTimeText: {
    fontSize: 12,
    color: Colors.gray400,
  },
  betResultBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
  },
  winBadge: {
    backgroundColor: Colors.success + '22',
  },
  lossBadge: {
    backgroundColor: Colors.error + '22',
  },
  betResultText: {
    fontSize: 12,
    fontWeight: '700' as const,
  },
  betDetails: {
    gap: 8,
  },
  betDetailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  betDetailLabel: {
    fontSize: 14,
    color: Colors.gray300,
  },
  betDetailValue: {
    fontSize: 14,
    fontWeight: '600' as const,
    color: Colors.white,
  },
  profitBar: {
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: Colors.primary,
  },
  profitText: {
    fontSize: 14,
    fontWeight: '700' as const,
    color: Colors.success,
    textAlign: 'center',
  },
  emptyState: {
    padding: 40,
    alignItems: 'center',
  },
  emptyStateText: {
    fontSize: 16,
    color: Colors.gray400,
  },
});
