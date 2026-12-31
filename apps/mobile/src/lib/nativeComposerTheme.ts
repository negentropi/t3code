import {
  composerGlassColors,
  flattenThemeColor,
  type MobileThemeAppearance,
  type MobileThemeVariables,
} from "./mobileTheme";

/** Native chip parsers need opaque hex instead of CSS rgba or platform-specific alpha order. */
export function createNativeComposerTheme(
  theme: MobileThemeVariables,
  glassAppearance?: MobileThemeAppearance,
) {
  const surface = flattenThemeColor(theme["--color-composer-surface"], theme["--color-screen"]);
  return {
    text: flattenThemeColor(theme["--color-foreground"], surface),
    placeholder: glassAppearance
      ? composerGlassColors(theme, glassAppearance).placeholder
      : flattenThemeColor(theme["--color-placeholder"], surface),
  };
}
