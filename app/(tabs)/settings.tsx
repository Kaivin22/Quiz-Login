import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { Colors } from '../../constants/colors';

export default function SettingsScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Cài đặt</Text>
      
      <TouchableOpacity 
         style={styles.logoutBtn} 
         onPress={() => router.replace('/(auth)/login')}
      >
        <Text style={styles.logoutText}>Đăng xuất</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF', justifyContent: 'center', alignItems: 'center' },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 40 },
  logoutBtn: { backgroundColor: '#FFEEEDED', paddingVertical: 12, paddingHorizontal: 32, borderRadius: 8 },
  logoutText: { color: 'red', fontSize: 16, fontWeight: 'bold' }
});
