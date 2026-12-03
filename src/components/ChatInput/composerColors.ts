import type {Pal} from '../../types/pal';
import type {Theme} from '../../utils/types';

export interface ComposerColors {
  /** The input box surface. */
  background: string;
  /** Text and icons on it; also the fill of the Pal button and Think chip. */
  foreground: string;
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
    };
  }
  return {
    background: pal?.color?.[1] || theme.colors.surface,
    foreground: pal?.color?.[0] || theme.colors.text,
  };
}
