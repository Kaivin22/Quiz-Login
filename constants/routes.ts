// ============================================================
// Typed route constants for Expo Router
// ============================================================
export const Routes = {
  // ── Auth ────────────────────────────────────────────────
  LOGIN: '/(auth)/login' as const,

  // Social login flow
  SOCIAL_LOADING: '/(auth)/social-loading' as const,
  GOOGLE_ACCOUNT_CHOOSER: '/(auth)/google-account-chooser' as const,
  GOOGLE_CONSENT: '/(auth)/google-consent' as const,
  FACEBOOK_WEBVIEW: '/(auth)/facebook-webview' as const,
  FACEBOOK_CONSENT: '/(auth)/facebook-consent' as const,

  // ── Tabs (root) ─────────────────────────────────────────
  HOME: '/(tabs)/' as const,
  PROFILE: '/(tabs)/profile' as const,
  SETTINGS: '/(tabs)/settings' as const,
};
