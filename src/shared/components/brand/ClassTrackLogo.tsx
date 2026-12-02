import React from 'react';
import Svg, { Circle, Path } from 'react-native-svg';
import { useTheme } from '@/shared/hooks/useTheme';

interface ClassTrackLogoProps {
  size?: number;
}

/**
 * Isotipo oficial ClassTrack (libro abierto con reloj y flecha ascendente)
 * adaptado al tema claro/oscuro activo.
 */
export const ClassTrackLogo: React.FC<ClassTrackLogoProps> = ({ size = 56 }) => {
  const { colors } = useTheme();

  return (
    <Svg width={size} height={size} viewBox="0 0 64 64" accessibilityLabel="ClassTrack">
      <Path d="M6 14c9-2 18-1 26 5v35c-8-6-17-7-26-5z" fill={colors.accentInk} />
      <Path d="M58 14c-9-2-18-1-26 5v35c8-6 17-7 26-5z" fill={colors.accentInk} />
      <Path
        d="M10 18c7-1 14 0 19 3.5v28c-5-3-12-4-19-3.5z"
        fill={colors.onPrimary}
        opacity={0.14}
      />
      <Circle cx="32" cy="30" r="13" fill={colors.onPrimary} />
      <Circle
        cx="32"
        cy="30"
        r="10"
        fill="none"
        stroke={colors.accentInk}
        strokeWidth="1.6"
        strokeDasharray="1.2 3.1"
      />
      <Path
        d="M26 36l11-11"
        stroke={colors.brandAccent}
        strokeWidth="3"
        strokeLinecap="round"
      />
      <Path
        d="M31 24.5h7v7"
        fill="none"
        stroke={colors.brandAccent}
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
};
