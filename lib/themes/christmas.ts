import { Theme } from './types';

export const christmas: Theme = {
  id: 'christmas',
  hero: { kind: 'emoji', char: '🎄' },
  optionIcons: ['🎄', '⭐', '🔔', '❄️'],
  effects: { snow: true, fairyLights: true },
  confetti: {
    colors: ['#d42a3a', '#f5c542', '#ffffff', '#1f8a4c', '#e8f1ff'],
    emoji: ['❄️', '⭐'],
  },
  // Files live in public/sounds/christmas/. Any missing file falls back to the synth sounds.
  sound: {
    synth: 'christmas',
    files: {
      enabled: '/sounds/christmas/reveal.mp3',
      join: '/sounds/christmas/join.mp3',
      questionStart: '/sounds/christmas/question.mp3',
      tick: '/sounds/christmas/tick.mp3',
      timeUp: '/sounds/christmas/time-up.mp3',
      reveal: '/sounds/christmas/reveal.mp3',
      halfway: '/sounds/christmas/drumroll.mp3',
      podium: '/sounds/christmas/drumroll.mp3',
      winner: ['/sounds/christmas/ho-ho-ho.mp3', '/sounds/christmas/fanfare.mp3'],
      finale: '/sounds/christmas/fanfare.mp3',
    },
    music: { src: '/sounds/christmas/lobby.mp3', volume: 0.35 },
  },
  copy: {
    joinHeading: 'Join the Christmas quiz',
    joinCta: 'Jingle all the way!',
    scanToJoin: 'Scan to join!',
    playerBadge: '🎁',

    waitingEmoji: '🎅',
    youreIn: (name) => `You're on the list, ${name}!`,
    waitingForHost: 'The elves are warming up. Eyes on the big screen!',
    lockedIn: 'Wrapped and under the tree ✓ Waiting for the others...',

    timeUp: "Time's up! 🔔",
    allIn: "Everyone's in! 🎅",

    revealMark: '🎁',
    funFactLabel: "From Santa's workshop",
    correctEmoji: '🎁',
    correctTitle: 'Nice list!',
    wrongEmoji: '🪨',
    wrongTitle: 'Lump of coal!',
    tooSlowEmoji: '🛷',
    tooSlowTitle: 'Missed the sleigh!',
    streak: (n) => `🔥 ${n} in a row! Chestnuts roasting!`,

    halfwayEmoji: '🦌',
    halfwayTitle: 'Halfway to Christmas',
    playerHalfwayTitle: 'Halfway to Christmas!',
    finalEmoji: '📜',
    finalTitle: "That's a wrap!",
    finalSubtitle: 'Santa is checking the list twice...',
    playerFinalSubtitle: 'Eyes on the big screen: Santa is reading the list!',

    honorableTitle: 'Everyone made the Nice List!',
    honorableSubtitle: 'A big shoutout to our top elves:',
    podiumNext: 'Now for the presents under the tree...',
    winnerEmoji: '⭐',
    winnerLabel: 'Top of the tree!',
    congrats: 'Merry Christmas! 🎄',
    podiumTitle: 'The Nice List',
    thanks: 'Merry Christmas and thanks for playing! 🎄',
  },
};
