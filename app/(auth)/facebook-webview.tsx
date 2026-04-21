import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, TextInput, KeyboardAvoidingView, Platform } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Routes } from '../../constants/routes';

export default function FacebookWebviewScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [email, setEmail] = useState('');
  const [pass, setPass] = useState('');

  const handleLogin = () => {
    if (email && pass) {
      router.push(Routes.FACEBOOK_CONSENT as any);
    }
  };

  return (
    <View style={styles.container}>
      {/* Fake Header considering iOS Notch */}
      <View style={[styles.fakeBrowserHeader, { paddingTop: Math.max(insets.top, 10) }]}>
         <Text style={styles.browserUrl}>m.facebook.com</Text>
      </View>

      <KeyboardAvoidingView 
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView contentContainerStyle={[styles.scroll, { paddingBottom: Math.max(insets.bottom, 20) }]}>
          <View style={styles.content}>
            <Text style={styles.facebookLogo}>facebook</Text>

            <View style={styles.formContainer}>
              <TextInput 
                style={[styles.input, styles.inputTop]} 
                placeholder="Số điện thoại di động hoặc email"
                placeholderTextColor="#90949c"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
              />
              <TextInput 
                style={[styles.input, styles.inputBottom]} 
                placeholder="Mật khẩu Facebook"
                placeholderTextColor="#90949c"
                value={pass}
                onChangeText={setPass}
                secureTextEntry
              />

              <TouchableOpacity 
                style={[styles.loginBtn, (!email || !pass) && styles.loginBtnDisabled]}
                onPress={handleLogin}
                activeOpacity={0.8}
              >
                <Text style={styles.loginText}>Đăng nhập</Text>
              </TouchableOpacity>

              <View style={styles.dividerContainer}>
                <View style={styles.divider} />
                <Text style={styles.dividerText}>hoặc</Text>
                <View style={styles.divider} />
              </View>

              <TouchableOpacity style={styles.createBtn} activeOpacity={0.8}>
                <Text style={styles.createText}>Tạo tài khoản mới</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.forgotBtn}>
                <Text style={styles.forgotText}>Quên mật khẩu?</Text>
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.footer}>
            <Text style={styles.footerLang}>Tiếng Việt • English (UK) • 中文(台灣)</Text>
            <Text style={styles.footerMeta}>Meta © 2024</Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  scroll: { flexGrow: 1 },
  fakeBrowserHeader: { backgroundColor: '#f2f2f2', justifyContent: 'center', alignItems: 'center', borderBottomWidth: 1, borderBottomColor: '#ddd', paddingBottom: 16 },
  browserUrl: { fontSize: 14, color: '#666', marginTop: 8 },
  content: { padding: 16, alignItems: 'center' },
  facebookLogo: { fontSize: 32, color: '#1877F2', fontWeight: 'bold', marginTop: 20, marginBottom: 40, letterSpacing: -1 },
  formContainer: { width: '100%', maxWidth: 400 },
  input: { height: 48, backgroundColor: '#f5f6f7', borderWidth: 1, borderColor: '#ccd0d5', paddingHorizontal: 16, fontSize: 16, color: '#1c1e21' },
  inputTop: { borderTopLeftRadius: 4, borderTopRightRadius: 4, borderBottomWidth: 0 },
  inputBottom: { borderBottomLeftRadius: 4, borderBottomRightRadius: 4 },
  loginBtn: { backgroundColor: '#1877F2', height: 48, borderRadius: 4, justifyContent: 'center', alignItems: 'center', marginTop: 16 },
  loginBtnDisabled: { backgroundColor: '#8bade8' },
  loginText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
  dividerContainer: { flexDirection: 'row', alignItems: 'center', marginVertical: 20 },
  divider: { flex: 1, height: 1, backgroundColor: '#ccd0d5' },
  dividerText: { color: '#4b4f56', marginHorizontal: 10, fontSize: 14 },
  createBtn: { backgroundColor: '#42b72a', height: 48, borderRadius: 4, justifyContent: 'center', alignItems: 'center', marginBottom: 20 },
  createText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
  forgotBtn: { alignItems: 'center' },
  forgotText: { color: '#1877F2', fontSize: 14 },
  footer: { marginTop: 'auto', alignItems: 'center', padding: 20 },
  footerLang: { color: '#90949c', fontSize: 12, textAlign: 'center', marginBottom: 10 },
  footerMeta: { color: '#90949c', fontSize: 12 }
});
