import {darkTheme, lightTheme} from '../../../utils/theme';
import {composerColors} from '../composerColors';

const PIP = {color: ['#0E0D0C', '#FAFAFA'] as [string, string]};

describe('composerColors', () => {
  it('dark theme ignores the Pal colors and uses a dark box with light text', () => {
    expect(composerColors(darkTheme, PIP)).toEqual({
      background: darkTheme.colors.composerSurface,
      foreground: darkTheme.colors.onSurface,
      control: darkTheme.colors.composerControl,
      onControl: darkTheme.colors.onSurface,
    });
  });

  it('dark theme without a Pal uses the same dark box', () => {
    expect(composerColors(darkTheme, null)).toEqual(
      composerColors(darkTheme, PIP),
    );
  });

  it('dark box, and its filled controls, are dark with light text', () => {
    const lum = (hex: string) => parseInt(hex.slice(1, 3), 16);
    const {background, foreground, control, onControl} = composerColors(
      darkTheme,
      PIP,
    );
    expect(lum(background)).toBeLessThan(0x40);
    expect(lum(control)).toBeLessThan(0x50);
    expect(lum(control)).toBeGreaterThan(lum(background));
    expect(lum(foreground)).toBeGreaterThan(0xc0);
    expect(lum(onControl)).toBeGreaterThan(0xc0);
  });

  it('light theme keeps the Pal colors', () => {
    expect(composerColors(lightTheme, PIP)).toEqual({
      background: '#FAFAFA',
      foreground: '#0E0D0C',
      control: '#0E0D0C',
      onControl: '#FAFAFA',
    });
  });

  it('light theme without a Pal uses the theme surface and text', () => {
    expect(composerColors(lightTheme)).toEqual({
      background: lightTheme.colors.surface,
      foreground: lightTheme.colors.text,
      control: lightTheme.colors.text,
      onControl: lightTheme.colors.surface,
    });
  });
});
