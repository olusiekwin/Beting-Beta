import { Plane } from 'lucide-react-native';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Animated,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import Colors from '@/constants/colors';
import { useAuth } from '@/contexts/AuthContext';
import { GameRound, LiveBet } from '@/types';

type GamePhase = 'waiting' | 'flying' | 'crashed';

export default function AviatorScreen() {
  const { user, updateBalance } = useAuth();
  const [gamePhase, setGamePhase] = useState<GamePhase>('waiting');
  const [multiplier, setMultiplier] = useState(1.0);
  const [countdown, setCountdown] = useState(5);
  const [betAmount, setBetAmount] = useState('10');
  const [hasBet, setHasBet] = useState(false);
  const [canCashOut, setCanCashOut] = useState(false);
  const [currentWin, setCurrentWin] = useState(0);
  const [history, setHistory] = useState<GameRound[]>([
    { id: '1', multiplier: 2.45, timestamp: new Date() },
    { id: '2', multiplier: 1.23, timestamp: new Date() },
    { id: '3', multiplier: 5.67, timestamp: new Date() },
    { id: '4', multiplier: 1.89, timestamp: new Date() },
    { id: '5', multiplier: 3.21, timestamp: new Date() },
  ]);
  const [liveBets] = useState<LiveBet[]>([
    { id: '1', username: 'Player1', betAmount: 50, cashedOut: false },
    { id: '2', username: 'Player2', betAmount: 100, cashedOut: false },
    { id: '3', username: 'Player3', betAmount: 25, cashedOut: false },
  ]);

  const planePosition = useRef(new Animated.ValueXY({ x: 20, y: 200 })).current;
  const planeOpacity = useRef(new Animated.Value(1)).current;

  const startFlight = useCallback(() => {
    console.log('Starting flight animation');
    setCanCashOut(true);
    planePosition.setValue({ x: 20, y: 200 });
    planeOpacity.setValue(1);

    Animated.parallel([
      Animated.timing(planePosition.x, {
        toValue: 300,
        duration: 8000,
        useNativeDriver: false,
      }),
      Animated.timing(planePosition.y, {
        toValue: 20,
        duration: 8000,
        useNativeDriver: false,
      }),
    ]).start();
  }, [planePosition, planeOpacity]);

  const handleCrash = useCallback((finalMultiplier: number) => {
    console.log('Crash at multiplier:', finalMultiplier);
    setGamePhase('crashed');
    setCanCashOut(false);

    Animated.timing(planeOpacity, {
      toValue: 0,
      duration: 500,
      useNativeDriver: false,
    }).start();

    if (hasBet) {
      console.log('Player lost bet');
      setHasBet(false);
    }

    setHistory((prev) => [
      { id: Date.now().toString(), multiplier: finalMultiplier, timestamp: new Date() },
      ...prev.slice(0, 9),
    ]);

    setTimeout(() => {
      setGamePhase('waiting');
      setCountdown(5);
      setMultiplier(1.0);
      planeOpacity.setValue(1);
    }, 2000);
  }, [hasBet, planeOpacity]);

  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;

    if (gamePhase === 'waiting') {
      interval = setInterval(() => {
        setCountdown((prev) => {
          if (prev <= 1) {
            setGamePhase('flying');
            setMultiplier(1.0);
            startFlight();
            return 5;
          }
          return prev - 1;
        });
      }, 1000);
    } else if (gamePhase === 'flying') {
      interval = setInterval(() => {
        setMultiplier((prev) => {
          const newMultiplier = prev + 0.01;
          const crashChance = Math.random();

          if (crashChance < 0.005 * newMultiplier || newMultiplier > 10) {
            handleCrash(newMultiplier);
            return newMultiplier;
          }

          if (hasBet && canCashOut) {
            setCurrentWin(parseFloat(betAmount) * newMultiplier);
          }

          return newMultiplier;
        });
      }, 50);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [gamePhase, hasBet, canCashOut, betAmount, startFlight, handleCrash]);

  const placeBet = () => {
    const amount = parseFloat(betAmount);
    if (!user || amount > user.balance || amount <= 0) return;

    console.log('Placing bet:', amount);
    setHasBet(true);
    updateBalance(user.balance - amount);
  };

  const cashOut = () => {
    if (!canCashOut || !hasBet || !user) return;

    const winAmount = parseFloat(betAmount) * multiplier;
    console.log('Cashing out:', winAmount);
    updateBalance(user.balance + winAmount);
    setHasBet(false);
    setCanCashOut(false);
    setCurrentWin(0);
  };

  const betPresets = [10, 25, 50, 100];

  return (
    <View style={styles.background}>
      <SafeAreaView style={styles.safeArea} edges={['bottom']}>
        <View style={styles.container}>
          <View style={styles.gameArea}>
            <View style={styles.chartContainer}>
              <Animated.View
                style={[
                  styles.planeContainer,
                  {
                    left: planePosition.x,
                    top: planePosition.y,
                    opacity: planeOpacity,
                  },
                ]}
              >
                <Plane color={Colors.accent} size={32} strokeWidth={2.5} />
              </Animated.View>

              <View style={styles.multiplierDisplay}>
                {gamePhase === 'waiting' ? (
                  <View>
                    <Text style={styles.countdownText}>Starting in</Text>
                    <Text style={styles.countdownNumber}>{countdown}</Text>
                  </View>
                ) : gamePhase === 'crashed' ? (
                  <View>
                    <Text style={styles.crashedText}>FLEW AWAY!</Text>
                    <Text style={styles.crashedMultiplier}>{multiplier.toFixed(2)}x</Text>
                  </View>
                ) : (
                  <Text style={styles.multiplierText}>{multiplier.toFixed(2)}x</Text>
                )}
              </View>
            </View>

            <View style={styles.historyBar}>
              <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                {history.map((round) => (
                  <View
                    key={round.id}
                    style={[
                      styles.historyItem,
                      round.multiplier >= 2
                        ? styles.historyItemWin
                        : styles.historyItemLoss,
                    ]}
                  >
                    <Text
                      style={[
                        styles.historyItemText,
                        round.multiplier >= 2
                          ? styles.historyItemTextWin
                          : styles.historyItemTextLoss,
                      ]}
                    >
                      {round.multiplier.toFixed(2)}x
                    </Text>
                  </View>
                ))}
              </ScrollView>
            </View>
          </View>

          <View style={styles.controlPanel}>
            <View style={styles.betSection}>
              <Text style={styles.sectionLabel}>Bet Amount</Text>
              <View style={styles.betInputContainer}>
                <Text style={styles.currencySymbol}>$</Text>
                <TextInput
                  style={styles.betInput}
                  value={betAmount}
                  onChangeText={setBetAmount}
                  keyboardType="decimal-pad"
                  editable={!hasBet && gamePhase === 'waiting'}
                />
              </View>
              <View style={styles.presetsContainer}>
                {betPresets.map((preset) => (
                  <TouchableOpacity
                    key={preset}
                    style={styles.presetButton}
                    onPress={() => setBetAmount(preset.toString())}
                    disabled={hasBet || gamePhase !== 'waiting'}
                    activeOpacity={0.7}
                  >
                    <Text style={styles.presetButtonText}>${preset}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            {hasBet && canCashOut && gamePhase === 'flying' && (
              <View style={styles.winDisplay}>
                <Text style={styles.winLabel}>Potential Win</Text>
                <Text style={styles.winAmount}>${currentWin.toFixed(2)}</Text>
              </View>
            )}

            {!hasBet ? (
              <TouchableOpacity
                style={[
                  styles.actionButton,
                  gamePhase !== 'waiting' && styles.actionButtonDisabled,
                ]}
                onPress={placeBet}
                disabled={gamePhase !== 'waiting'}
                activeOpacity={0.8}
              >
                <Text style={styles.actionButtonText}>Place Bet</Text>
              </TouchableOpacity>
            ) : (
              <TouchableOpacity
                style={[
                  styles.actionButton,
                  styles.cashOutButton,
                  !canCashOut && styles.actionButtonDisabled,
                ]}
                onPress={cashOut}
                disabled={!canCashOut}
                activeOpacity={0.8}
              >
                <Text style={styles.actionButtonText}>Cash Out</Text>
              </TouchableOpacity>
            )}

            <View style={styles.liveBetsSection}>
              <Text style={styles.liveBetsTitle}>Live Bets</Text>
              <ScrollView style={styles.liveBetsList}>
                {liveBets.map((bet) => (
                  <View key={bet.id} style={styles.liveBetItem}>
                    <Text style={styles.liveBetUser}>{bet.username}</Text>
                    <Text style={styles.liveBetAmount}>${bet.betAmount}</Text>
                    {bet.multiplier && (
                      <Text style={styles.liveBetMultiplier}>
                        {bet.multiplier.toFixed(2)}x
                      </Text>
                    )}
                  </View>
                ))}
              </ScrollView>
            </View>
          </View>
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
  gameArea: {
    flex: 1,
  },
  chartContainer: {
    flex: 1,
    backgroundColor: Colors.primaryDark,
    margin: 16,
    borderRadius: 16,
    position: 'relative',
    overflow: 'hidden',
  },
  planeContainer: {
    position: 'absolute',
    zIndex: 10,
  },
  multiplierDisplay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
  },
  multiplierText: {
    fontSize: 72,
    fontWeight: '700' as const,
    color: Colors.accent,
  },
  countdownText: {
    fontSize: 20,
    color: Colors.gray300,
    textAlign: 'center',
    marginBottom: 8,
  },
  countdownNumber: {
    fontSize: 64,
    fontWeight: '700' as const,
    color: Colors.white,
    textAlign: 'center',
  },
  crashedText: {
    fontSize: 32,
    fontWeight: '700' as const,
    color: Colors.error,
    textAlign: 'center',
    marginBottom: 8,
  },
  crashedMultiplier: {
    fontSize: 48,
    fontWeight: '700' as const,
    color: Colors.white,
    textAlign: 'center',
  },
  historyBar: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  historyItem: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
    marginRight: 8,
  },
  historyItemWin: {
    backgroundColor: Colors.success + '33',
  },
  historyItemLoss: {
    backgroundColor: Colors.error + '33',
  },
  historyItemText: {
    fontSize: 14,
    fontWeight: '700' as const,
  },
  historyItemTextWin: {
    color: Colors.success,
  },
  historyItemTextLoss: {
    color: Colors.error,
  },
  controlPanel: {
    backgroundColor: Colors.primaryLight,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 20,
  },
  betSection: {
    marginBottom: 16,
  },
  sectionLabel: {
    fontSize: 14,
    fontWeight: '600' as const,
    color: Colors.gray300,
    marginBottom: 12,
  },
  betInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.primary,
    borderRadius: 12,
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  currencySymbol: {
    fontSize: 24,
    fontWeight: '700' as const,
    color: Colors.accent,
    marginRight: 8,
  },
  betInput: {
    flex: 1,
    fontSize: 24,
    fontWeight: '700' as const,
    color: Colors.white,
    paddingVertical: 16,
  },
  presetsContainer: {
    flexDirection: 'row',
    gap: 8,
  },
  presetButton: {
    flex: 1,
    backgroundColor: Colors.primary,
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
  },
  presetButtonText: {
    fontSize: 14,
    fontWeight: '600' as const,
    color: Colors.white,
  },
  winDisplay: {
    backgroundColor: Colors.success + '22',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.success,
  },
  winLabel: {
    fontSize: 14,
    color: Colors.success,
    marginBottom: 4,
  },
  winAmount: {
    fontSize: 28,
    fontWeight: '700' as const,
    color: Colors.success,
  },
  actionButton: {
    backgroundColor: Colors.accent,
    borderRadius: 12,
    paddingVertical: 18,
    alignItems: 'center',
    marginBottom: 16,
  },
  cashOutButton: {
    backgroundColor: Colors.success,
  },
  actionButtonDisabled: {
    opacity: 0.5,
  },
  actionButtonText: {
    fontSize: 18,
    fontWeight: '700' as const,
    color: Colors.primary,
  },
  liveBetsSection: {
    maxHeight: 120,
  },
  liveBetsTitle: {
    fontSize: 14,
    fontWeight: '600' as const,
    color: Colors.gray300,
    marginBottom: 8,
  },
  liveBetsList: {
    maxHeight: 100,
  },
  liveBetItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: Colors.primary,
    borderRadius: 8,
    padding: 12,
    marginBottom: 6,
  },
  liveBetUser: {
    fontSize: 14,
    color: Colors.white,
    flex: 1,
  },
  liveBetAmount: {
    fontSize: 14,
    fontWeight: '600' as const,
    color: Colors.accent,
    marginRight: 12,
  },
  liveBetMultiplier: {
    fontSize: 14,
    fontWeight: '700' as const,
    color: Colors.success,
  },
});
