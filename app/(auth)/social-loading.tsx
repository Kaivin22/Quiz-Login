import React, { useEffect } from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { useRouter } from 'expo-router';
import { Routes } from '../../constants/routes';

export default function SocialLoadingScreen() {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
      // Nhảy vào trang chủ sau 3 giây
      router.replace(Routes.HOME as any);
    }, 3000);

    return () => clearTimeout(timer);
  }, [router]);

  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" color="#673AB7" style={{ marginBottom: 20, transform: [{ scale: 1.2 }] }} />
      <Text style={styles.title}>Đang xác thực thông tin...</Text>
      <Text style={styles.subtitle}>Vui lòng đợi trong giây lát, hệ thống đang kết nối với tài khoản của bạn.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 12,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 15,
    color: '#666666',
    textAlign: 'center',
    lineHeight: 22,
  }
});
