import { Bell, ChevronRight, CreditCard, Lock, LogOut, Shield, User as UserIcon } from 'lucide-react-native';
import React from 'react';
import { Alert, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import Colors from '@/constants/colors';
import { useAuth } from '@/contexts/AuthContext';
import { router } from 'expo-router';

export default function ProfileScreen() {
  const { user, logout } = useAuth();

  const handleLogout = () => {
    Alert.alert('Logout', 'Are you sure you want to logout?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Logout',
        style: 'destructive',
        onPress: () => {
          console.log('User logged out');
          logout();
        },
      },
    ]);
  };

  const menuItems = [
    {
      section: 'Account',
      items: [
        { id: 'profile', icon: UserIcon, label: 'Edit Profile', onPress: () => router.push('/edit-profile') },
        { id: 'security', icon: Shield, label: 'Security & KYC', onPress: () => router.push('/kyc') },
        { id: 'notifications', icon: Bell, label: 'Notifications', onPress: () => router.push('/notifications') },
      ],
    },
    {
      section: 'Wallet',
      items: [
        { id: 'deposit', icon: CreditCard, label: 'Deposit Funds', onPress: () => router.push('/deposit') },
        { id: 'withdraw', icon: CreditCard, label: 'Withdraw Funds', onPress: () => router.push('/withdraw') },
      ],
    },
    {
      section: 'Responsible Gaming',
      items: [
        { id: 'limits', icon: Lock, label: 'Set Limits', onPress: () => router.push('/set-limits') },
      ],
    },
  ];

  return (
    <View style={styles.background}>
      <SafeAreaView style={styles.safeArea} edges={['top']}>
        <View style={styles.container}>
          <View style={styles.header}>
            <Text style={styles.headerTitle}>Profile</Text>
          </View>

          <ScrollView
            style={styles.scrollView}
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
          >
            <View style={styles.userCard}>
              <View style={styles.avatarContainer}>
                <UserIcon color={Colors.accent} size={40} strokeWidth={2} />
              </View>
              <View style={styles.userInfo}>
                <Text style={styles.userName}>{user?.name}</Text>
                <Text style={styles.userEmail}>{user?.email}</Text>
              </View>
            </View>

            {menuItems.map((section) => (
              <View key={section.section} style={styles.section}>
                <Text style={styles.sectionTitle}>{section.section}</Text>
                <View style={styles.menuList}>
                  {section.items.map((item) => (
                    <TouchableOpacity
                      key={item.id}
                      style={styles.menuItem}
                      onPress={item.onPress}
                      activeOpacity={0.7}
                    >
                      <View style={styles.menuItemLeft}>
                        <View style={styles.menuIconContainer}>
                          <item.icon color={Colors.accent} size={20} />
                        </View>
                        <Text style={styles.menuItemLabel}>{item.label}</Text>
                      </View>
                      <ChevronRight color={Colors.gray400} size={20} />
                    </TouchableOpacity>
                  ))}
                </View>
              </View>
            ))}

            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Support</Text>
              <View style={styles.menuList}>
                <TouchableOpacity
                  style={styles.menuItem}
                  onPress={() => console.log('Help Center')}
                  activeOpacity={0.7}
                >
                  <Text style={styles.menuItemLabel}>Help Center</Text>
                  <ChevronRight color={Colors.gray400} size={20} />
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.menuItem}
                  onPress={() => console.log('Terms')}
                  activeOpacity={0.7}
                >
                  <Text style={styles.menuItemLabel}>Terms & Conditions</Text>
                  <ChevronRight color={Colors.gray400} size={20} />
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.menuItem}
                  onPress={() => console.log('Privacy')}
                  activeOpacity={0.7}
                >
                  <Text style={styles.menuItemLabel}>Privacy Policy</Text>
                  <ChevronRight color={Colors.gray400} size={20} />
                </TouchableOpacity>
              </View>
            </View>

            <TouchableOpacity
              style={styles.logoutButton}
              onPress={handleLogout}
              activeOpacity={0.8}
            >
              <LogOut color={Colors.error} size={20} />
              <Text style={styles.logoutButtonText}>Logout</Text>
            </TouchableOpacity>

            <Text style={styles.versionText}>Version 1.0.0</Text>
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
  userCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.primaryLight,
    borderRadius: 16,
    padding: 20,
    marginBottom: 32,
  },
  avatarContainer: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  userInfo: {
    flex: 1,
  },
  userName: {
    fontSize: 20,
    fontWeight: '700' as const,
    color: Colors.white,
    marginBottom: 4,
  },
  userEmail: {
    fontSize: 14,
    color: Colors.gray300,
  },
  section: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700' as const,
    color: Colors.gray300,
    marginBottom: 12,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  menuList: {
    backgroundColor: Colors.primaryLight,
    borderRadius: 12,
    overflow: 'hidden',
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: Colors.primary,
  },
  menuItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  menuIconContainer: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  menuItemLabel: {
    fontSize: 16,
    color: Colors.white,
    fontWeight: '500' as const,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.primaryLight,
    borderRadius: 12,
    padding: 16,
    marginBottom: 24,
    gap: 12,
  },
  logoutButtonText: {
    fontSize: 16,
    fontWeight: '700' as const,
    color: Colors.error,
  },
  versionText: {
    fontSize: 12,
    color: Colors.gray400,
    textAlign: 'center',
  },
});
