import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Routes } from '../../constants/routes';

export default function FacebookConsentScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const handleContinue = () => {
    router.replace(Routes.SOCIAL_LOADING as any);
  };

  const handleCancel = () => {
    router.replace(Routes.LOGIN as any);
  };

  return (
    <View style={styles.container}>
      <View style={[styles.fakeBrowserHeader, { paddingTop: Math.max(insets.top, 10) }]}>
         <Text style={styles.browserUrl}>m.facebook.com</Text>
      </View>
      <View style={styles.blueHeader}>
         <Text style={styles.headerText}>facebook</Text>
      </View>

      <View style={[styles.content, { paddingBottom: Math.max(insets.bottom, 20) }]}>
        <View style={styles.appCard}>
          <View style={styles.appIconWrapper}>
            <View style={styles.appIcon}>
               <Text style={styles.appIconText}>EQ</Text>
            </View>
          </View>
          <Text style={styles.appSettingsText}>
            Bạn đã dùng Facebook để đăng nhập vào <Text style={{fontWeight: 'bold'}}>EduQuiz</Text>
          </Text>
        </View>

        <Text style={styles.infoText}>
          EduQuiz sẽ nhận được tên và địa chỉ email của bạn. Tùy chọn quyền có thể được thay đổi trong cài đặt Facebook của bạn.
        </Text>

        <TouchableOpacity style={styles.continueBtn} onPress={handleContinue}>
          <Text style={styles.continueBtnText}>Tiếp tục dưới tên Nguyễn Văn A</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.cancelBtn} onPress={handleCancel}>
          <Text style={styles.cancelText}>Hủy</Text>
        </TouchableOpacity>

        <Text style={styles.footerPolicy}>
          Bằng cách tiếp tục, EduQuiz sẽ có quyền truy cập vào thông tin công khai của bạn. 
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#e9ebee' },
  fakeBrowserHeader: { backgroundColor: '#fff', justifyContent: 'center', alignItems: 'center', borderBottomWidth: 1, borderBottomColor: '#ddd', paddingBottom: 16 },
  browserUrl: { fontSize: 14, color: '#666', marginTop: 8 },
  blueHeader: { backgroundColor: '#3b5998', height: 48, justifyContent: 'center', paddingHorizontal: 16 },
  headerText: { color: '#fff', fontSize: 22, fontWeight: 'bold' },
  content: { padding: 16, alignItems: 'center' },
  appCard: { backgroundColor: '#fff', width: '100%', padding: 20, borderRadius: 8, alignItems: 'center', marginBottom: 20, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 2 },
  appIconWrapper: { width: 60, height: 60, borderRadius: 12, backgroundColor: '#f2f2f2', justifyContent: 'center', alignItems: 'center', marginBottom: 16, borderWidth: 1, borderColor: '#ddd' },
  appIcon: { justifyContent: 'center', alignItems: 'center' },
  appIconText: { fontSize: 24, fontWeight: 'bold', color: '#333' },
  appSettingsText: { fontSize: 16, color: '#1c1e21', textAlign: 'center', lineHeight: 22 },
  infoText: { fontSize: 13, color: '#606770', textAlign: 'center', marginBottom: 24, lineHeight: 18 },
  continueBtn: { backgroundColor: '#1877F2', height: 44, width: '100%', borderRadius: 4, justifyContent: 'center', alignItems: 'center', marginBottom: 16 },
  continueBtnText: { color: '#fff', fontSize: 15, fontWeight: 'bold' },
  cancelBtn: { backgroundColor: '#e4e6eb', height: 44, width: '100%', borderRadius: 4, justifyContent: 'center', alignItems: 'center', marginBottom: 24 },
  cancelText: { color: '#4b4f56', fontSize: 15, fontWeight: 'bold' },
  footerPolicy: { fontSize: 12, color: '#90949c', textAlign: 'center', lineHeight: 16 }
});
