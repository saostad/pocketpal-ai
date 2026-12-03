import {darkTheme, lightTheme} from '../../../utils/theme';
import {composerColors} from '../composerColors';

const PIP = {color: ['#0E0D0C', '#FAFAFA'] as [string, string]};

describe('composerColors', () => {
  it('dark theme ignores the Pal colors and uses a dark box with light text', () => {
    expect(composerColors(darkTheme, PIP)).toEqual({
      background: darkTheme.colors.composerSurface,
      foreground: darkTheme.colors.onSurface,
    });
  });

  it('dark theme without a Pal uses the same dark box', () => {
    expect(composerColors(darkTheme, null)).toEqual(
      composerColors(darkTheme, PIP),
    );
  });

  it('dark box is dark and its text light', () => {
    const lum = (hex: string) => parseInt(hex.slice(1, 3), 16);
    const {background, foreground} = composerColors(darkTheme, PIP);
    expect(lum(background)).toBeLessThan(0x40);
    expect(lum(foreground)).toBeGreaterThan(0xc0);
  });

  it('light theme keeps the Pal colors', () => {
    expect(composerColors(lightTheme, PIP)).toEqual({
      background: '#FAFAFA',
      foreground: '#0E0D0C',
    });
  });

  it('light theme without a Pal uses the theme surface and text', () => {
    expect(composerColors(lightTheme)).toEqual({
      background: lightTheme.colors.surface,
      foreground: lightTheme.colors.text,
    });
  });
});
