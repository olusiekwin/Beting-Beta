import { ArrowDownToLine, ArrowUpFromLine, Clock } from 'lucide-react-native';
import React from 'react';
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import Colors from '@/constants/colors';
import { useAuth } from '@/contexts/AuthContext';

interface TransactionItem {
  id: string;
  type: 'deposit' | 'withdraw' | 'bet' | 'win';
  amount: number;
  status: 'completed' | 'pending' | 'failed';
  timestamp: Date;
  description: string;
}

export default function WalletScreen() {
  const { user } = useAuth();

  const transactions: TransactionItem[] = [
    {
      id: '1',
      type: 'deposit',
      amount: 500,
      status: 'completed',
      timestamp: new Date(Date.now() - 3600000),
      description: 'Deposit via Card',
    },
    {
      id: '2',
      type: 'bet',
      amount: -50,
      status: 'completed',
      timestamp: new Date(Date.now() - 7200000),
      description: 'Aviator Bet',
    },
    {
      id: '3',
      type: 'win',
      amount: 125,
      status: 'completed',
      timestamp: new Date(Date.now() - 7300000),
      description: 'Aviator Win - 2.5x',
    },
    {
      id: '4',
      type: 'withdraw',
      amount: -200,
      status: 'pending',
      timestamp: new Date(Date.now() - 86400000),
      description: 'Withdraw to Bank',
    },
  ];

  const handleDeposit = () => {
    Alert.alert(
      'Deposit Funds',
      'Choose your deposit method:',
      [
        { text: 'Credit Card', onPress: () => console.log('Credit Card selected') },
        { text: 'Bank Transfer', onPress: () => console.log('Bank Transfer selected') },
        { text: 'Crypto', onPress: () => console.log('Crypto selected') },
        { text: 'Cancel', style: 'cancel' },
      ],
    );
  };

  const handleWithdraw = () => {
    Alert.alert(
      'Withdraw Funds',
      'Choose your withdrawal method:',
      [
        { text: 'Bank Transfer', onPress: () => console.log('Bank Transfer selected') },
        { text: 'Crypto', onPress: () => console.log('Crypto selected') },
        { text: 'Cancel', style: 'cancel' },
      ],
    );
  };

  const formatTime = (date: Date) => {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(hours / 24);

    if (days > 0) return `${days}d ago`;
    if (hours > 0) return `${hours}h ago`;
    return 'Just now';
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return Colors.success;
      case 'pending':
        return Colors.warning;
      case 'failed':
        return Colors.error;
      default:
        return Colors.gray400;
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'deposit':
        return '↓';
      case 'withdraw':
        return '↑';
      case 'bet':
        return '→';
      case 'win':
        return '✓';
      default:
        return '•';
    }
  };

  return (
    <View style={styles.background}>
      <SafeAreaView style={styles.safeArea} edges={['top']}>
        <View style={styles.container}>
          <View style={styles.header}>
            <Text style={styles.headerTitle}>Wallet</Text>
          </View>

          <ScrollView
            style={styles.scrollView}
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
          >
            <View style={styles.balanceCard}>
              <Text style={styles.balanceLabel}>Total Balance</Text>
              <Text style={styles.balanceAmount}>
                ${user?.balance.toLocaleString('en-US', { minimumFractionDigits: 2 })}
              </Text>
              <Text style={styles.balanceCurrency}>{user?.currency}</Text>

              <View style={styles.actionsRow}>
                <TouchableOpacity
                  style={styles.actionButton}
                  onPress={handleDeposit}
                  activeOpacity={0.8}
                >
                  <View style={styles.actionIconContainer}>
                    <ArrowDownToLine color={Colors.accent} size={24} />
                  </View>
                  <Text style={styles.actionButtonText}>Deposit</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.actionButton}
                  onPress={handleWithdraw}
                  activeOpacity={0.8}
                >
                  <View style={styles.actionIconContainer}>
                    <ArrowUpFromLine color={Colors.accent} size={24} />
                  </View>
                  <Text style={styles.actionButtonText}>Withdraw</Text>
                </TouchableOpacity>
              </View>
            </View>

            <View style={styles.section}>
              <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>Recent Transactions</Text>
                <TouchableOpacity>
                  <Text style={styles.viewAllText}>View All</Text>
                </TouchableOpacity>
              </View>

              <View style={styles.transactionsList}>
                {transactions.map((transaction) => (
                  <View key={transaction.id} style={styles.transactionItem}>
                    <View
                      style={[
                        styles.transactionIcon,
                        {
                          backgroundColor:
                            transaction.amount > 0
                              ? Colors.success + '22'
                              : Colors.error + '22',
                        },
                      ]}
                    >
                      <Text style={styles.transactionIconText}>
                        {getTypeIcon(transaction.type)}
                      </Text>
                    </View>

                    <View style={styles.transactionInfo}>
                      <Text style={styles.transactionDescription}>
                        {transaction.description}
                      </Text>
                      <View style={styles.transactionMeta}>
                        <Clock color={Colors.gray400} size={12} />
                        <Text style={styles.transactionTime}>
                          {formatTime(transaction.timestamp)}
                        </Text>
                        <View
                          style={[
                            styles.statusBadge,
                            { backgroundColor: getStatusColor(transaction.status) + '22' },
                          ]}
                        >
                          <Text
                            style={[
                              styles.statusText,
                              { color: getStatusColor(transaction.status) },
                            ]}
                          >
                            {transaction.status}
                          </Text>
                        </View>
                      </View>
                    </View>

                    <Text
                      style={[
                        styles.transactionAmount,
                        {
                          color:
                            transaction.amount > 0 ? Colors.success : Colors.white,
                        },
                      ]}
                    >
                      {transaction.amount > 0 ? '+' : ''}$
                      {Math.abs(transaction.amount).toFixed(2)}
                    </Text>
                  </View>
                ))}
              </View>
            </View>

            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Payment Methods</Text>
              <View style={styles.paymentMethodsList}>
                <View style={styles.paymentMethodItem}>
                  <View style={styles.paymentMethodIcon}>
                    <Text style={styles.paymentMethodIconText}>💳</Text>
                  </View>
                  <View style={styles.paymentMethodInfo}>
                    <Text style={styles.paymentMethodName}>Credit Card</Text>
                    <Text style={styles.paymentMethodDescription}>•••• 4242</Text>
                  </View>
                  <View style={styles.primaryBadge}>
                    <Text style={styles.primaryBadgeText}>Primary</Text>
                  </View>
                </View>

                <TouchableOpacity style={styles.addPaymentButton} activeOpacity={0.7}>
                  <Text style={styles.addPaymentButtonText}>+ Add Payment Method</Text>
                </TouchableOpacity>
              </View>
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
  balanceCard: {
    backgroundColor: Colors.accent,
    borderRadius: 16,
    padding: 24,
    marginBottom: 32,
  },
  balanceLabel: {
    fontSize: 14,
    fontWeight: '600' as const,
    color: Colors.primary,
    marginBottom: 8,
  },
  balanceAmount: {
    fontSize: 40,
    fontWeight: '700' as const,
    color: Colors.primary,
    marginBottom: 4,
  },
  balanceCurrency: {
    fontSize: 14,
    color: Colors.primaryDark,
    marginBottom: 24,
  },
  actionsRow: {
    flexDirection: 'row',
    gap: 12,
  },
  actionButton: {
    flex: 1,
    backgroundColor: Colors.primary,
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
  },
  actionIconContainer: {
    marginBottom: 8,
  },
  actionButtonText: {
    fontSize: 14,
    fontWeight: '700' as const,
    color: Colors.accent,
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
  transactionsList: {
    gap: 12,
  },
  transactionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.primaryLight,
    borderRadius: 12,
    padding: 16,
  },
  transactionIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  transactionIconText: {
    fontSize: 20,
  },
  transactionInfo: {
    flex: 1,
  },
  transactionDescription: {
    fontSize: 16,
    fontWeight: '600' as const,
    color: Colors.white,
    marginBottom: 4,
  },
  transactionMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  transactionTime: {
    fontSize: 12,
    color: Colors.gray400,
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
  },
  statusText: {
    fontSize: 10,
    fontWeight: '600' as const,
    textTransform: 'capitalize',
  },
  transactionAmount: {
    fontSize: 16,
    fontWeight: '700' as const,
    marginLeft: 12,
  },
  paymentMethodsList: {
    gap: 12,
  },
  paymentMethodItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.primaryLight,
    borderRadius: 12,
    padding: 16,
  },
  paymentMethodIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  paymentMethodIconText: {
    fontSize: 20,
  },
  paymentMethodInfo: {
    flex: 1,
  },
  paymentMethodName: {
    fontSize: 16,
    fontWeight: '600' as const,
    color: Colors.white,
    marginBottom: 2,
  },
  paymentMethodDescription: {
    fontSize: 14,
    color: Colors.gray400,
  },
  primaryBadge: {
    backgroundColor: Colors.accent + '33',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
  },
  primaryBadgeText: {
    fontSize: 12,
    fontWeight: '600' as const,
    color: Colors.accent,
  },
  addPaymentButton: {
    backgroundColor: Colors.primaryLight,
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: Colors.accent + '44',
    borderStyle: 'dashed',
  },
  addPaymentButtonText: {
    fontSize: 16,
    fontWeight: '600' as const,
    color: Colors.accent,
  },
});
