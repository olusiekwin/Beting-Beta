import { router, Stack } from 'expo-router';
import { ArrowLeft, CreditCard, DollarSign, Smartphone } from 'lucide-react-native';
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

type PaymentMethod = 'mpesa' | 'card' | 'bank';

interface PaymentOption {
  id: PaymentMethod;
  name: string;
  icon: typeof Smartphone;
  description: string;
  minAmount: number;
  maxAmount: number;
}

export default function DepositScreen() {
  const { user } = useAuth();
  const [selectedMethod, setSelectedMethod] = useState<PaymentMethod>('mpesa');
  const [amount, setAmount] = useState<string>('');
  const [phoneNumber, setPhoneNumber] = useState<string>('');
  const [isProcessing, setIsProcessing] = useState<boolean>(false);

  const paymentMethods: PaymentOption[] = [
    {
      id: 'mpesa',
      name: 'M-Pesa',
      icon: Smartphone,
      description: 'Instant deposit via M-Pesa',
      minAmount: 50,
      maxAmount: 150000,
    },
    {
      id: 'card',
      name: 'Credit/Debit Card',
      icon: CreditCard,
      description: 'Visa, Mastercard',
      minAmount: 100,
      maxAmount: 500000,
    },
    {
      id: 'bank',
      name: 'Bank Transfer',
      icon: DollarSign,
      description: 'Direct bank transfer',
      minAmount: 500,
      maxAmount: 1000000,
    },
  ];

  const quickAmounts = [100, 500, 1000, 5000, 10000];

  const selectedPaymentMethod = paymentMethods.find((m) => m.id === selectedMethod);

  const handleDeposit = () => {
    const depositAmount = parseFloat(amount);

    if (!amount || isNaN(depositAmount) || depositAmount <= 0) {
      Alert.alert('Invalid Amount', 'Please enter a valid deposit amount');
      return;
    }

    if (!selectedPaymentMethod) return;

    if (depositAmount < selectedPaymentMethod.minAmount) {
      Alert.alert(
        'Amount Too Low',
        `Minimum deposit for ${selectedPaymentMethod.name} is KES ${selectedPaymentMethod.minAmount}`,
      );
      return;
    }

    if (depositAmount > selectedPaymentMethod.maxAmount) {
      Alert.alert(
        'Amount Too High',
        `Maximum deposit for ${selectedPaymentMethod.name} is KES ${selectedPaymentMethod.maxAmount.toLocaleString()}`,
      );
      return;
    }

    if (selectedMethod === 'mpesa' && !phoneNumber) {
      Alert.alert('Phone Number Required', 'Please enter your M-Pesa phone number');
      return;
    }

    setIsProcessing(true);

    setTimeout(() => {
      setIsProcessing(false);
      Alert.alert(
        'Deposit Initiated',
        selectedMethod === 'mpesa'
          ? `Check your phone for the M-Pesa prompt to complete payment of KES ${depositAmount}`
          : `Your deposit of KES ${depositAmount} is being processed`,
        [
          {
            text: 'OK',
            onPress: () => router.back(),
          },
        ],
      );
    }, 2000);
  };

  return (
    <View style={styles.background}>
      <Stack.Screen
        options={{
          headerShown: true,
          headerStyle: { backgroundColor: Colors.primary },
          headerTintColor: Colors.white,
          headerTitle: 'Deposit Funds',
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
            <Text style={styles.balanceLabel}>Current Balance</Text>
            <Text style={styles.balanceAmount}>
              KES {user?.balance.toLocaleString('en-US', { minimumFractionDigits: 2 })}
            </Text>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Select Payment Method</Text>
            <View style={styles.paymentMethodsList}>
              {paymentMethods.map((method) => (
                <TouchableOpacity
                  key={method.id}
                  style={[
                    styles.paymentMethodCard,
                    selectedMethod === method.id && styles.paymentMethodCardActive,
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
                    <Text style={styles.methodLimits}>
                      KES {method.minAmount.toLocaleString()} - KES{' '}
                      {method.maxAmount.toLocaleString()}
                    </Text>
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

          <View style={styles.infoBox}>
            <Text style={styles.infoTitle}>Important Information</Text>
            <Text style={styles.infoText}>• Deposits are instant for M-Pesa</Text>
            <Text style={styles.infoText}>• Card deposits may take 1-5 minutes</Text>
            <Text style={styles.infoText}>• Bank transfers take 1-24 hours</Text>
            <Text style={styles.infoText}>• No deposit fees applied</Text>
          </View>

          <TouchableOpacity
            style={[styles.depositButton, isProcessing && styles.depositButtonDisabled]}
            onPress={handleDeposit}
            activeOpacity={0.8}
            disabled={isProcessing}
          >
            <Text style={styles.depositButtonText}>
              {isProcessing ? 'Processing...' : 'Deposit Now'}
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
    backgroundColor: Colors.accent,
    borderRadius: 16,
    padding: 24,
    marginBottom: 32,
    alignItems: 'center',
  },
  balanceLabel: {
    fontSize: 14,
    fontWeight: '600' as const,
    color: Colors.primary,
    marginBottom: 8,
  },
  balanceAmount: {
    fontSize: 36,
    fontWeight: '700' as const,
    color: Colors.primary,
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
  paymentMethodsList: {
    gap: 12,
  },
  paymentMethodCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.primaryLight,
    borderRadius: 12,
    padding: 16,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  paymentMethodCardActive: {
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
  methodLimits: {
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
  helperText: {
    fontSize: 13,
    color: Colors.gray400,
    marginTop: 8,
  },
  infoBox: {
    backgroundColor: Colors.primaryLight,
    borderRadius: 12,
    padding: 16,
    marginBottom: 24,
    borderLeftWidth: 4,
    borderLeftColor: Colors.accent,
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: '700' as const,
    color: Colors.white,
    marginBottom: 12,
  },
  infoText: {
    fontSize: 14,
    color: Colors.gray300,
    marginBottom: 6,
  },
  depositButton: {
    backgroundColor: Colors.accent,
    borderRadius: 12,
    paddingVertical: 18,
    alignItems: 'center',
  },
  depositButtonDisabled: {
    opacity: 0.5,
  },
  depositButtonText: {
    fontSize: 18,
    fontWeight: '700' as const,
    color: Colors.primary,
  },
});
