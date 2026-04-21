import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Routes } from '../../constants/routes';

const { width, height } = Dimensions.get('window');

const ACCOUNTS = [
  { id: 1, name: 'Nguyễn Văn A', email: 'nguyenvana@gmail.com', initial: 'N', color: '#673AB7' },
  { id: 2, name: 'Trần Thị B', email: 'tranthib.student@edu.vn', initial: 'B', color: '#009688', avatar: true },
  { id: 3, name: 'Lê Hoàng C', email: 'lehoangc99@gmail.com', initial: 'L', color: '#673AB7' },
];

export default function GoogleAccountChooser() {
  const router = useRouter();
  const insets = useSafeAreaInsets(); // iOS home bar compatibility

  const handleSelectAccount = (account: any) => {
    router.push(Routes.GOOGLE_CONSENT as any);
  };

  const handleUseOtherAccount = () => {
    router.push(Routes.LOGIN as any);
  };

  return (
    <View style={styles.overlay}>
      <TouchableOpacity 
        style={styles.dimBackground} 
        activeOpacity={1} 
        onPress={() => router.back()} 
      />

      <View style={[styles.bottomSheet, { paddingBottom: Math.max(insets.bottom, 20) }]}>
        <View style={styles.grabberContainer}>
          <View style={styles.grabber} />
        </View>

        <View style={styles.header}>
          <View style={styles.googleLogo}>
            <Text style={{color: '#4285F4', fontWeight: 'bold', fontSize: 24}}>G</Text>
          </View>
          <Text style={styles.title}>Chọn tài khoản để tiếp tục với EduQuiz</Text>
        </View>

        <View style={styles.divider} />

        {ACCOUNTS.map((acc, index) => (
          <View key={acc.id}>
            <TouchableOpacity 
              style={styles.accountItem} 
              onPress={() => handleSelectAccount(acc)}
              activeOpacity={0.7}
            >
              <View style={[styles.avatar, { backgroundColor: acc.color }]}>
                {acc.avatar ? (
                  <Text style={styles.avatarTextIcon}>👩</Text>
                ) : (
                  <Text style={styles.avatarText}>{acc.initial}</Text>
                )}
              </View>
              <View style={styles.accountInfo}>
                <Text style={styles.accountName}>{acc.name}</Text>
                <Text style={styles.accountEmail}>{acc.email}</Text>
              </View>
            </TouchableOpacity>
            <View style={styles.divider} />
          </View>
        ))}

        <TouchableOpacity 
          style={styles.accountItem} 
          onPress={handleUseOtherAccount}
          activeOpacity={0.7}
        >
          <View style={[styles.avatar, { backgroundColor: 'transparent' }]}>
            <Text style={styles.addIcon}>👤+</Text>
          </View>
          <View style={styles.accountInfo}>
            <Text style={[styles.accountName, { color: '#3c4043' }]}>Sử dụng một tài khoản khác</Text>
          </View>
        </TouchableOpacity>

      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: { flex: 1, justifyContent: 'flex-end' },
  dimBackground: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(0, 0, 0, 0.4)' },
  bottomSheet: {
    backgroundColor: '#FAF8FC',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
  },
  grabberContainer: { alignItems: 'center', paddingTop: 12, paddingBottom: 12 },
  grabber: { width: 32, height: 4, backgroundColor: '#C5C5C7', borderRadius: 2 },
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 20, paddingBottom: 16 },
  googleLogo: { marginRight: 16 },
  title: { flex: 1, fontSize: 18, fontWeight: '700', color: '#21182A', lineHeight: 24 },
  divider: { height: 1, backgroundColor: '#E6E0F0' },
  accountItem: { flexDirection: 'row', alignItems: 'center', paddingVertical: 12, paddingHorizontal: 20 },
  avatar: { width: 40, height: 40, borderRadius: 20, justifyContent: 'center', alignItems: 'center', marginRight: 16 },
  avatarText: { color: '#FFF', fontSize: 18, fontWeight: '500' },
  avatarTextIcon: { fontSize: 22 },
  addIcon: { fontSize: 20, color: '#673AB7' },
  accountInfo: { flex: 1, justifyContent: 'center' },
  accountName: { fontSize: 16, fontWeight: '700', color: '#21182A', marginBottom: 2 },
  accountEmail: { fontSize: 14, color: '#6F667A' },
});
