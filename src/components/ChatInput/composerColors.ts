import type {Pal} from '../../types/pal';
import type {Theme} from '../../utils/types';

export interface ComposerColors {
  /** The input box surface. */
  background: string;
  /** Text and icons on it. */
  foreground: string;
  /** Fill of the filled controls (Pal button, active Think chip). */
  control: string;
  /** Icons and text on those controls. */
  onControl: string;
}

/**
 * Colors of the chat input box. A Pal's `color` pair is one fixed scheme
 * for both themes (Pip's is near-black on near-white), so in dark theme it
 * glared as a white box; dark theme uses the theme's own composer colors.
 */
export function composerColors(
  theme: Theme,
  pal?: Pick<Pal, 'color'> | null,
): ComposerColors {
  if (theme.dark) {
    return {
      background: theme.colors.composerSurface,
      foreground: theme.colors.onSurface,
      control: theme.colors.composerControl,
      onControl: theme.colors.onSurface,
    };
  }
  const background = pal?.color?.[1] || theme.colors.surface;
  const foreground = pal?.color?.[0] || theme.colors.text;
  return {background, foreground, control: foreground, onControl: background};
}
