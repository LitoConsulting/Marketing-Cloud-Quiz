// A theme is the look, feel and copy of a quiz night. Each quiz picks one (Quiz.theme),
// so selecting the Christmas quiz in /admin makes every screen Christmassy, no redeploy.
// Themes are imported by client components: never put questions or answers here.

import type { SoundSet } from '../sound';

export type ThemeId = 'classic' | 'christmas';

export interface ThemeCopy {
  // Join page + lobby
  joinHeading: string;
  joinCta: string;
  scanToJoin: string;
  playerBadge: string; // shown before each name in the lobby, '' for none

  // Phone: waiting + question
  waitingEmoji: string;
  youreIn: (name: string) => string;
  waitingForHost: string;
  lockedIn: string;

  // Big screen: question closed
  timeUp: string;
  allIn: string;

  // Reveal
  revealMark: string; // next to the correct option on the big screen
  funFactLabel: string;
  correctEmoji: string;
  correctTitle: string;
  wrongEmoji: string;
  wrongTitle: string;
  tooSlowEmoji: string;
  tooSlowTitle: string;
  streak: (n: number) => string;

  // Leaderboards
  halfwayEmoji: string;
  halfwayTitle: string;
  playerHalfwayTitle: string;
  finalEmoji: string;
  finalTitle: string;
  finalSubtitle: string;
  playerFinalSubtitle: string;

  // Winner reveal + podium
  honorableTitle: string;
  honorableSubtitle: string;
  podiumNext: string;
  winnerEmoji: string;
  winnerLabel: string;
  congrats: string;
  podiumTitle: string;
  thanks: string;
}

export interface Theme {
  id: ThemeId;
  hero: { kind: 'image'; src: string } | { kind: 'emoji'; char: string };
  optionIcons: [string, string, string, string];
  effects: {
    snow: boolean;
    fairyLights: boolean;
  };
  confetti: {
    colors: string[];
    emoji?: string[]; // extra confetti shapes drawn from text
  };
  sound: SoundSet;
  copy: ThemeCopy;
}
