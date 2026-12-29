import React, { useState } from 'react';
import { ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  AppBadge,
  AppButton,
  AppCard,
  AppInput,
  BottomSheetModal,
  SkeletonBox,
} from '@/components/ui';
import { useTranslation } from '@/i18n';
import { useAppDispatch } from '@/store/hooks';
import { showToast } from '@/store/slices/uiSlice';
import { AppTheme, useTheme, useThemedStyles } from '@/theme';

const createStyles = (theme: AppTheme) => ({
  safeArea: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  content: {
    padding: theme.spacing.xl,
    gap: theme.spacing.lg,
    paddingBottom: theme.spacing.xxxl * 2,
  },
  header: {
    gap: theme.spacing.xs,
  },
  title: {
    ...theme.typography.h1,
    color: theme.colors.text,
  },
  subtitle: {
    ...theme.typography.caption,
    color: theme.colors.textMuted,
  },
  sectionTitle: {
    ...theme.typography.h3,
    color: theme.colors.text,
  },
  bodyText: {
    ...theme.typography.body,
    color: theme.colors.textSecondary,
  },
  row: {
    flexDirection: 'row' as const,
    flexWrap: 'wrap' as const,
    gap: theme.spacing.sm,
    alignItems: 'center' as const,
  },
  rowRTL: {
    flexDirection: 'row-reverse' as const,
  },
  flexBtn: {
    flex: 1,
    minWidth: 130,
  },
  skeletonGroup: {
    gap: theme.spacing.sm,
    paddingTop: theme.spacing.xs,
  },
});

export const ShowcaseScreen: React.FC = () => {
  const { isDark, toggleTheme } = useTheme();
  const { t, isRTL, switchLanguage } = useTranslation();
  const dispatch = useAppDispatch();
  const styles = useThemedStyles(createStyles);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [sheetOpen, setSheetOpen] = useState(false);
  const [loadingPreview, setLoadingPreview] = useState(false);

  const textAlign = isRTL ? 'right' : 'left';
  const rowDirection = isRTL ? styles.rowRTL : undefined;

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.content}>
        {/* Header */}
        <View style={styles.header}>
          <View style={[styles.row, rowDirection]}>
            <AppBadge label="3A DIGITAL" variant="primary" />
            <AppBadge label="MIT OPEN SOURCE" variant="success" />
            <AppBadge label="RN CLI + TS" variant="accent" />
          </View>
          <Text style={[styles.title, { textAlign }]}>{t('brand')}</Text>
          <Text style={[styles.subtitle, { textAlign }]}>{t('subtitle')}</Text>
        </View>

        {/* Theme & RTL Switchers */}
        <AppCard highlighted>
          <Text style={[styles.sectionTitle, { textAlign }]}>
            {t('architectureTitle')}
          </Text>
          <Text style={[styles.bodyText, { textAlign }]}>
            {t('architectureBody')}
          </Text>
          <View style={[styles.row, rowDirection]}>
            <AppButton
              title={isDark ? t('lightMode') : t('darkMode')}
              variant="primary"
              onPress={toggleTheme}
              style={styles.flexBtn}
            />
            <AppButton
              title={isRTL ? t('switchToEnglish') : t('switchToArabic')}
              variant="secondary"
              onPress={switchLanguage}
              style={styles.flexBtn}
            />
          </View>
        </AppCard>

        {/* Buttons Showcase */}
        <AppCard>
          <Text style={[styles.sectionTitle, { textAlign }]}>
            {t('sectionButtons')}
          </Text>
          <View style={[styles.row, rowDirection]}>
            <AppButton
              title={t('primaryAction')}
              variant="primary"
              onPress={() =>
                dispatch(
                  showToast({
                    title: t('toastSuccessTitle'),
                    message: t('toastSuccessMsg'),
                    variant: 'success',
                  }),
                )
              }
            />
            <AppButton
              title={t('secondaryAction')}
              variant="secondary"
              onPress={() => setSheetOpen(true)}
            />
            <AppButton
              title={t('ghostAction')}
              variant="ghost"
              onPress={toggleTheme}
            />
            <AppButton
              title={t('dangerAction')}
              variant="danger"
              onPress={() =>
                dispatch(
                  showToast({
                    title: 'Danger Toast',
                    message: 'Triggered from Redux uiSlice.',
                    variant: 'danger',
                  }),
                )
              }
            />
          </View>
        </AppCard>

        {/* Inputs Showcase */}
        <AppCard>
          <Text style={[styles.sectionTitle, { textAlign }]}>
            {t('sectionInputs')}
          </Text>
          <AppInput
            label={t('emailLabel')}
            placeholder={t('emailPlaceholder')}
            keyboardType="email-address"
            autoCapitalize="none"
            value={email}
            onChangeText={setEmail}
          />
          <AppInput
            label={t('passwordLabel')}
            placeholder={t('passwordPlaceholder')}
            isPassword
            value={password}
            onChangeText={setPassword}
          />
        </AppCard>

        {/* Feedback, Skeleton & BottomSheet */}
        <AppCard>
          <Text style={[styles.sectionTitle, { textAlign }]}>
            {t('sectionFeedback')}
          </Text>
          <View style={[styles.row, rowDirection]}>
            <AppButton
              title={t('triggerToast')}
              variant="primary"
              size="sm"
              onPress={() =>
                dispatch(
                  showToast({
                    title: t('toastSuccessTitle'),
                    message: t('toastSuccessMsg'),
                    variant: 'success',
                  }),
                )
              }
            />
            <AppButton
              title={t('openSheet')}
              variant="secondary"
              size="sm"
              onPress={() => setSheetOpen(true)}
            />
            <AppButton
              title={t('toggleLoading')}
              variant="ghost"
              size="sm"
              onPress={() => setLoadingPreview(prev => !prev)}
            />
          </View>

          {loadingPreview ? (
            <View style={styles.skeletonGroup}>
              <SkeletonBox width="65%" height={18} />
              <SkeletonBox width="100%" height={14} />
              <SkeletonBox width="82%" height={14} />
            </View>
          ) : null}
        </AppCard>
      </ScrollView>

      <BottomSheetModal
        visible={sheetOpen}
        title={t('sheetTitle')}
        onClose={() => setSheetOpen(false)}
      >
        <Text style={[styles.bodyText, { textAlign }]}>{t('sheetBody')}</Text>
        <AppButton
          title={t('sheetConfirm')}
          variant="primary"
          fullWidth
          onPress={() => {
            setSheetOpen(false);
            dispatch(
              showToast({
                title: t('toastSuccessTitle'),
                variant: 'success',
              }),
            );
          }}
        />
        <AppButton
          title={t('sheetCancel')}
          variant="secondary"
          fullWidth
          onPress={() => setSheetOpen(false)}
        />
      </BottomSheetModal>
    </SafeAreaView>
  );
};
