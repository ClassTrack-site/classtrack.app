import React, { type ComponentProps } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Tabs } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '@/shared/hooks/useTheme';
import { radii, spacing } from '@/theme';
import { GlassSurface } from '../ui/GlassSurface';

type BottomTabBarProps = Parameters<
  NonNullable<ComponentProps<typeof Tabs>['tabBar']>
>[0];

/**
 * Tab bar flotante estilo cápsula Liquid Glass de iOS 27.
 */
export const FloatingGlassTabBar: React.FC<BottomTabBarProps> = ({
  state,
  descriptors,
  emitter,
  navigateToTab,
}) => {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const bottomMargin = Math.max(insets.bottom, spacing.md);

  const visibleRoutes = state.routes.filter((route) => {
    const opts = descriptors[route.key]?.options as
      | { href?: string | null; hidden?: boolean }
      | undefined;
    return !opts?.hidden && opts?.href !== null;
  });

  return (
    <View
      pointerEvents="box-none"
      style={[styles.wrapper, { paddingBottom: bottomMargin }]}
    >
      <GlassSurface isInteractive style={styles.pillBar}>
        {visibleRoutes.map((route) => {
          const routeIndex = state.routes.findIndex((r) => r.key === route.key);
          const isFocused = state.index === routeIndex;
          const { options } = descriptors[route.key];
          const label =
            typeof options.title === 'string' ? options.title : route.name;

          const onPress = () => {
            const event = emitter.emit({
              type: 'tabPress',
              target: route.key,
              canPreventDefault: true,
            });
            if (!isFocused && !event.defaultPrevented) {
              navigateToTab(route.key);
            }
          };

          const tint = isFocused ? colors.primary : colors.textMuted;

          return (
            <Pressable
              key={route.key}
              accessibilityRole="tab"
              accessibilityState={isFocused ? { selected: true } : {}}
              accessibilityLabel={options.tabBarAccessibilityLabel ?? label}
              onPress={onPress}
              style={[
                styles.tabItem,
                isFocused && { backgroundColor: colors.glassPill },
              ]}
            >
              {options.tabBarIcon
                ? options.tabBarIcon({ focused: isFocused, color: tint, size: 20 })
                : null}
              <Text style={[styles.tabLabel, { color: tint }]} numberOfLines={1}>
                {label}
              </Text>
            </Pressable>
          );
        })}
      </GlassSurface>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    position: 'absolute',
    left: spacing.lg,
    right: spacing.lg,
    bottom: 0,
    zIndex: 20,
  },
  pillBar: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: radii.pill,
    padding: 5,
    gap: 4,
  },
  tabItem: {
    flex: 1,
    minHeight: 52,
    borderRadius: radii.pill,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 3,
    paddingHorizontal: spacing.xs,
  },
  tabLabel: {
    fontSize: 11,
    fontWeight: '600',
  },
});
