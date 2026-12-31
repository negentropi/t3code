import { GlassView, isGlassEffectAPIAvailable } from "expo-glass-effect";
import { useMemo, type ReactNode, type Ref } from "react";
import {
  Platform,
  View,
  type ColorValue,
  type ViewInstance,
  type ViewProps,
  type ViewStyle,
} from "react-native";
import { ScopedVariables, withUniwind } from "uniwind";

import { MOBILE_SHAPE } from "../../lib/designTokens";
import { cn } from "../../lib/cn";
import {
  GLASS_BACKDROP_OPACITY,
  glassTextVariables,
  themeColorWithAlpha,
} from "../../lib/mobileTheme";
import { useAppearancePreferences } from "../../features/settings/appearance/AppearancePreferencesProvider";
import { GlassBackdrop } from "./GlassBackdrop";

// Explicit mappings keep the native glassEffectStyle enum out of style-array conversion.
export const ThemedGlassView = withUniwind(GlassView, {
  style: { fromClassName: "className" },
  tintColor: { fromClassName: "tintColorClassName", styleProperty: "accentColor" },
});

/** Makes muted, link and status colors readable on `backed` glass. Android draws no glass. */
export function GlassTextScope(props: { readonly children: ReactNode }) {
  const { themeAppearance, themeVariables } = useAppearancePreferences();
  const variables = useMemo(
    () => glassTextVariables(themeVariables, themeAppearance),
    [themeVariables, themeAppearance],
  );
  if (Platform.OS !== "ios") return props.children;
  return <ScopedVariables variables={variables}>{props.children}</ScopedVariables>;
}

interface GlassSurfaceProps extends ViewProps {
  readonly ref?: Ref<ViewInstance>;
  readonly children: ReactNode;
  readonly glassEffectStyle?: "clear" | "regular" | "none";
  // null leaves UIKit's material untinted instead of applying the theme tint.
  readonly tintColor?: ColorValue | null;
  readonly tintColorClassName?: string;
  readonly chrome?: "default" | "none";
  /** Puts the screen color behind untinted glass, so bright or dark content cannot wash out text. */
  readonly backed?: boolean;
  readonly fallbackColor?: ColorValue;
  readonly fallbackClassName?: string;
}

export function GlassSurface({
  ref,
  children,
  glassEffectStyle = "regular",
  chrome = "default",
  tintColor,
  tintColorClassName,
  backed = false,
  fallbackColor,
  fallbackClassName,
  className,
  style,
  ...props
}: GlassSurfaceProps) {
  const { themeAppearance, themeVariables } = useAppearancePreferences();
  const isDarkMode = themeAppearance === "dark";
  const supportsGlass = Platform.OS === "ios" && isGlassEffectAPIAvailable();
  const hasShadow = chrome !== "none" && Platform.OS !== "android";
  const surfaceStyle: ViewStyle = {
    borderRadius: MOBILE_SHAPE.glass,
    overflow: "hidden",
    shadowColor: hasShadow ? "#000000" : "transparent",
    shadowOpacity: hasShadow ? (isDarkMode ? 0.22 : 0.08) : 0,
    shadowRadius: hasShadow ? 28 : 0,
    shadowOffset: { width: 0, height: hasShadow ? 14 : 0 },
    elevation: hasShadow ? 12 : 0,
  };

  const content = backed ? <GlassTextScope>{children}</GlassTextScope> : children;

  if (supportsGlass) {
    return (
      <ThemedGlassView
        {...props}
        ref={ref}
        className={cn(
          chrome === "none"
            ? "border-0 border-transparent bg-transparent"
            : "border border-border bg-glass-surface",
          className,
        )}
        glassEffectStyle={glassEffectStyle}
        tintColor={tintColor == null ? undefined : String(tintColor)}
        tintColorClassName={
          tintColorClassName ?? (tintColor === undefined ? "accent-glass-tint" : undefined)
        }
        colorScheme={isDarkMode ? "dark" : "light"}
        style={[
          surfaceStyle,
          backed && {
            backgroundColor: themeColorWithAlpha(
              themeVariables["--color-screen"],
              GLASS_BACKDROP_OPACITY,
            ),
          },
          style,
        ]}
      >
        {content}
      </ThemedGlassView>
    );
  }

  return (
    <View
      {...props}
      ref={ref}
      className={cn(
        chrome === "none" ? "border-0 border-transparent" : "border border-border",
        fallbackClassName,
        className,
      )}
      style={[surfaceStyle, style]}
    >
      <GlassBackdrop fallbackColor={fallbackColor} />
      {content}
    </View>
  );
}
