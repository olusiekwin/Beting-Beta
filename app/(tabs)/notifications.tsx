import { router, Stack } from 'expo-router';
import { ArrowLeft, Bell, BellOff, Gamepad2, TrendingUp, Wallet } from 'lucide-react-native';
import React, { useState } from 'react';
import {
  Alert,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import Colors from '@/constants/colors';

interface NotificationSetting {
  id: string;
  title: string;
  description: string;
  icon: typeof Bell;
  enabled: boolean;
}

export default function NotificationsScreen() {
  const [notificationsEnabled, setNotificationsEnabled] = useState<boolean>(true);
  const [settings, setSettings] = useState<NotificationSetting[]>([
    {
      id: 'game_events',
      title: 'Game Events',
      description: 'Game results, multipliers, and live events',
      icon: Gamepad2,
      enabled: true,
    },
    {
      id: 'wallet_activity',
      title: 'Wallet Activity',
      description: 'Deposits, withdrawals, and balance updates',
      icon: Wallet,
      enabled: true,
    },
    {
      id: 'promotions',
      title: 'Promotions & Bonuses',
      description: 'Special offers and promotional campaigns',
      icon: TrendingUp,
      enabled: true,
    },
    {
      id: 'responsible_gaming',
      title: 'Responsible Gaming',
      description: 'Limit reminders and gaming time alerts',
      icon: BellOff,
      enabled: true,
    },
  ]);

  const handleToggleMain = (value: boolean) => {
    setNotificationsEnabled(value);
    if (!value) {
      Alert.alert(
        'Disable Notifications',
        'You will not receive any notifications. You can re-enable them anytime.',
        [
          { text: 'Cancel', style: 'cancel', onPress: () => setNotificationsEnabled(true) },
          { text: 'Disable', style: 'destructive' },
        ],
      );
    }
  };

  const handleToggleSetting = (id: string, value: boolean) => {
    setSettings((prev) =>
      prev.map((setting) =>
        setting.id === id ? { ...setting, enabled: value } : setting,
      ),
    );
  };

  const handleSave = () => {
    Alert.alert('Success', 'Notification preferences saved', [
      {
        text: 'OK',
        onPress: () => router.back(),
      },
    ]);
  };

  return (
    <View style={styles.background}>
      <Stack.Screen
        options={{
          headerShown: true,
          headerStyle: { backgroundColor: Colors.primary },
          headerTintColor: Colors.white,
          headerTitle: 'Notifications',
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
          <View style={styles.mainToggleCard}>
            <View style={styles.mainToggleLeft}>
              <View style={styles.mainIconContainer}>
                <Bell color={Colors.accent} size={28} />
              </View>
              <View style={styles.mainToggleInfo}>
                <Text style={styles.mainToggleTitle}>Push Notifications</Text>
                <Text style={styles.mainToggleDescription}>
                  {notificationsEnabled ? 'Notifications enabled' : 'Notifications disabled'}
                </Text>
              </View>
            </View>
            <Switch
              value={notificationsEnabled}
              onValueChange={handleToggleMain}
              trackColor={{ false: Colors.gray600, true: Colors.accent + '88' }}
              thumbColor={notificationsEnabled ? Colors.accent : Colors.gray300}
              ios_backgroundColor={Colors.gray600}
            />
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Notification Categories</Text>
            <View style={styles.settingsList}>
              {settings.map((setting) => (
                <View key={setting.id} style={styles.settingItem}>
                  <View
                    style={[
                      styles.settingIconContainer,
                      { opacity: notificationsEnabled ? 1 : 0.4 },
                    ]}
                  >
                    <setting.icon color={Colors.accent} size={22} />
                  </View>
                  <View style={styles.settingInfo}>
                    <Text
                      style={[
                        styles.settingTitle,
                        { opacity: notificationsEnabled ? 1 : 0.4 },
                      ]}
                    >
                      {setting.title}
                    </Text>
                    <Text
                      style={[
                        styles.settingDescription,
                        { opacity: notificationsEnabled ? 1 : 0.4 },
                      ]}
                    >
                      {setting.description}
                    </Text>
                  </View>
                  <Switch
                    value={setting.enabled && notificationsEnabled}
                    onValueChange={(value) => handleToggleSetting(setting.id, value)}
                    disabled={!notificationsEnabled}
                    trackColor={{ false: Colors.gray600, true: Colors.accent + '88' }}
                    thumbColor={
                      setting.enabled && notificationsEnabled ? Colors.accent : Colors.gray300
                    }
                    ios_backgroundColor={Colors.gray600}
                  />
                </View>
              ))}
            </View>
          </View>

          <View style={styles.infoBox}>
            <Text style={styles.infoTitle}>About Notifications</Text>
            <Text style={styles.infoText}>
              • Notifications help you stay informed about your bets and account activity
            </Text>
            <Text style={styles.infoText}>
              • You can customize which notifications you receive
            </Text>
            <Text style={styles.infoText}>
              • Disable notifications anytime in your device settings
            </Text>
          </View>

          <TouchableOpacity
            style={styles.saveButton}
            onPress={handleSave}
            activeOpacity={0.8}
          >
            <Text style={styles.saveButtonText}>Save Preferences</Text>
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
  mainToggleCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Colors.primaryLight,
    borderRadius: 16,
    padding: 20,
    marginBottom: 32,
    borderWidth: 2,
    borderColor: Colors.accent + '44',
  },
  mainToggleLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  mainIconContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  mainToggleInfo: {
    flex: 1,
  },
  mainToggleTitle: {
    fontSize: 18,
    fontWeight: '700' as const,
    color: Colors.white,
    marginBottom: 4,
  },
  mainToggleDescription: {
    fontSize: 14,
    color: Colors.gray400,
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
  settingsList: {
    gap: 12,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.primaryLight,
    borderRadius: 12,
    padding: 16,
  },
  settingIconContainer: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  settingInfo: {
    flex: 1,
  },
  settingTitle: {
    fontSize: 16,
    fontWeight: '600' as const,
    color: Colors.white,
    marginBottom: 4,
  },
  settingDescription: {
    fontSize: 13,
    color: Colors.gray400,
    lineHeight: 18,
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
    lineHeight: 20,
  },
  saveButton: {
    backgroundColor: Colors.accent,
    borderRadius: 12,
    paddingVertical: 18,
    alignItems: 'center',
  },
  saveButtonText: {
    fontSize: 18,
    fontWeight: '700' as const,
    color: Colors.primary,
  },
});
