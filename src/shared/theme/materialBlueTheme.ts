import {
  argbFromHex,
  Hct,
  hexFromArgb,
  MaterialDynamicColors,
  SchemeTonalSpot,
} from '@material/material-color-utilities';

/**
 * رنگ بذر رسمی سامانه مهرآب (Mehrab Blue)
 * با تغییر این کد رنگ، تمام ۳۸ توکن روشن و تاریک متریال ۳ به‌صورت خودکار محاسبه می‌شوند.
 */
export const MEHRAB_BLUE_SEED_HEX = '#3F51B5';

export type MaterialColorTokens = Record<`--md-sys-color-${string}`, string>;

const dynamicColors = new MaterialDynamicColors();

/**
 * استخراج کامل تمام نقش‌های رنگی متریال دیزاین ۳ از رنگ بذر آبی مهرآب
 */
export function buildMaterialBlueTokens(
  isDark: boolean,
  seedHex: string = MEHRAB_BLUE_SEED_HEX
): MaterialColorTokens {
  const seedHct = Hct.fromInt(argbFromHex(seedHex));
  const scheme = new SchemeTonalSpot(seedHct, isDark, 0);

  return {
    '--md-sys-color-primary': hexFromArgb(dynamicColors.primary().getArgb(scheme)),
    '--md-sys-color-on-primary': hexFromArgb(dynamicColors.onPrimary().getArgb(scheme)),
    '--md-sys-color-primary-container': hexFromArgb(dynamicColors.primaryContainer().getArgb(scheme)),
    '--md-sys-color-on-primary-container': hexFromArgb(dynamicColors.onPrimaryContainer().getArgb(scheme)),
    '--md-sys-color-primary-fixed': hexFromArgb(dynamicColors.primaryFixed().getArgb(scheme)),
    '--md-sys-color-primary-fixed-dim': hexFromArgb(dynamicColors.primaryFixedDim().getArgb(scheme)),
    '--md-sys-color-on-primary-fixed': hexFromArgb(dynamicColors.onPrimaryFixed().getArgb(scheme)),
    '--md-sys-color-on-primary-fixed-variant': hexFromArgb(dynamicColors.onPrimaryFixedVariant().getArgb(scheme)),

    '--md-sys-color-secondary': hexFromArgb(dynamicColors.secondary().getArgb(scheme)),
    '--md-sys-color-on-secondary': hexFromArgb(dynamicColors.onSecondary().getArgb(scheme)),
    '--md-sys-color-secondary-container': hexFromArgb(dynamicColors.secondaryContainer().getArgb(scheme)),
    '--md-sys-color-on-secondary-container': hexFromArgb(dynamicColors.onSecondaryContainer().getArgb(scheme)),
    '--md-sys-color-secondary-fixed': hexFromArgb(dynamicColors.secondaryFixed().getArgb(scheme)),
    '--md-sys-color-secondary-fixed-dim': hexFromArgb(dynamicColors.secondaryFixedDim().getArgb(scheme)),
    '--md-sys-color-on-secondary-fixed': hexFromArgb(dynamicColors.onSecondaryFixed().getArgb(scheme)),
    '--md-sys-color-on-secondary-fixed-variant': hexFromArgb(dynamicColors.onSecondaryFixedVariant().getArgb(scheme)),

    '--md-sys-color-tertiary': hexFromArgb(dynamicColors.tertiary().getArgb(scheme)),
    '--md-sys-color-on-tertiary': hexFromArgb(dynamicColors.onTertiary().getArgb(scheme)),
    '--md-sys-color-tertiary-container': hexFromArgb(dynamicColors.tertiaryContainer().getArgb(scheme)),
    '--md-sys-color-on-tertiary-container': hexFromArgb(dynamicColors.onTertiaryContainer().getArgb(scheme)),
    '--md-sys-color-tertiary-fixed': hexFromArgb(dynamicColors.tertiaryFixed().getArgb(scheme)),
    '--md-sys-color-tertiary-fixed-dim': hexFromArgb(dynamicColors.tertiaryFixedDim().getArgb(scheme)),
    '--md-sys-color-on-tertiary-fixed': hexFromArgb(dynamicColors.onTertiaryFixed().getArgb(scheme)),
    '--md-sys-color-on-tertiary-fixed-variant': hexFromArgb(dynamicColors.onTertiaryFixedVariant().getArgb(scheme)),

    '--md-sys-color-error': hexFromArgb(dynamicColors.error().getArgb(scheme)),
    '--md-sys-color-on-error': hexFromArgb(dynamicColors.onError().getArgb(scheme)),
    '--md-sys-color-error-container': hexFromArgb(dynamicColors.errorContainer().getArgb(scheme)),
    '--md-sys-color-on-error-container': hexFromArgb(dynamicColors.onErrorContainer().getArgb(scheme)),

    '--md-sys-color-background': hexFromArgb(dynamicColors.background().getArgb(scheme)),
    '--md-sys-color-on-background': hexFromArgb(dynamicColors.onBackground().getArgb(scheme)),

    '--md-sys-color-surface': hexFromArgb(dynamicColors.surface().getArgb(scheme)),
    '--md-sys-color-surface-dim': hexFromArgb(dynamicColors.surfaceDim().getArgb(scheme)),
    '--md-sys-color-surface-bright': hexFromArgb(dynamicColors.surfaceBright().getArgb(scheme)),
    '--md-sys-color-surface-container-lowest': hexFromArgb(dynamicColors.surfaceContainerLowest().getArgb(scheme)),
    '--md-sys-color-surface-container-low': hexFromArgb(dynamicColors.surfaceContainerLow().getArgb(scheme)),
    '--md-sys-color-surface-container': hexFromArgb(dynamicColors.surfaceContainer().getArgb(scheme)),
    '--md-sys-color-surface-container-high': hexFromArgb(dynamicColors.surfaceContainerHigh().getArgb(scheme)),
    '--md-sys-color-surface-container-highest': hexFromArgb(dynamicColors.surfaceContainerHighest().getArgb(scheme)),

    '--md-sys-color-on-surface': hexFromArgb(dynamicColors.onSurface().getArgb(scheme)),
    '--md-sys-color-surface-variant': hexFromArgb(dynamicColors.surfaceVariant().getArgb(scheme)),
    '--md-sys-color-on-surface-variant': hexFromArgb(dynamicColors.onSurfaceVariant().getArgb(scheme)),
    '--md-sys-color-outline': hexFromArgb(dynamicColors.outline().getArgb(scheme)),
    '--md-sys-color-outline-variant': hexFromArgb(dynamicColors.outlineVariant().getArgb(scheme)),

    '--md-sys-color-inverse-surface': hexFromArgb(dynamicColors.inverseSurface().getArgb(scheme)),
    '--md-sys-color-inverse-on-surface': hexFromArgb(dynamicColors.inverseOnSurface().getArgb(scheme)),
    '--md-sys-color-inverse-primary': hexFromArgb(dynamicColors.inversePrimary().getArgb(scheme)),
    '--md-sys-color-surface-tint': hexFromArgb(dynamicColors.surfaceTint().getArgb(scheme)),
    '--md-sys-color-scrim': hexFromArgb(dynamicColors.scrim().getArgb(scheme)),
  };
}

const LIGHT_BLUE_TOKENS = buildMaterialBlueTokens(false);
const DARK_BLUE_TOKENS = buildMaterialBlueTokens(true);

/**
 * اعمال کامل سیستم رنگی آبی متریال ۳ روی ریشه سند (Light / Dark)
 */
export function applyMaterialBlueTheme(isDark: boolean): void {
  const root = document.documentElement;
  root.classList.toggle('dark', isDark);

  const tokens = isDark ? DARK_BLUE_TOKENS : LIGHT_BLUE_TOKENS;
  for (const [tokenName, value] of Object.entries(tokens)) {
    root.style.setProperty(tokenName, value);
  }

  // Keep the primary role exactly at the requested brand color.
  root.style.setProperty('--md-sys-color-primary', '#3F51B5');
}
