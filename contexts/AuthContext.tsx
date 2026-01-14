import AsyncStorage from '@react-native-async-storage/async-storage';
import createContextHook from '@nkzw/create-context-hook';
import { useMutation, useQuery } from '@tanstack/react-query';
import { useEffect, useState } from 'react';

import { User } from '@/types';

const STORAGE_KEY = '@aviator_user';

const mockUser: User = {
  id: '1',
  email: 'demo@aviator.com',
  name: 'Demo User',
  balance: 10000,
  currency: 'USD',
};

export const [AuthProvider, useAuth] = createContextHook(() => {
  const [user, setUser] = useState<User | null>(null);
  const [isInitializing, setIsInitializing] = useState(true);

  const userQuery = useQuery({
    queryKey: ['user'],
    queryFn: async () => {
      const stored = await AsyncStorage.getItem(STORAGE_KEY);
      return stored ? (JSON.parse(stored) as User) : null;
    },
  });

  useEffect(() => {
    if (userQuery.data !== undefined) {
      setUser(userQuery.data);
      setIsInitializing(false);
    }
  }, [userQuery.data]);

  const loginMutation = useMutation({
    mutationFn: async ({ email, password }: { email: string; password: string }) => {
      console.log('Logging in user:', email);
      await new Promise((resolve) => setTimeout(resolve, 1000));
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(mockUser));
      return mockUser;
    },
    onSuccess: (data) => {
      setUser(data);
    },
  });

  const registerMutation = useMutation({
    mutationFn: async ({ email, password, name }: { email: string; password: string; name: string }) => {
      console.log('Registering user:', email, name);
      await new Promise((resolve) => setTimeout(resolve, 1000));
      const newUser = { ...mockUser, email, name };
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(newUser));
      return newUser;
    },
    onSuccess: (data) => {
      setUser(data);
    },
  });

  const logoutMutation = useMutation({
    mutationFn: async () => {
      console.log('Logging out user');
      await AsyncStorage.removeItem(STORAGE_KEY);
    },
    onSuccess: () => {
      setUser(null);
    },
  });

  const updateBalanceMutation = useMutation({
    mutationFn: async (newBalance: number) => {
      if (!user) return null;
      const updatedUser = { ...user, balance: newBalance };
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updatedUser));
      return updatedUser;
    },
    onSuccess: (data) => {
      if (data) setUser(data);
    },
  });

  return {
    user,
    isAuthenticated: !!user,
    isInitializing,
    login: loginMutation.mutate,
    register: registerMutation.mutate,
    logout: logoutMutation.mutate,
    updateBalance: updateBalanceMutation.mutate,
    isLoggingIn: loginMutation.isPending,
    isRegistering: registerMutation.isPending,
  };
});
