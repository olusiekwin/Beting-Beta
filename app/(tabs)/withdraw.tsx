import { router, Stack } from 'expo-router';
import { ArrowLeft, AlertCircle, CreditCard, DollarSign, Smartphone } from 'lucide-react-native';
import React, { useState } from 'react';
import {
  Alert,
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

type WithdrawMethod = 'mpesa' | 'card' | 'bank';

interface WithdrawOption {
  id: WithdrawMethod;
  name: string;
  icon: typeof Smartphone;
  description: string;
  minAmount: number;
  maxAmount: number;
  processingTime: string;
  fee: string;
}

export default function WithdrawScreen() {
  const { user } = useAuth();
  const [selectedMethod, setSelectedMethod] = useState<WithdrawMethod>('mpesa');
  const [amount, setAmount] = useState<string>('');
  const [phoneNumber, setPhoneNumber] = useState<string>('');
  const [accountNumber, setAccountNumber] = useState<string>('');
  const [isProcessing, setIsProcessing] = useState<boolean>(false);

  const withdrawMethods: WithdrawOption[] = [
    {
      id: 'mpesa',
      name: 'M-Pesa',
      icon: Smartphone,
      description: 'Fast withdrawal to M-Pesa',
      minAmount: 100,
      maxAmount: 150000,
      processingTime: 'Instant',
      fee: 'Free',
    },
    {
      id: 'bank',
      name: 'Bank Transfer',
      icon: DollarSign,
      description: 'Direct to your bank account',
      minAmount: 500,
      maxAmount: 1000000,
      processingTime: '1-3 business days',
      fee: 'KES 50',
    },
    {
      id: 'card',
      name: 'Card Withdrawal',
      icon: CreditCard,
      description: 'Withdraw to your card',
      minAmount: 500,
      maxAmount: 500000,
      processingTime: '3-5 business days',
      fee: '2%',
    },
  ];

  const quickAmounts = [500, 1000, 2000, 5000, 10000];

  const selectedWithdrawMethod = withdrawMethods.find((m) => m.id === selectedMethod);

  const calculateFee = (withdrawAmount: number): number => {
    if (!selectedWithdrawMethod) return 0;
    if (selectedWithdrawMethod.fee === 'Free') return 0;
    if (selectedWithdrawMethod.fee.includes('%')) {
      const percentage = parseFloat(selectedWithdrawMethod.fee);
      return (withdrawAmount * percentage) / 100;
    }
    return parseFloat(selectedWithdrawMethod.fee.replace('KES ', ''));
  };

  const handleWithdraw = () => {
    const withdrawAmount = parseFloat(amount);

    if (!amount || isNaN(withdrawAmount) || withdrawAmount <= 0) {
      Alert.alert('Invalid Amount', 'Please enter a valid withdrawal amount');
      return;
    }

    if (!selectedWithdrawMethod) return;

    if (withdrawAmount < selectedWithdrawMethod.minAmount) {
      Alert.alert(
        'Amount Too Low',
        `Minimum withdrawal for ${selectedWithdrawMethod.name} is KES ${selectedWithdrawMethod.minAmount}`,
      );
      return;
    }

    if (withdrawAmount > selectedWithdrawMethod.maxAmount) {
      Alert.alert(
        'Amount Too High',
        `Maximum withdrawal for ${selectedWithdrawMethod.name} is KES ${selectedWithdrawMethod.maxAmount.toLocaleString()}`,
      );
      return;
    }

    const fee = calculateFee(withdrawAmount);
    const totalDeduction = withdrawAmount + fee;

    if (totalDeduction > (user?.balance || 0)) {
      Alert.alert('Insufficient Balance', 'You do not have enough balance for this withdrawal');
      return;
    }

    if (selectedMethod === 'mpesa' && !phoneNumber) {
      Alert.alert('Phone Number Required', 'Please enter your M-Pesa phone number');
      return;
    }

    if (selectedMethod === 'bank' && !accountNumber) {
      Alert.alert('Account Number Required', 'Please enter your bank account number');
      return;
    }

    setIsProcessing(true);

    setTimeout(() => {
      setIsProcessing(false);
      Alert.alert(
        'Withdrawal Initiated',
        `Your withdrawal of KES ${withdrawAmount.toFixed(2)} has been initiated. ${fee > 0 ? `Fee: KES ${fee.toFixed(2)}` : ''}\n\nProcessing time: ${selectedWithdrawMethod.processingTime}`,
        [
          {
            text: 'OK',
            onPress: () => router.back(),
          },
        ],
      );
    }, 2000);
  };

  const withdrawAmount = parseFloat(amount) || 0;
  const fee = calculateFee(withdrawAmount);
  const totalDeduction = withdrawAmount + fee;

  return (
    <View style={styles.background}>
      <Stack.Screen
        options={{
          headerShown: true,
          headerStyle: { backgroundColor: Colors.primary },
          headerTintColor: Colors.white,
          headerTitle: 'Withdraw Funds',
          headerLeft: () => (
            <TouchableOpacity onPress={() => router.back()} style={styles.headerButton}>
              <ArrowLeft color={Colors.white} size={24} />
            </TouchableOpacity>
          ),
        }}
      />
      <SafeAreaView style={styles.safeArea} edges={['bottom']}>
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.balanceCard}>
            <Text style={styles.balanceLabel}>Available Balance</Text>
            <Text style={styles.balanceAmount}>
              KES {user?.balance.toLocaleString('en-US', { minimumFractionDigits: 2 })}
            </Text>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Select Withdrawal Method</Text>
            <View style={styles.withdrawMethodsList}>
              {withdrawMethods.map((method) => (
                <TouchableOpacity
                  key={method.id}
                  style={[
                    styles.withdrawMethodCard,
                    selectedMethod === method.id && styles.withdrawMethodCardActive,
                  ]}
                  onPress={() => setSelectedMethod(method.id)}
                  activeOpacity={0.7}
                >
                  <View
                    style={[
                      styles.methodIconContainer,
                      selectedMethod === method.id && styles.methodIconContainerActive,
                    ]}
                  >
                    <method.icon
                      color={selectedMethod === method.id ? Colors.primary : Colors.accent}
                      size={24}
                    />
                  </View>
                  <View style={styles.methodInfo}>
                    <Text style={styles.methodName}>{method.name}</Text>
                    <Text style={styles.methodDescription}>{method.description}</Text>
                    <View style={styles.methodDetails}>
                      <Text style={styles.methodDetailText}>
                        Fee: {method.fee} • {method.processingTime}
                      </Text>
                    </View>
                  </View>
                  <View
                    style={[
                      styles.radioOuter,
                      selectedMethod === method.id && styles.radioOuterActive,
                    ]}
                  >
                    {selectedMethod === method.id && <View style={styles.radioInner} />}
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Enter Amount</Text>
            <View style={styles.amountInputContainer}>
              <Text style={styles.currencySymbol}>KES</Text>
              <TextInput
                style={styles.amountInput}
                placeholder="0.00"
                placeholderTextColor={Colors.gray500}
                keyboardType="numeric"
                value={amount}
                onChangeText={setAmount}
              />
            </View>

            <View style={styles.quickAmountsContainer}>
              {quickAmounts.map((quickAmount) => (
                <TouchableOpacity
                  key={quickAmount}
                  style={styles.quickAmountButton}
                  onPress={() => setAmount(quickAmount.toString())}
                  activeOpacity={0.7}
                >
                  <Text style={styles.quickAmountText}>
                    {quickAmount >= 1000
                      ? `${quickAmount / 1000}K`
                      : quickAmount.toString()}
                  </Text>
                </TouchableOpacity>
              ))}
              <TouchableOpacity
                style={styles.quickAmountButton}
                onPress={() => setAmount(user?.balance.toString() || '')}
                activeOpacity={0.7}
              >
                <Text style={styles.quickAmountText}>All</Text>
              </TouchableOpacity>
            </View>
          </View>

          {selectedMethod === 'mpesa' && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>M-Pesa Phone Number</Text>
              <View style={styles.phoneInputContainer}>
                <Text style={styles.phonePrefix}>+254</Text>
                <TextInput
                  style={styles.phoneInput}
                  placeholder="712345678"
                  placeholderTextColor={Colors.gray500}
                  keyboardType="phone-pad"
                  value={phoneNumber}
                  onChangeText={setPhoneNumber}
                  maxLength={9}
                />
              </View>
              <Text style={styles.helperText}>
                Enter your M-Pesa registered phone number
              </Text>
            </View>
          )}

          {selectedMethod === 'bank' && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Bank Account Number</Text>
              <View style={styles.accountInputContainer}>
                <TextInput
                  style={styles.accountInput}
                  placeholder="Enter account number"
                  placeholderTextColor={Colors.gray500}
                  keyboardType="numeric"
                  value={accountNumber}
                  onChangeText={setAccountNumber}
                />
              </View>
              <Text style={styles.helperText}>
                Enter your bank account number
              </Text>
            </View>
          )}

          {withdrawAmount > 0 && (
            <View style={styles.summaryCard}>
              <Text style={styles.summaryTitle}>Withdrawal Summary</Text>
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Amount</Text>
                <Text style={styles.summaryValue}>KES {withdrawAmount.toFixed(2)}</Text>
              </View>
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Fee</Text>
                <Text style={styles.summaryValue}>
                  {fee > 0 ? `KES ${fee.toFixed(2)}` : 'Free'}
                </Text>
              </View>
              <View style={styles.summaryDivider} />
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabelTotal}>Total Deduction</Text>
                <Text style={styles.summaryValueTotal}>KES {totalDeduction.toFixed(2)}</Text>
              </View>
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Remaining Balance</Text>
                <Text style={styles.summaryValue}>
                  KES {((user?.balance || 0) - totalDeduction).toFixed(2)}
                </Text>
              </View>
            </View>
          )}

          <View style={styles.warningBox}>
            <AlertCircle color={Colors.warning} size={20} />
            <View style={styles.warningTextContainer}>
              <Text style={styles.warningTitle}>Important</Text>
              <Text style={styles.warningText}>
                • Ensure your withdrawal details are correct
              </Text>
              <Text style={styles.warningText}>
                • Withdrawals cannot be cancelled once processed
              </Text>
              <Text style={styles.warningText}>
                • Processing times may vary based on method
              </Text>
            </View>
          </View>

          <TouchableOpacity
            style={[styles.withdrawButton, isProcessing && styles.withdrawButtonDisabled]}
            onPress={handleWithdraw}
            activeOpacity={0.8}
            disabled={isProcessing}
          >
            <Text style={styles.withdrawButtonText}>
              {isProcessing ? 'Processing...' : 'Withdraw Now'}
            </Text>
          </TouchableOpacity>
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
  headerButton: {
    padding: 8,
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
    backgroundColor: Colors.primaryLight,
    borderRadius: 16,
    padding: 24,
    marginBottom: 32,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: Colors.accent + '44',
  },
  balanceLabel: {
    fontSize: 14,
    fontWeight: '600' as const,
    color: Colors.gray300,
    marginBottom: 8,
  },
  balanceAmount: {
    fontSize: 36,
    fontWeight: '700' as const,
    color: Colors.white,
  },
  section: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700' as const,
    color: Colors.white,
    marginBottom: 16,
  },
  withdrawMethodsList: {
    gap: 12,
  },
  withdrawMethodCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.primaryLight,
    borderRadius: 12,
    padding: 16,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  withdrawMethodCardActive: {
    borderColor: Colors.accent,
    backgroundColor: Colors.primaryDark,
  },
  methodIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  methodIconContainerActive: {
    backgroundColor: Colors.accent,
  },
  methodInfo: {
    flex: 1,
  },
  methodName: {
    fontSize: 16,
    fontWeight: '700' as const,
    color: Colors.white,
    marginBottom: 4,
  },
  methodDescription: {
    fontSize: 13,
    color: Colors.gray400,
    marginBottom: 4,
  },
  methodDetails: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  methodDetailText: {
    fontSize: 11,
    color: Colors.gray500,
  },
  radioOuter: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: Colors.gray500,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioOuterActive: {
    borderColor: Colors.accent,
  },
  radioInner: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: Colors.accent,
  },
  amountInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.primaryLight,
    borderRadius: 12,
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderWidth: 2,
    borderColor: Colors.accent + '44',
  },
  currencySymbol: {
    fontSize: 24,
    fontWeight: '700' as const,
    color: Colors.accent,
    marginRight: 12,
  },
  amountInput: {
    flex: 1,
    fontSize: 32,
    fontWeight: '700' as const,
    color: Colors.white,
  },
  quickAmountsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 16,
  },
  quickAmountButton: {
    backgroundColor: Colors.primaryLight,
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: Colors.accent + '44',
  },
  quickAmountText: {
    fontSize: 14,
    fontWeight: '600' as const,
    color: Colors.accent,
  },
  phoneInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.primaryLight,
    borderRadius: 12,
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderWidth: 2,
    borderColor: Colors.accent + '44',
  },
  phonePrefix: {
    fontSize: 18,
    fontWeight: '700' as const,
    color: Colors.accent,
    marginRight: 12,
  },
  phoneInput: {
    flex: 1,
    fontSize: 18,
    fontWeight: '600' as const,
    color: Colors.white,
  },
  accountInputContainer: {
    backgroundColor: Colors.primaryLight,
    borderRadius: 12,
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderWidth: 2,
    borderColor: Colors.accent + '44',
  },
  accountInput: {
    fontSize: 18,
    fontWeight: '600' as const,
    color: Colors.white,
  },
  helperText: {
    fontSize: 13,
    color: Colors.gray400,
    marginTop: 8,
  },
  summaryCard: {
    backgroundColor: Colors.primaryLight,
    borderRadius: 12,
    padding: 20,
    marginBottom: 24,
    borderWidth: 2,
    borderColor: Colors.accent + '22',
  },
  summaryTitle: {
    fontSize: 16,
    fontWeight: '700' as const,
    color: Colors.white,
    marginBottom: 16,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  summaryLabel: {
    fontSize: 14,
    color: Colors.gray400,
  },
  summaryValue: {
    fontSize: 14,
    fontWeight: '600' as const,
    color: Colors.white,
  },
  summaryDivider: {
    height: 1,
    backgroundColor: Colors.primary,
    marginVertical: 8,
  },
  summaryLabelTotal: {
    fontSize: 16,
    fontWeight: '700' as const,
    color: Colors.white,
  },
  summaryValueTotal: {
    fontSize: 18,
    fontWeight: '700' as const,
    color: Colors.accent,
  },
  warningBox: {
    flexDirection: 'row',
    backgroundColor: Colors.warning + '11',
    borderRadius: 12,
    padding: 16,
    marginBottom: 24,
    borderLeftWidth: 4,
    borderLeftColor: Colors.warning,
  },
  warningTextContainer: {
    flex: 1,
    marginLeft: 12,
  },
  warningTitle: {
    fontSize: 14,
    fontWeight: '700' as const,
    color: Colors.warning,
    marginBottom: 8,
  },
  warningText: {
    fontSize: 13,
    color: Colors.gray300,
    marginBottom: 4,
  },
  withdrawButton: {
    backgroundColor: Colors.accent,
    borderRadius: 12,
    paddingVertical: 18,
    alignItems: 'center',
  },
  withdrawButtonDisabled: {
    opacity: 0.5,
  },
  withdrawButtonText: {
    fontSize: 18,
    fontWeight: '700' as const,
    color: Colors.primary,
  },
});
