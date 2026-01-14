import { Stack } from 'expo-router';
import { Circle, Bookmark, Trophy } from 'lucide-react-native';
import React, { useState } from 'react';
import {
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import Colors from '@/constants/colors';
import type { SportsMatch } from '@/types';

export default function SportsScreen() {
  const [selectedSport, setSelectedSport] = useState<string>('all');
  const [betSlipVisible, setBetSlipVisible] = useState(false);
  const [selectedBet, setSelectedBet] = useState<{
    match: SportsMatch;
    type: 'home' | 'draw' | 'away';
    odds: number;
  } | null>(null);
  const [betAmount, setBetAmount] = useState<string>('');

  const sports = [
    { id: 'all', name: 'All', icon: Trophy },
    { id: 'football', name: 'Football', icon: Bookmark },
    { id: 'basketball', name: 'Basketball', icon: Circle },
    { id: 'tennis', name: 'Tennis', icon: Circle },
  ];

  const matches: SportsMatch[] = [
    {
      id: '1',
      sport: 'football',
      league: 'Premier League',
      homeTeam: 'Manchester United',
      awayTeam: 'Liverpool',
      startTime: new Date(Date.now() + 3600000),
      status: 'live',
      homeOdds: 2.45,
      drawOdds: 3.2,
      awayOdds: 2.8,
      homeScore: 1,
      awayScore: 1,
      liveMinute: "67'",
    },
    {
      id: '2',
      sport: 'football',
      league: 'La Liga',
      homeTeam: 'Real Madrid',
      awayTeam: 'Barcelona',
      startTime: new Date(Date.now() + 7200000),
      status: 'upcoming',
      homeOdds: 2.1,
      drawOdds: 3.4,
      awayOdds: 3.5,
    },
    {
      id: '3',
      sport: 'basketball',
      league: 'NBA',
      homeTeam: 'Lakers',
      awayTeam: 'Warriors',
      startTime: new Date(Date.now() + 10800000),
      status: 'upcoming',
      homeOdds: 1.95,
      awayOdds: 1.85,
    },
    {
      id: '4',
      sport: 'football',
      league: 'Champions League',
      homeTeam: 'Bayern Munich',
      awayTeam: 'Paris SG',
      startTime: new Date(Date.now() + 14400000),
      status: 'upcoming',
      homeOdds: 2.2,
      drawOdds: 3.1,
      awayOdds: 3.3,
    },
    {
      id: '5',
      sport: 'tennis',
      league: 'ATP Masters',
      homeTeam: 'Djokovic',
      awayTeam: 'Alcaraz',
      startTime: new Date(Date.now() + 18000000),
      status: 'upcoming',
      homeOdds: 1.75,
      awayOdds: 2.05,
    },
  ];

  const filteredMatches =
    selectedSport === 'all' ? matches : matches.filter((m) => m.sport === selectedSport);

  const handlePlaceBet = (
    match: SportsMatch,
    type: 'home' | 'draw' | 'away',
    odds: number
  ) => {
    console.log('Placing bet:', { match, type, odds });
    setSelectedBet({ match, type, odds });
    setBetSlipVisible(true);
  };

  const confirmBet = () => {
    if (!selectedBet || !betAmount) return;

    const amount = parseFloat(betAmount);
    const potentialWin = amount * selectedBet.odds;

    console.log('Bet placed:', {
      matchId: selectedBet.match.id,
      type: selectedBet.type,
      amount,
      odds: selectedBet.odds,
      potentialWin,
    });

    setBetSlipVisible(false);
    setBetAmount('');
    setSelectedBet(null);
  };

  const formatTime = (date: Date) => {
    const hours = date.getHours().toString().padStart(2, '0');
    const minutes = date.getMinutes().toString().padStart(2, '0');
    return `${hours}:${minutes}`;
  };

  return (
    <View style={styles.background}>
      <Stack.Screen
        options={{
          title: 'Sports Betting',
          headerStyle: {
            backgroundColor: Colors.primary,
          },
          headerTintColor: Colors.white,
          headerShadowVisible: false,
        }}
      />
      <SafeAreaView style={styles.safeArea} edges={['bottom']}>
        <View style={styles.container}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.sportsNav}
            contentContainerStyle={styles.sportsNavContent}
          >
            {sports.map((sport) => {
              const Icon = sport.icon;
              const isSelected = selectedSport === sport.id;
              return (
                <TouchableOpacity
                  key={sport.id}
                  style={[styles.sportChip, isSelected && styles.sportChipActive]}
                  onPress={() => setSelectedSport(sport.id)}
                  activeOpacity={0.8}
                >
                  <Icon
                    color={isSelected ? Colors.primary : Colors.gray300}
                    size={18}
                    strokeWidth={2}
                  />
                  <Text style={[styles.sportChipText, isSelected && styles.sportChipTextActive]}>
                    {sport.name}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>

          <ScrollView
            style={styles.matchesContainer}
            contentContainerStyle={styles.matchesContent}
            showsVerticalScrollIndicator={false}
          >
            {filteredMatches.map((match) => (
              <View key={match.id} style={styles.matchCard}>
                <View style={styles.matchHeader}>
                  <View style={styles.leagueContainer}>
                    <Text style={styles.leagueText}>{match.league}</Text>
                    {match.status === 'live' && (
                      <View style={styles.liveBadge}>
                        <View style={styles.liveDot} />
                        <Text style={styles.liveText}>LIVE</Text>
                      </View>
                    )}
                  </View>
                  {match.status === 'upcoming' && (
                    <Text style={styles.matchTime}>{formatTime(match.startTime)}</Text>
                  )}
                  {match.status === 'live' && match.liveMinute && (
                    <Text style={styles.liveMinute}>{match.liveMinute}</Text>
                  )}
                </View>

                <View style={styles.teamsContainer}>
                  <View style={styles.teamRow}>
                    <Text style={styles.teamName}>{match.homeTeam}</Text>
                    {match.homeScore !== undefined && (
                      <Text style={styles.teamScore}>{match.homeScore}</Text>
                    )}
                  </View>
                  <View style={styles.teamRow}>
                    <Text style={styles.teamName}>{match.awayTeam}</Text>
                    {match.awayScore !== undefined && (
                      <Text style={styles.teamScore}>{match.awayScore}</Text>
                    )}
                  </View>
                </View>

                <View style={styles.oddsContainer}>
                  <TouchableOpacity
                    style={styles.oddButton}
                    onPress={() => handlePlaceBet(match, 'home', match.homeOdds)}
                    activeOpacity={0.8}
                  >
                    <Text style={styles.oddLabel}>1</Text>
                    <Text style={styles.oddValue}>{match.homeOdds.toFixed(2)}</Text>
                  </TouchableOpacity>

                  {match.drawOdds && (
                    <TouchableOpacity
                      style={styles.oddButton}
                      onPress={() => handlePlaceBet(match, 'draw', match.drawOdds!)}
                      activeOpacity={0.8}
                    >
                      <Text style={styles.oddLabel}>X</Text>
                      <Text style={styles.oddValue}>{match.drawOdds.toFixed(2)}</Text>
                    </TouchableOpacity>
                  )}

                  <TouchableOpacity
                    style={styles.oddButton}
                    onPress={() => handlePlaceBet(match, 'away', match.awayOdds)}
                    activeOpacity={0.8}
                  >
                    <Text style={styles.oddLabel}>2</Text>
                    <Text style={styles.oddValue}>{match.awayOdds.toFixed(2)}</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))}
          </ScrollView>
        </View>
      </SafeAreaView>

      <Modal
        visible={betSlipVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setBetSlipVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.betSlipContainer}>
            <View style={styles.betSlipHeader}>
              <Text style={styles.betSlipTitle}>Place Bet</Text>
              <TouchableOpacity
                onPress={() => setBetSlipVisible(false)}
                hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
              >
                <Text style={styles.closeButton}>✕</Text>
              </TouchableOpacity>
            </View>

            {selectedBet && (
              <>
                <View style={styles.betSlipInfo}>
                  <Text style={styles.betSlipMatch}>
                    {selectedBet.match.homeTeam} vs {selectedBet.match.awayTeam}
                  </Text>
                  <Text style={styles.betSlipSelection}>
                    {selectedBet.type === 'home'
                      ? selectedBet.match.homeTeam
                      : selectedBet.type === 'away'
                        ? selectedBet.match.awayTeam
                        : 'Draw'}
                  </Text>
                  <Text style={styles.betSlipOdds}>Odds: {selectedBet.odds.toFixed(2)}</Text>
                </View>

                <View style={styles.betAmountSection}>
                  <Text style={styles.betAmountLabel}>Bet Amount</Text>
                  <View style={styles.betAmountInputContainer}>
                    <Text style={styles.currencySymbol}>$</Text>
                    <TextInput
                      style={styles.betAmountInput}
                      value={betAmount}
                      onChangeText={setBetAmount}
                      keyboardType="decimal-pad"
                      placeholder="0.00"
                      placeholderTextColor={Colors.gray500}
                    />
                  </View>

                  <View style={styles.quickAmounts}>
                    {[10, 25, 50, 100].map((amount) => (
                      <TouchableOpacity
                        key={amount}
                        style={styles.quickAmountButton}
                        onPress={() => setBetAmount(amount.toString())}
                        activeOpacity={0.8}
                      >
                        <Text style={styles.quickAmountText}>${amount}</Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                </View>

                {betAmount && parseFloat(betAmount) > 0 && (
                  <View style={styles.potentialWinContainer}>
                    <Text style={styles.potentialWinLabel}>Potential Win</Text>
                    <Text style={styles.potentialWinAmount}>
                      ${(parseFloat(betAmount) * selectedBet.odds).toFixed(2)}
                    </Text>
                  </View>
                )}

                <TouchableOpacity
                  style={[
                    styles.confirmButton,
                    (!betAmount || parseFloat(betAmount) <= 0) && styles.confirmButtonDisabled,
                  ]}
                  onPress={confirmBet}
                  disabled={!betAmount || parseFloat(betAmount) <= 0}
                  activeOpacity={0.8}
                >
                  <Text style={styles.confirmButtonText}>Place Bet</Text>
                </TouchableOpacity>
              </>
            )}
          </View>
        </View>
      </Modal>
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
  sportsNav: {
    borderBottomWidth: 1,
    borderBottomColor: Colors.primaryLight,
  },
  sportsNavContent: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    gap: 12,
  },
  sportChip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: Colors.primaryLight,
    gap: 8,
  },
  sportChipActive: {
    backgroundColor: Colors.accent,
  },
  sportChipText: {
    fontSize: 14,
    fontWeight: '600' as const,
    color: Colors.gray300,
  },
  sportChipTextActive: {
    color: Colors.primary,
  },
  matchesContainer: {
    flex: 1,
  },
  matchesContent: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 24,
  },
  matchCard: {
    backgroundColor: Colors.primaryLight,
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: Colors.primaryLight,
  },
  matchHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  leagueContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  leagueText: {
    fontSize: 12,
    fontWeight: '600' as const,
    color: Colors.gray400,
    textTransform: 'uppercase',
  },
  liveBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.error + '22',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    gap: 4,
  },
  liveDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: Colors.error,
  },
  liveText: {
    fontSize: 10,
    fontWeight: '700' as const,
    color: Colors.error,
  },
  matchTime: {
    fontSize: 14,
    fontWeight: '600' as const,
    color: Colors.gray300,
  },
  liveMinute: {
    fontSize: 14,
    fontWeight: '700' as const,
    color: Colors.error,
  },
  teamsContainer: {
    marginBottom: 16,
    gap: 8,
  },
  teamRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  teamName: {
    fontSize: 16,
    fontWeight: '600' as const,
    color: Colors.white,
  },
  teamScore: {
    fontSize: 20,
    fontWeight: '700' as const,
    color: Colors.accent,
  },
  oddsContainer: {
    flexDirection: 'row',
    gap: 8,
  },
  oddButton: {
    flex: 1,
    backgroundColor: Colors.primary,
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.accent + '33',
  },
  oddLabel: {
    fontSize: 12,
    fontWeight: '600' as const,
    color: Colors.gray400,
    marginBottom: 4,
  },
  oddValue: {
    fontSize: 18,
    fontWeight: '700' as const,
    color: Colors.accent,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.7)',
    justifyContent: 'flex-end',
  },
  betSlipContainer: {
    backgroundColor: Colors.primary,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 24,
    paddingBottom: 40,
  },
  betSlipHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  betSlipTitle: {
    fontSize: 24,
    fontWeight: '700' as const,
    color: Colors.white,
  },
  closeButton: {
    fontSize: 28,
    color: Colors.gray400,
  },
  betSlipInfo: {
    backgroundColor: Colors.primaryLight,
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
  },
  betSlipMatch: {
    fontSize: 16,
    fontWeight: '600' as const,
    color: Colors.white,
    marginBottom: 8,
  },
  betSlipSelection: {
    fontSize: 20,
    fontWeight: '700' as const,
    color: Colors.accent,
    marginBottom: 4,
  },
  betSlipOdds: {
    fontSize: 14,
    color: Colors.gray300,
  },
  betAmountSection: {
    marginBottom: 20,
  },
  betAmountLabel: {
    fontSize: 14,
    fontWeight: '600' as const,
    color: Colors.gray300,
    marginBottom: 8,
  },
  betAmountInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.primaryLight,
    borderRadius: 12,
    paddingHorizontal: 16,
    borderWidth: 2,
    borderColor: Colors.accent + '33',
    marginBottom: 12,
  },
  currencySymbol: {
    fontSize: 24,
    fontWeight: '700' as const,
    color: Colors.gray400,
    marginRight: 8,
  },
  betAmountInput: {
    flex: 1,
    fontSize: 24,
    fontWeight: '700' as const,
    color: Colors.white,
    paddingVertical: 16,
  },
  quickAmounts: {
    flexDirection: 'row',
    gap: 8,
  },
  quickAmountButton: {
    flex: 1,
    backgroundColor: Colors.primaryLight,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.accent + '33',
  },
  quickAmountText: {
    fontSize: 14,
    fontWeight: '700' as const,
    color: Colors.accent,
  },
  potentialWinContainer: {
    backgroundColor: Colors.success + '22',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
    borderWidth: 1,
    borderColor: Colors.success,
  },
  potentialWinLabel: {
    fontSize: 14,
    fontWeight: '600' as const,
    color: Colors.success,
  },
  potentialWinAmount: {
    fontSize: 24,
    fontWeight: '700' as const,
    color: Colors.success,
  },
  confirmButton: {
    backgroundColor: Colors.accent,
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
  },
  confirmButtonDisabled: {
    opacity: 0.5,
  },
  confirmButtonText: {
    fontSize: 18,
    fontWeight: '700' as const,
    color: Colors.primary,
  },
});
