import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { Routes } from '../../constants/routes';
import { ScreenWrapper } from '../../components/ui/ScreenWrapper'; // Ensures iOS Safe Area

export default function GoogleConsentScreen() {
  const router = useRouter();

  const handleAllow = () => {
    router.replace(Routes.SOCIAL_LOADING as any);
  };

  const handleCancel = () => {
    router.replace(Routes.LOGIN as any);
  };

  return (
    <ScreenWrapper style={{flex: 1, backgroundColor: "#FFFFFF"}} edges={['top', 'bottom']}>
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.header}>
          <Text style={styles.logoText}>
            <Text style={{color: '#4285F4'}}>G</Text>
            <Text style={{color: '#EA4335'}}>o</Text>
            <Text style={{color: '#FBBC05'}}>o</Text>
            <Text style={{color: '#4285F4'}}>g</Text>
            <Text style={{color: '#34A853'}}>l</Text>
            <Text style={{color: '#EA4335'}}>e</Text>
          </Text>
          
          <View style={styles.appIntegration}>
            <View style={styles.avatar}>
               <Text style={styles.avatarText}>N</Text>
            </View>
            <Text style={styles.integrationArrows}>⇆</Text>
            <View style={[styles.avatar, {backgroundColor: '#f2f2f2'}]}>
               <Text style={{fontSize: 16, color: '#333'}}>EQ</Text>
            </View>
          </View>
          <Text style={styles.title}>EduQuiz muốn truy cập Tài khoản Google của bạn</Text>
          <Text style={styles.subtitle}>nguyenvana@gmail.com</Text>
        </View>

        <View style={styles.infoBox}>
          <Text style={styles.boxTitle}>Việc này sẽ cho phép EduQuiz:</Text>
          <View style={styles.listItem}>
            <Text style={styles.checkIcon}>✓</Text>
            <Text style={styles.listText}>Xem địa chỉ email chính của Tài khoản Google của bạn</Text>
          </View>
          <View style={styles.listItem}>
            <Text style={styles.checkIcon}>✓</Text>
            <Text style={styles.listText}>Xem thông tin cá nhân của bạn</Text>
          </View>
        </View>

        <Text style={styles.policyText}>
          Chú ý: EduQuiz chưa được Google xác minh về bảo mật. Hãy cẩn trọng.
        </Text>

        <View style={styles.actions}>
          <TouchableOpacity style={styles.cancelBtn} onPress={handleCancel}>
            <Text style={styles.cancelText}>Hủy</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.allowBtn} onPress={handleAllow}>
            <Text style={styles.allowText}>Cho phép</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, paddingHorizontal: 24, paddingTop: 40, paddingBottom: 40 },
  header: { alignItems: 'center', marginBottom: 24 },
  logoText: { fontSize: 24, fontWeight: 'bold', marginBottom: 20, letterSpacing: -0.5 },
  appIntegration: { flexDirection: 'row', alignItems: 'center', marginBottom: 16 },
  integrationArrows: { fontSize: 24, color: '#5f6368', marginHorizontal: 16 },
  avatar: { width: 44, height: 44, borderRadius: 22, backgroundColor: '#1967D2', justifyContent: 'center', alignItems: 'center' },
  avatarText: { color: '#FFF', fontSize: 18, fontWeight: '500' },
  title: { fontSize: 20, color: '#202124', fontWeight: '500', textAlign: 'center', marginBottom: 4, lineHeight: 28 },
  subtitle: { fontSize: 14, color: '#5f6368', fontWeight: '500' },
  infoBox: { borderWidth: 1, borderColor: '#dadce0', borderRadius: 8, padding: 16, marginBottom: 24 },
  boxTitle: { fontSize: 14, fontWeight: '500', color: '#3c4043', marginBottom: 12 },
  listItem: { flexDirection: 'row', marginBottom: 12, paddingRight: 10 },
  checkIcon: { color: '#34A853', fontSize: 16, marginRight: 12, fontWeight: 'bold' },
  listText: { fontSize: 14, color: '#3c4043', lineHeight: 20, flex: 1 },
  policyText: { fontSize: 12, color: '#5f6368', lineHeight: 18, marginBottom: 32 },
  actions: { flexDirection: 'row', justifyContent: 'flex-end', gap: 12, marginTop: 'auto' },
  cancelBtn: { paddingVertical: 10, paddingHorizontal: 24 },
  cancelText: { color: '#1a73e8', fontWeight: '500', fontSize: 14 },
  allowBtn: { backgroundColor: '#1a73e8', paddingVertical: 10, paddingHorizontal: 24, borderRadius: 4 },
  allowText: { color: '#FFF', fontWeight: '500', fontSize: 14 },
});
