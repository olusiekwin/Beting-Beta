import { router, Stack } from 'expo-router';
import { ArrowLeft, Clock, DollarSign, Lock, AlertTriangle } from 'lucide-react-native';
import React, { useState } from 'react';
import {
  Alert,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import Colors from '@/constants/colors';

interface Limit {
  id: string;
  title: string;
  description: string;
  icon: typeof DollarSign;
  enabled: boolean;
  value: string;
  placeholder: string;
  unit: string;
}

export default function SetLimitsScreen() {
  const [limits, setLimits] = useState<Limit[]>([
    {
      id: 'daily_deposit',
      title: 'Daily Deposit Limit',
      description: 'Maximum amount you can deposit per day',
      icon: DollarSign,
      enabled: false,
      value: '',
      placeholder: '5000',
      unit: 'KES',
    },
    {
      id: 'weekly_deposit',
      title: 'Weekly Deposit Limit',
      description: 'Maximum amount you can deposit per week',
      icon: DollarSign,
      enabled: false,
      value: '',
      placeholder: '20000',
      unit: 'KES',
    },
    {
      id: 'daily_loss',
      title: 'Daily Loss Limit',
      description: 'Maximum amount you can lose per day',
      icon: AlertTriangle,
      enabled: false,
      value: '',
      placeholder: '2000',
      unit: 'KES',
    },
    {
      id: 'session_time',
      title: 'Session Time Limit',
      description: 'Maximum continuous playing time',
      icon: Clock,
      enabled: false,
      value: '',
      placeholder: '120',
      unit: 'minutes',
    },
  ]);

  const handleToggleLimit = (id: string, value: boolean) => {
    setLimits((prev) =>
      prev.map((limit) => (limit.id === id ? { ...limit, enabled: value } : limit)),
    );
  };

  const handleUpdateValue = (id: string, value: string) => {
    setLimits((prev) =>
      prev.map((limit) => (limit.id === id ? { ...limit, value } : limit)),
    );
  };

  const handleSave = () => {
    const enabledLimits = limits.filter((l) => l.enabled);
    
    for (const limit of enabledLimits) {
      if (!limit.value || parseFloat(limit.value) <= 0) {
        Alert.alert('Invalid Limit', `Please enter a valid value for ${limit.title}`);
        return;
      }
    }

    Alert.alert(
      'Limits Updated',
      'Your responsible gaming limits have been updated. These will take effect immediately.',
      [
        {
          text: 'OK',
          onPress: () => router.back(),
        },
      ],
    );
  };

  const handleSelfExclusion = () => {
    Alert.alert(
      'Self-Exclusion',
      'Self-exclusion will lock your account for a specified period. This action cannot be reversed.\n\nChoose exclusion period:',
      [
        {
          text: '24 Hours',
          onPress: () => {
            Alert.alert('Account Locked', 'Your account has been locked for 24 hours.');
            router.back();
          },
        },
        {
          text: '7 Days',
          onPress: () => {
            Alert.alert('Account Locked', 'Your account has been locked for 7 days.');
            router.back();
          },
        },
        {
          text: '30 Days',
          onPress: () => {
            Alert.alert('Account Locked', 'Your account has been locked for 30 days.');
            router.back();
          },
        },
        { text: 'Cancel', style: 'cancel' },
      ],
    );
  };

  return (
    <View style={styles.background}>
      <Stack.Screen
        options={{
          headerShown: true,
          headerStyle: { backgroundColor: Colors.primary },
          headerTintColor: Colors.white,
          headerTitle: 'Set Limits',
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
          <View style={styles.headerCard}>
            <Text style={styles.headerTitle}>Responsible Gaming</Text>
            <Text style={styles.headerDescription}>
              Set limits to help manage your gaming activity and maintain control over your spending
            </Text>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Gaming Limits</Text>
            {limits.map((limit) => (
              <View key={limit.id} style={styles.limitCard}>
                <View style={styles.limitHeader}>
                  <View style={styles.limitHeaderLeft}>
                    <View style={styles.limitIconContainer}>
                      <limit.icon color={Colors.accent} size={20} />
                    </View>
                    <View style={styles.limitInfo}>
                      <Text style={styles.limitTitle}>{limit.title}</Text>
                      <Text style={styles.limitDescription}>{limit.description}</Text>
                    </View>
                  </View>
                  <Switch
                    value={limit.enabled}
                    onValueChange={(value) => handleToggleLimit(limit.id, value)}
                    trackColor={{ false: Colors.gray600, true: Colors.accent + '88' }}
                    thumbColor={limit.enabled ? Colors.accent : Colors.gray300}
                    ios_backgroundColor={Colors.gray600}
                  />
                </View>

                {limit.enabled && (
                  <View style={styles.limitInputContainer}>
                    <TextInput
                      style={styles.limitInput}
                      placeholder={limit.placeholder}
                      placeholderTextColor={Colors.gray500}
                      keyboardType="numeric"
                      value={limit.value}
                      onChangeText={(value) => handleUpdateValue(limit.id, value)}
                    />
                    <Text style={styles.limitUnit}>{limit.unit}</Text>
                  </View>
                )}
              </View>
            ))}
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Self-Exclusion</Text>
            <View style={styles.exclusionCard}>
              <View style={styles.exclusionIconContainer}>
                <Lock color={Colors.error} size={28} />
              </View>
              <View style={styles.exclusionInfo}>
                <Text style={styles.exclusionTitle}>Temporary Account Lock</Text>
                <Text style={styles.exclusionDescription}>
                  Take a break by locking your account for 24 hours, 7 days, or 30 days
                </Text>
              </View>
            </View>
            <TouchableOpacity
              style={styles.exclusionButton}
              onPress={handleSelfExclusion}
              activeOpacity={0.8}
            >
              <Text style={styles.exclusionButtonText}>Request Self-Exclusion</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.infoBox}>
            <Text style={styles.infoTitle}>Why Set Limits?</Text>
            <Text style={styles.infoText}>
              • Stay in control of your gaming habits
            </Text>
            <Text style={styles.infoText}>
              • Prevent overspending and excessive play time
            </Text>
            <Text style={styles.infoText}>
              • Get alerts when approaching your limits
            </Text>
            <Text style={styles.infoText}>
              • Limits can be decreased immediately
            </Text>
            <Text style={styles.infoText}>
              • Increases require 24-hour cooling period
            </Text>
          </View>

          <View style={styles.warningBox}>
            <AlertTriangle color={Colors.warning} size={20} />
            <View style={styles.warningTextContainer}>
              <Text style={styles.warningTitle}>Important</Text>
              <Text style={styles.warningText}>
                Once you reach a limit, you won&apos;t be able to continue until the limit resets.
                Limits are designed to protect you.
              </Text>
            </View>
          </View>

          <TouchableOpacity
            style={styles.saveButton}
            onPress={handleSave}
            activeOpacity={0.8}
          >
            <Text style={styles.saveButtonText}>Save Limits</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.helpButton}
            onPress={() => console.log('Help center')}
            activeOpacity={0.7}
          >
            <Text style={styles.helpButtonText}>Need Help? Contact Support</Text>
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
  headerCard: {
    backgroundColor: Colors.primaryLight,
    borderRadius: 16,
    padding: 24,
    marginBottom: 32,
    borderLeftWidth: 4,
    borderLeftColor: Colors.accent,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '700' as const,
    color: Colors.white,
    marginBottom: 8,
  },
  headerDescription: {
    fontSize: 14,
    color: Colors.gray300,
    lineHeight: 20,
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
  limitCard: {
    backgroundColor: Colors.primaryLight,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  limitHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  limitHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  limitIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  limitInfo: {
    flex: 1,
  },
  limitTitle: {
    fontSize: 16,
    fontWeight: '600' as const,
    color: Colors.white,
    marginBottom: 4,
  },
  limitDescription: {
    fontSize: 13,
    color: Colors.gray400,
  },
  limitInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.primary,
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginTop: 12,
    borderWidth: 2,
    borderColor: Colors.accent + '44',
  },
  limitInput: {
    flex: 1,
    fontSize: 18,
    fontWeight: '700' as const,
    color: Colors.white,
  },
  limitUnit: {
    fontSize: 14,
    fontWeight: '600' as const,
    color: Colors.accent,
    marginLeft: 8,
  },
  exclusionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.error + '11',
    borderRadius: 12,
    padding: 20,
    marginBottom: 16,
    borderWidth: 2,
    borderColor: Colors.error + '33',
  },
  exclusionIconContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: Colors.error + '22',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  exclusionInfo: {
    flex: 1,
  },
  exclusionTitle: {
    fontSize: 16,
    fontWeight: '700' as const,
    color: Colors.white,
    marginBottom: 4,
  },
  exclusionDescription: {
    fontSize: 13,
    color: Colors.gray300,
    lineHeight: 18,
  },
  exclusionButton: {
    backgroundColor: Colors.error,
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
  },
  exclusionButtonText: {
    fontSize: 16,
    fontWeight: '700' as const,
    color: Colors.white,
  },
  infoBox: {
    backgroundColor: Colors.primaryLight,
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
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
    lineHeight: 20,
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
    marginBottom: 6,
  },
  warningText: {
    fontSize: 13,
    color: Colors.gray300,
    lineHeight: 18,
  },
  saveButton: {
    backgroundColor: Colors.accent,
    borderRadius: 12,
    paddingVertical: 18,
    alignItems: 'center',
    marginBottom: 12,
  },
  saveButtonText: {
    fontSize: 18,
    fontWeight: '700' as const,
    color: Colors.primary,
  },
  helpButton: {
    backgroundColor: 'transparent',
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: Colors.accent + '44',
  },
  helpButtonText: {
    fontSize: 16,
    fontWeight: '600' as const,
    color: Colors.accent,
  },
});
