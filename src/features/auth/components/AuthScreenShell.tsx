import React from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ChevronLeft } from 'lucide-react-native';
import { ClassTrackLogo } from '@/shared/components/brand/ClassTrackLogo';
import { Card, GlassSurface } from '@/shared/components/ui';
import { useTheme } from '@/shared/hooks/useTheme';
import { radii, spacing } from '@/theme';

interface AuthScreenShellProps {
  title?: string;
  subtitle?: string;
  eyebrow?: string;
  centeredBrand?: boolean;
  onBack?: () => void;
  outsideHeading?: boolean;
  bareContent?: boolean;
  children: React.ReactNode;
  footer?: React.ReactNode;
}

export const AuthScreenShell: React.FC<AuthScreenShellProps> = ({
  title,
  subtitle,
  eyebrow,
  centeredBrand = false,
  onBack,
  outsideHeading = false,
  bareContent = false,
  children,
  footer,
}) => {
  const { colors } = useTheme();

  const headingBlock = title ? (
    <View style={styles.heading}>
      {eyebrow ? (
        <Text style={[styles.eyebrow, { color: colors.primary }]}>{eyebrow}</Text>
      ) : null}
      <Text
        style={[
          styles.title,
          outsideHeading && styles.titleLarge,
          { color: colors.textPrimary },
        ]}
      >
        {title}
      </Text>
      {subtitle ? (
        <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
          {subtitle}
        </Text>
      ) : null}
    </View>
  ) : null;

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.flex}
      >
        <ScrollView
          contentContainerStyle={[
            styles.scroll,
            !onBack && !outsideHeading && styles.scrollCentered,
          ]}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {onBack ? (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Volver"
              onPress={onBack}
              style={styles.backHit}
            >
              <GlassSurface isInteractive style={styles.backPill}>
                <ChevronLeft size={16} color={colors.primary} />
                <Text style={[styles.backLabel, { color: colors.primary }]}>
                  Volver
                </Text>
              </GlassSurface>
            </Pressable>
          ) : null}

          {centeredBrand ? (
            <View style={styles.brandCentered}>
              <ClassTrackLogo size={68} />
              <Text style={[styles.brandTitle, { color: colors.textPrimary }]}>
                ClassTrack
              </Text>
              <Text style={[styles.brandTag, { color: colors.textSecondary }]}>
                Gestión escolar móvil
              </Text>
            </View>
          ) : null}

          {outsideHeading ? headingBlock : null}

          {bareContent ? (
            children
          ) : (
            <Card style={styles.card}>
              {!outsideHeading ? headingBlock : null}
              {children}
            </Card>
          )}

          {footer ? <View style={styles.footer}>{footer}</View> : null}
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: {
    flex: 1,
  },
  flex: {
    flex: 1,
  },
  scroll: {
    flexGrow: 1,
    padding: spacing.xl,
    gap: spacing.lg,
  },
  scrollCentered: {
    justifyContent: 'center',
  },
  backHit: {
    alignSelf: 'flex-start',
  },
  backPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingVertical: 7,
    paddingLeft: 8,
    paddingRight: 13,
    borderRadius: radii.pill,
  },
  backLabel: {
    fontSize: 13,
    fontWeight: '600',
  },
  brandCentered: {
    alignItems: 'center',
    gap: 6,
    marginBottom: spacing.xs,
  },
  brandTitle: {
    fontSize: 24,
    fontWeight: '700',
    letterSpacing: -0.5,
  },
  brandTag: {
    fontSize: 13,
  },
  card: {
    padding: spacing.xl,
    gap: spacing.lg,
  },
  heading: {
    gap: 4,
  },
  eyebrow: {
    fontSize: 11,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.7,
  },
  title: {
    fontSize: 21,
    fontWeight: '700',
    letterSpacing: -0.3,
  },
  titleLarge: {
    fontSize: 25,
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 13,
    lineHeight: 19,
  },
  footer: {
    alignItems: 'center',
    gap: spacing.sm,
    marginTop: spacing.xs,
  },
});
