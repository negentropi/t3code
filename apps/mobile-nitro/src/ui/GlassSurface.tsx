import type { ReactNode } from "react";
import { Platform } from "nitro-ui-core";
import { isLiquidGlassSupported, LiquidGlassView } from "nitro-ui-glass";
import { View, type ViewProps } from "nitro-ui-renderer";

import { useTheme } from "./theme.ts";

const glassSupported = Platform.OS === "ios" && isLiquidGlassSupported;

/**
 * apps/mobile's floating glass: Liquid Glass on iOS 26+, else the theme's glass fallback with a rim.
 * `interactive` gives tappable glass UIKit's press response. Other glass sits on the screen color, so
 * `theme.glassSecondary` text stays readable over bright or dark content.
 */
export function GlassSurface(props: {
  readonly cornerRadius: number;
  readonly interactive?: boolean;
  readonly layout?: ViewProps["layout"];
  readonly children?: ReactNode;
}) {
  const theme = useTheme();
  if (glassSupported) {
    return (
      <LiquidGlassView
        interactive={props.interactive ?? false}
        style={{
          cornerRadius: props.cornerRadius,
          ...(props.interactive ? {} : { background: theme.glassBackdrop }),
        }}
        layout={props.layout}
      >
        {props.children}
      </LiquidGlassView>
    );
  }
  return (
    <View
      layout={{ ...props.layout, borderWidth: 1 }}
      style={{
        background: theme.glassFallback,
        borderColor: theme.border,
        cornerRadius: props.cornerRadius,
      }}
    >
      {props.children}
    </View>
  );
}
