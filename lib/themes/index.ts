import { classic } from './classic';
import { christmas } from './christmas';
import { Theme, ThemeId } from './types';

const THEMES: Record<ThemeId, Theme> = { classic, christmas };

export function getTheme(id: ThemeId | string | undefined | null): Theme {
  return (id && THEMES[id as ThemeId]) || classic;
}

export type { Theme, ThemeId, ThemeCopy } from './types';
