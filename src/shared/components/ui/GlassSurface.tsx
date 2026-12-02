import React from 'react';
import { StyleSheet, View, type ViewProps } from 'react-native';
import {
  GlassView,
  isLiquidGlassAvailable,
  type GlassStyle,
} from 'expo-glass-effect';
import { useTheme } from '@/shared/hooks/useTheme';

interface GlassSurfaceProps extends ViewProps {
  glassStyle?: GlassStyle;
  isInteractive?: boolean;
}

/**
 * Superficie estilo Liquid Glass (iOS 26/27 nativo cuando está disponible y
 * superficie translúcida con borde especular como respaldo en Android/Web).
 */
export const GlassSurface: React.FC<GlassSurfaceProps> = ({
  glassStyle = 'regular',
  isInteractive = false,
  style,
  children,
  ...rest
}) => {
  const { scheme, colors } = useTheme();
  const hasNativeGlass = isLiquidGlassAvailable();

  if (hasNativeGlass) {
    return (
      <GlassView
        glassEffectStyle={glassStyle}
        isInteractive={isInteractive}
        colorScheme={scheme}
        style={[
          styles.nativeBase,
          { borderColor: colors.glassBorder },
          style,
        ]}
        {...rest}
      >
        {children}
      </GlassView>
    );
  }

  return (
    <View
      style={[
        styles.fallbackBase,
        {
          backgroundColor: colors.glassSurface,
          borderColor: colors.glassBorder,
          shadowColor: colors.shadow,
        },
        style,
      ]}
      {...rest}
    >
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  nativeBase: {
    borderWidth: 1,
    overflow: 'hidden',
  },
  fallbackBase: {
    borderWidth: 1,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.22,
    shadowRadius: 24,
    elevation: 8,
  },
});
