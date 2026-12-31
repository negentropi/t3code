import { flattenThemeColor, glassTextVariables, type MobileThemeVariables } from "./mobileTheme";

/**
 * Native chip parsers need opaque hex instead of CSS rgba or platform-specific alpha order.
 * `onGlass` is for an editor on glass, where the plain placeholder color can wash out.
 */
export function createNativeComposerTheme(
  theme: MobileThemeVariables,
  options?: { readonly onGlass: boolean },
) {
  const surface = flattenThemeColor(theme["--color-composer-surface"], theme["--color-screen"]);
  const textColors = options?.onGlass ? glassTextVariables(theme) : theme;
  return {
    text: flattenThemeColor(theme["--color-foreground"], surface),
    placeholder: flattenThemeColor(textColors["--color-placeholder"], surface),
  };
}
