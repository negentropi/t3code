import {
  flattenThemeColor,
  glassTextVariables,
  type MobileThemeAppearance,
  type MobileThemeVariables,
} from "./mobileTheme";

/**
 * Native chip parsers need opaque hex instead of CSS rgba or platform-specific alpha order.
 * `glassAppearance` is for an editor on glass, where the plain placeholder color can wash out.
 */
export function createNativeComposerTheme(
  theme: MobileThemeVariables,
  glassAppearance?: MobileThemeAppearance,
) {
  const surface = flattenThemeColor(theme["--color-composer-surface"], theme["--color-screen"]);
  const textColors = glassAppearance ? glassTextVariables(theme, glassAppearance) : theme;
  return {
    text: flattenThemeColor(theme["--color-foreground"], surface),
    placeholder: flattenThemeColor(textColors["--color-placeholder"], surface),
  };
}
